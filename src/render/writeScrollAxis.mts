import { attribute } from "../util/attribute.mts";

/**
 * Adds a scroll position for the specified axis to the scroll options.
 *
 * Accepts a numeric position or one of `start`, `center`, and `end`.
 * Named positions are calculated relative to the element's scrollable
 * range. Leaves the options unchanged when the attribute is absent, empty,
 * or contains an unrecognized value.
 */
export const writeScrollAxis = (
  el: Element,
  options: ScrollToOptions,
  axis: "top" | "left",
) => {
  const value = attribute(el, axis)?.value;

  if (value) {
    if (isNaN(+value)) {
      const pos =
        axis === "top" ?
          el.scrollHeight - el.clientHeight
        : el.scrollWidth - el.clientWidth;

      if (value === "start") {
        options[axis] = 0;
      } else if (value === "center") {
        options[axis] = Math.trunc(pos / 2);
      } else if (value === "end") {
        options[axis] = pos;
      }
    } else {
      options[axis] = +value;
    }
  }
};
