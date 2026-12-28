import { attribute } from "./attribute.mts";

/**
 * Finds the closest ancestor (or the target itself) with a `dropzone`
 * attribute.
 *
 * @returns The matching element, or `null` if no dropzone is found.
 */
export const findDropZone = (target: EventTarget | null) => {
  const node = target as Node | null;
  let el = node instanceof Element ? node : node?.parentElement;

  while (el && !attribute(el, "dropzone")) {
    el = el.parentElement;
  }

  return el;
};
