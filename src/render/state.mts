import { attribute } from "../util/attribute.mts";
import { matchesNameField } from "../util/matchesNameField.mts";

/**
 * Applies the deferred attribute changes associated with an element's state.
 *
 * Restores attributes prefixed with `x-` and removes attributes prefixed
 * with `d-`, preserving any original attributes that were temporarily
 * replaced.
 */
const applyState = (el: Element) => {
  const attrs = Array.from(el.attributes);

  for (const attr of attrs) {
    const { name, value } = attr;
    const baseName = name.slice(2);
    const baseAttr = attrs.find(matchesNameField, baseName);

    if (name.startsWith("x-")) {
      if (baseAttr) {
        attribute(el, attr, baseAttr.value);
        attribute(el, baseAttr, value);
      } else {
        attribute(el, attr, null);
        attribute(el, "d-" + baseName, "");
        attribute(el, baseName, value);
      }
    } else if (name.startsWith("d-")) {
      if (baseAttr) {
        attribute(el, "x-" + baseName, baseAttr.value);
        attribute(el, baseAttr, null);
      }
      attribute(el, attr, null);
    }
  }
};

/**
 * Enables an element's state.
 *
 * Applies its deferred attribute changes and marks it with an empty `state`
 * attribute. Does nothing if the state is already enabled.
 */
export const enableState = (el: Element) => {
  if (!attribute(el, "state")) {
    applyState(el);
    attribute(el, "state", "");
  }
};

/**
 * Disables an element's state.
 *
 * Removes the `state` attribute and restores the deferred attribute changes.
 * Does nothing if the state is already disabled.
 */
export const disableState = (el: Element) => {
  const attr = attribute(el, "state");

  if (attr) {
    attribute(el, attr, null);
    applyState(el);
  }
};
