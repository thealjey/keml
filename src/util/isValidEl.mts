import { attribute } from "./attribute.mts";

/**
 * Checks whether an element is valid, respecting native validation bypass
 * properties and attributes.
 *
 * Elements without a `checkValidity()` method are considered valid.
 */
export const isValidEl = (el: Element, submitter?: Element | null) =>
  !el.checkValidity ||
  el.noValidate ||
  submitter?.formNoValidate ||
  attribute(el, "novalidate") ||
  el.checkValidity();
