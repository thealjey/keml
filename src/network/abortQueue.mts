/**
 * Aborts all pending requests associated with the element.
 *
 * Does nothing if the element has no active request queue.
 */
export const abortQueue = (el: Element) => el.resolverQueue?.abort();
