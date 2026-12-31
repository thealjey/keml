import { patch } from "./patchers.mts";
import { addTransition } from "./transition.mts";

/**
 * Applies a batch of DOM updates to their target elements.
 *
 * Queues updates for view transitions when applicable, otherwise applies
 * them immediately.
 *
 * @param batch The elements and nodes to update.
 */
export const renderBatch = (batch: [Element, Node[]][]) => {
  for (const [el, nodes] of batch) {
    addTransition(el, nodes) || patch(el, nodes);
  }
};
