import {
  MutationType,
  markStateRefDirty,
  setOnDragEnter,
  setOnDragStart,
  setOnEvent,
} from "../data.mts";
import { fireNavigate } from "../event/fireNavigate.mts";
import { onDragEnter } from "../event/onDragEnter.mts";
import { onDragStart } from "../event/onDragStart.mts";
import { onEvent } from "../event/onEvent.mts";
import { SseManager } from "../network/SseManager.mts";
import { render } from "../render/render.mts";
import { observe } from "../util/bind.mts";
import { noop } from "../util/noop.mts";
import {
  defineStatefulElement,
  defineStatefulQueue,
} from "./defineStateful.mts";
import { mutationObserver } from "./mutationObserver.mts";
import { traverseAttributes } from "./traverseAttributes.mts";

/**
 * Initializes the KEML runtime for the current document.
 *
 * Processes the existing document, starts observing DOM mutations, and
 * registers the event listeners needed to keep runtime state synchronized
 * with user interactions and browser navigation.
 *
 * Initializes the timezone cookie, configures delegated event handling,
 * and schedules the initial render. Stops managed SSE connections before
 * the document unloads.
 */
export const bootstrap = () => {
  cookieStore
    .set({
      name: "tzo",
      value: new Date().getTimezoneOffset() + "",
      expires: Number.MAX_SAFE_INTEGER,
      sameSite: "lax",
    })
    .catch(noop);

  setOnEvent(onEvent);
  setOnDragStart(onDragStart);
  setOnDragEnter(onDragEnter);

  defineStatefulElement(["isIntersecting", "isDragging", "isDropping"]);
  defineStatefulQueue(["isLoading", "isFailure", "isTimeout"]);

  traverseAttributes(
    MutationType.ADDED | MutationType.ADDED_NODE,
    document.childNodes,
  );
  observe(mutationObserver)(document, {
    attributeOldValue: true,
    attributes: true,
    childList: true,
    subtree: true,
  });

  document.addEventListener("change", markStateRefDirty, true);
  document.addEventListener("input", markStateRefDirty, true);
  document.addEventListener("reset", markStateRefDirty, true);
  addEventListener("popstate", fireNavigate, true);
  addEventListener("beforeunload", SseManager.instance.stop, true);

  render();
};
