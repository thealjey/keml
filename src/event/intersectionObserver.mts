import { concealEvent, markStateDirty, revealEvent } from "../data.mts";
import { forEach } from "../util/call.mts";

/**
 * Updates an element's intersection status and dispatches the corresponding
 * visibility event.
 *
 * Dispatches `reveal` when the element enters the intersection. Dispatches
 * `conceal` when it leaves, but only if it has previously been observed
 * intersecting.
 *
 * Marks the state as dirty after each observation.
 */
export const onIntersection = ({
  target,
  isIntersecting,
}: IntersectionObserverEntry) => {
  target.isIntersecting = isIntersecting;
  if (isIntersecting) {
    target.observedIntersection = true;
    target.dispatchEvent(revealEvent);
  } else if (target.observedIntersection) {
    target.dispatchEvent(concealEvent);
  }
  markStateDirty();
};

export const intersectionObserver = new IntersectionObserver(
  forEach(onIntersection),
);
