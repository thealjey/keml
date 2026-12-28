import { ifColonElements } from "../data.mts";
import { attribute } from "../util/attribute.mts";
import { isTruthyEl } from "../util/isTruthyEl.mts";
import { isValidEl } from "../util/isValidEl.mts";

/**
 * Collects the actions enabled by the current conditions of registered
 * elements.
 *
 * Evaluates validity, value, intersection, and request status conditions.
 * For each satisfied condition, includes the value of its corresponding
 * `if:*` attribute.
 *
 * Returns all collected actions as a space-separated string.
 */
export const resolveStateActions = () => {
  const actions2d: string[] = [];
  let attr: Attr | null | undefined;

  for (const el of ifColonElements) {
    !isValidEl(el) &&
      (attr = attribute(el, "if:invalid")) &&
      actions2d.push(attr.value);

    isTruthyEl(el) &&
      (attr = attribute(el, "if:value")) &&
      actions2d.push(attr.value);

    el.isIntersecting &&
      (attr = attribute(el, "if:intersects")) &&
      actions2d.push(attr.value);

    el.isDragging &&
      (attr = attribute(el, "if:dragging")) &&
      actions2d.push(attr.value);

    el.isDropping &&
      (attr = attribute(el, "if:dropping")) &&
      actions2d.push(attr.value);

    el.resolverQueue?.isLoading &&
      (attr = attribute(el, "if:loading")) &&
      actions2d.push(attr.value);

    el.resolverQueue?.isFailure &&
      (attr = attribute(el, "if:failure")) &&
      actions2d.push(attr.value);

    el.resolverQueue?.isTimeout &&
      (attr = attribute(el, "if:timeout")) &&
      actions2d.push(attr.value);
  }

  return actions2d.join(" ");
};
