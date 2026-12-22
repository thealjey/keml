import { cancelDelay } from "./cancelDelay.mts";
import { ResolverQueue } from "./ResolverQueue.mts";

/**
 * Executes the element's fetch operation if its associated form controls are
 * valid.
 *
 * Cancels any pending delay before execution. Elements with a `once` attribute
 * are queued for removal after the operation is initiated.
 */
export const executeFetch = (el: Element) => {
  cancelDelay(el);
  (el.checkValidity?.() ?? true) &&
    (el.resolverQueue ??= new ResolverQueue(el)).push();
};
