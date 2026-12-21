import { linkElements, refElements } from "../data.mts";
import { attribute } from "../util/attribute.mts";
import { hasToken } from "../util/hasToken.mts";
import { readLiveValue } from "../util/readLiveValue.mts";

/**
 * Synchronizes attributes between registered reference and link elements.
 *
 * For each `link:*` attribute, finds reference elements whose matching
 * `ref:*` attribute contains one of its action tokens. Copies the current
 * value of the referenced property or attribute to the corresponding
 * attribute on the link element.
 */
export const syncReferences = () => {
  for (const el of linkElements) {
    for (let { name, value } of el.attributes) {
      if (name.startsWith("link:")) {
        name = name.slice(5);
        for (const refEl of refElements) {
          for (const { name: refName, value: actions } of refEl.attributes) {
            refName.startsWith("ref:") &&
              hasToken(actions, value) &&
              attribute(el, name, readLiveValue(refEl, refName.slice(4)));
          }
        }
      }
    }
  }
};
