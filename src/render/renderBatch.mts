import { attribute } from "../util/attribute.mts";
import { patchers } from "./patchers.mts";
import { addTransition } from "./transition.mts";

/**
 * Applies a batch of DOM updates to their target elements.
 *
 * Selects the patching operation specified by each element's `position`
 * attribute, defaulting to `replaceChildren` when the value is absent or
 * unrecognized.
 *
 * Applies the update through the transition system when applicable, otherwise
 * patches the element immediately.
 */
export const renderBatch = (batch: [Element, Node[]][]) => {
  for (const [el, nodes] of batch) {
    const position = attribute(el, "position")?.value;
    const patcher =
      patchers[position as keyof typeof patchers] ?? patchers.replaceChildren;

    addTransition(patcher, el, nodes) || patcher(el, nodes);
  }
};
