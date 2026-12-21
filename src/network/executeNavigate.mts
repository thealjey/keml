import { fireNavigate } from "../event/fireNavigate.mts";
import { attribute } from "../util/attribute.mts";
import { K_FormData } from "./K_FormData.mts";
import { K_URL } from "./K_URL.mts";

const emptyObj = {};

/**
 * Navigates to the URL constructed from the element and its associated form
 * data.
 *
 * The `navigate-method` attribute determines how navigation is performed:
 * `assign` and `replace` perform document navigation, while `pushState` and
 * `replaceState` update the current history entry without loading a new
 * document.
 *
 * Dispatches a `navigate` event on registered elements after a history update.
 * Defaults to `assign` when the attribute is absent or unrecognized.
 */
export const executeNavigate = (el: Element) => {
  const url = new K_URL(el);
  const body = new K_FormData(el);
  const method = attribute(el, "navigate-method")?.value;

  url.applyFormData(body);

  switch (method) {
    case "pushState":
    case "replaceState":
      history[method](emptyObj, "", url);
      fireNavigate();
      break;
    case "assign":
    case "replace":
      location[method](url);
      break;
    default:
      location.assign(url);
  }
};
