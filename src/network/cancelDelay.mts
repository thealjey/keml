/**
 * Cancels any pending delay associated with the element.
 *
 * Clears the scheduled timeout so its callback will not execute.
 */
export const cancelDelay = (el: Element) => {
  clearTimeout(el.timeoutId);
  el.timeoutId = undefined;
};
