import { isValidEl } from "../util/isValidEl.mts";
import { cancelDelay } from "./cancelDelay.mts";
import { ResolverQueue } from "./ResolverQueue.mts";

/**
 * Executes the element's fetch operation if its associated form controls are
 * valid.
 *
 * Cancels any pending delay before execution.
 */
export const executeFetch = (el: Element, submitter?: Element | null) => {
  cancelDelay(el);
  isValidEl(el, submitter) &&
    (el.resolverQueue ??= new ResolverQueue(el)).push();
};
