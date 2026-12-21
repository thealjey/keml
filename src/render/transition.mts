import {
  clearTransitioning,
  getTransitioning,
  setTransitioning,
} from "../data.mts";
import { attribute } from "../util/attribute.mts";
import { noop } from "../util/noop.mts";

const transitions: [(node: Element, nodes: Node[]) => void, Element, Node[]][] =
  [];

const transition = () => {
  let batch:
    [(node: Element, nodes: Node[]) => void, Element, Node[]] | undefined;
  while ((batch = transitions.shift())) {
    batch[0](batch[1], batch[2]);
  }
};

/**
 * Starts a view transition when pending DOM updates are available.
 *
 * Processes all queued updates as part of the transition and clears the
 * transitioning flag when the transition finishes.
 */
export const startTransition = () => {
  if (!getTransitioning() && transitions.length) {
    setTransitioning();
    document
      .startViewTransition(transition)
      .finished.catch(noop)
      .finally(clearTransitioning);
  }
};

/**
 * Queues a DOM update for execution within a view transition.
 *
 * Returns a truthy value when the browser supports view transitions and
 * the element has a `transition` attribute. Otherwise, leaves the update
 * for immediate execution by the caller.
 */
export const addTransition = (
  patcher: (node: Element, nodes: Node[]) => void,
  el: Element,
  nodes: Node[],
) =>
  !!document.startViewTransition &&
  attribute(el, "transition") &&
  transitions.push([patcher, el, nodes]);
