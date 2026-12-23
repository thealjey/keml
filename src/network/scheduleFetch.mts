import { attribute } from "../util/attribute.mts";
import { cancelDelay } from "./cancelDelay.mts";
import { executeFetch } from "./executeFetch.mts";

/**
 * Schedules a fetch operation according to the element's rate-limiting
 * attributes.
 *
 * With `debounce`, cancels any previously scheduled execution and schedules
 * a new one after the specified delay. With `throttle`, schedules an
 * execution only when none is already pending. Without either attribute,
 * executes the fetch immediately.
 */
export const scheduleFetch = (el: Element, submitter?: Element | null) => {
  let attr;

  if ((attr = attribute(el, "debounce"))) {
    cancelDelay(el);
    el.timeoutId = setTimeout(executeFetch, +attr.value, el, submitter);
  } else if ((attr = attribute(el, "throttle"))) {
    el.timeoutId ??= setTimeout(executeFetch, +attr.value, el, submitter);
  } else {
    executeFetch(el, submitter);
  }
};
