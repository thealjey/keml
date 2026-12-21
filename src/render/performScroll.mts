import { attribute } from "../util/attribute.mts";
import { writeScrollAxis } from "./writeScrollAxis.mts";

const validBehaviors = ["auto", "instant", "smooth"];

/**
 * Scrolls an element along the axes specified by its attributes.
 *
 * Uses the `behavior` attribute when it contains a supported scroll behavior,
 * defaulting to `auto` otherwise. The `relative` attribute determines whether
 * the supplied positions are treated as offsets (`scrollBy`) or absolute
 * positions (`scroll`).
 *
 * Does nothing when neither axis has a position to scroll to.
 */
export const performScroll = (el: Element) => {
  let value: string | null;
  const options: ScrollToOptions = {
    behavior: ((
      validBehaviors.includes((value = attribute(el, "behavior")?.value!))
    ) ?
      value
    : validBehaviors[0]) as ScrollBehavior,
  };
  writeScrollAxis(el, options, "top");
  writeScrollAxis(el, options, "left");

  ("top" in options || "left" in options) &&
    (attribute(el, "relative") ? el.scrollBy(options) : el.scroll(options));
};
