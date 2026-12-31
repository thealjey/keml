import {
  clearTransitioning,
  getTransitioning,
  setTransitioning,
} from "../data.mts";
import { attribute } from "../util/attribute.mts";
import { noop } from "../util/noop.mts";
import { patch } from "./patchers.mts";

type Args = Parameters<typeof patch>;

const transitions: Args[] = [];

/** Applies all queued DOM updates in order. */
const transition = () => {
  let batch: Args | undefined;
  while ((batch = transitions.shift())) {
    patch(...batch);
  }
};

/**
 * Starts a view transition when queued updates exist and no transition is
 * currently active.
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
 * Queues a DOM update for a view transition when supported and enabled on
 * the target element.
 *
 * @param args The element and nodes to update.
 * @returns The queue length when added, or a falsy value when not queued.
 */
export const addTransition = (...args: Args) =>
  !!document.startViewTransition &&
  attribute(args[0], "transition") &&
  transitions.push(args);
