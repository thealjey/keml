import {
  abortElements,
  cancelElements,
  fetchElements,
  navigateElements,
  resetElements,
  resetQueue,
  scrollElements,
  scrollQueue,
} from "../data.mts";
import { abortQueue } from "../network/abortQueue.mts";
import { cancelDelay } from "../network/cancelDelay.mts";
import { executeNavigate } from "../network/executeNavigate.mts";
import { scheduleFetch } from "../network/scheduleFetch.mts";
import { attribute } from "../util/attribute.mts";
import { push } from "../util/bind.mts";
import { hasToken } from "../util/hasToken.mts";
import { log } from "../util/log.mts";
import { matchesObject } from "../util/matchesObject.mts";
import { unary } from "../util/unary.mts";

const eventInBehavior = [
  [abortElements, "abort", abortQueue],
  [cancelElements, "cancel", cancelDelay],
  [fetchElements, "fetch", scheduleFetch],
  [navigateElements, "navigate", executeNavigate],
  [resetElements, "reset", unary(push(resetQueue))],
  [scrollElements, "scroll", unary(push(scrollQueue))],
] as const;

/**
 * Handles delegated events declared through `on:<event>` attributes.
 *
 * Finds the nearest ancestor with a matching event attribute. If the element
 * has an `event:<event>` modifier, the event must satisfy its expression
 * before any further processing takes place.
 *
 * Prevents the event's default behavior unless the element has an
 * `allow:<event>` attribute.
 *
 * Executes the actions declared by the matching event attribute on elements
 * whose corresponding attributes contain those actions.
 */
export const onEvent: EventListener = event => {
  const { target, type, submitter } = event as SubmitEvent;
  const attrName = `on:${type}`;
  let el = target as Element | null;
  let attr, value, actions, match;

  while (el && !(attr = attribute(el, attrName))) {
    el = el.parentElement;
  }

  if (el && attr) {
    actions = attr.value;

    if ((attr = attribute(el, `event:${type}`))) {
      match = matchesObject((value = attr.value), event);
      log(el, "event modifier", value, event, match);
      if (!match) {
        return;
      }
    }

    attribute(el, `allow:${type}`) || event.preventDefault();

    for (const [elements, name, handler] of eventInBehavior) {
      for (el of elements) {
        hasToken(actions, attribute(el, name)?.value) && handler(el, submitter);
      }
    }
  }
};
