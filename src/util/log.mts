import { attribute } from "./attribute.mts";

/**
 * Logs the element and supplied data to the console when the element has a
 * `log` attribute.
 *
 * Does nothing when the attribute is absent.
 */
export const log = (el: Element, ...data: any[]) =>
  attribute(el, "log") && console.log(el, ...data);
