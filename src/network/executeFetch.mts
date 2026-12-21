import { onceQueue } from "../data.mts";
import { attribute } from "../util/attribute.mts";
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
  if (el.checkValidity?.() ?? true) {
    attribute(el, "once") && onceQueue.push(el);
    (el.resolverQueue ??= new ResolverQueue(el)).push();
  }
};
