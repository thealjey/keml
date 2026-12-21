import {
  failureEvent,
  resultEvent,
  successEvent,
  timeoutEvent,
} from "../data.mts";

/**
 * Dispatches the events associated with the outcome of an operation.
 *
 * Dispatches `failure` when the operation fails, followed by `timeout` if
 * the failure was caused by a timeout. Otherwise, dispatches `success`.
 * Always dispatches `result` afterward.
 */
export const fireResult = ({ el, isFailure, isTimeout }: RenderPayload) => {
  if (isFailure) {
    el.dispatchEvent(failureEvent);
    isTimeout && el.dispatchEvent(timeoutEvent);
  } else {
    el.dispatchEvent(successEvent);
  }
  el.dispatchEvent(resultEvent);
};
