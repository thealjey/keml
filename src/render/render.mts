import {
  attrEventQueue,
  broadcastQueue,
  clearFocusElement,
  clearNeedsSse,
  clearRefDirty,
  clearStateDirty,
  discoverEvent,
  discoverQueue,
  getBroadcastChannel,
  getFocusElement,
  getNeedsSse,
  ifElements,
  isRefDirty,
  isStateDirty,
  renderQueue,
  resetQueue,
  scrollQueue,
} from "../data.mts";
import { fireResult } from "../event/fireResult.mts";
import { SseManager } from "../network/SseManager.mts";
import { attribute } from "../util/attribute.mts";
import { hasToken } from "../util/hasToken.mts";
import { attemptFocus } from "./attemptFocus.mts";
import { performScroll } from "./performScroll.mts";
import { renderBatch } from "./renderBatch.mts";
import { resolveRenderBatch } from "./resolveRenderBatch.mts";
import { resolveResultActions } from "./resolveResultActions.mts";
import { resolveStateActions } from "./resolveStateActions.mts";
import { disableState, enableState } from "./state.mts";
import { syncReferences } from "./syncReferences.mts";
import { startTransition } from "./transition.mts";

const eventCache = new Map<string, Event>();

/**
 * Processes pending runtime work during an animation frame.
 *
 * Applies queued resets, one-time fetch removals, and render updates; resolves
 * conditional state and references; performs scheduled scrolling; dispatches
 * discovery and attribute-change events; reconciles SSE subscriptions; and
 * restores focus when requested.
 *
 * Schedules the next frame after processing.
 */
const frame = () => {
  let el: Element | undefined;
  let payload: RenderPayload | undefined;
  let nodeCache: Set<Node>;
  let name: string;
  let message: RenderResults | undefined;
  let attrEventEntry: [Element, string] | undefined;
  let event: Event | undefined;

  while ((el = resetQueue.pop())) {
    el.reset?.();
  }

  while ((payload = renderQueue.shift())) {
    attribute(payload.el, "once") && attribute(payload.el, "fetch", null);
    message = {
      actions: resolveResultActions(payload),
      results: payload.results,
    };
    renderBatch(resolveRenderBatch(message, (nodeCache ??= new Set())));
    fireResult(payload);
    attribute(payload.el, "broadcast") &&
      getBroadcastChannel().postMessage(message);
  }

  while ((message = broadcastQueue.shift())) {
    renderBatch(resolveRenderBatch(message, (nodeCache ??= new Set())));
  }

  startTransition();

  if (isStateDirty()) {
    clearStateDirty();

    const actions = resolveStateActions();
    for (el of ifElements) {
      hasToken(actions, attribute(el, "if")?.value) ?
        enableState(el)
      : disableState(el);
    }
  }

  if (isRefDirty()) {
    clearRefDirty();
    syncReferences();
  }

  while ((el = scrollQueue.pop())) {
    performScroll(el);
  }

  while ((el = discoverQueue.pop())) {
    el.dispatchEvent(discoverEvent);
  }

  while ((attrEventEntry = attrEventQueue.pop())) {
    [el, name] = attrEventEntry;
    event = eventCache.get((name = `attr:${name}`));
    event || eventCache.set(name, (event = new Event(name)));
    el.dispatchEvent(event);
  }

  if (getNeedsSse()) {
    clearNeedsSse();
    SseManager.instance.start();
  }

  if ((el = getFocusElement())) {
    clearFocusElement();
    attemptFocus(el);
  }

  render();
};

/**
 * Schedules runtime processing on the next animation frame.
 */
export const render = () => requestAnimationFrame(frame);
