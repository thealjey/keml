import { navigateEvent, onNavigateElements } from "../data.mts";

/**
 * Dispatches a `navigate` event on every element registered to receive
 * navigation notifications.
 */
export const fireNavigate = () => {
  for (const el of onNavigateElements) {
    el.dispatchEvent(navigateEvent);
  }
};
