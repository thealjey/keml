import { matchesName } from "./matchesName.mts";

/**
 * Checks whether an element has none of the attributes matching this rule.
 *
 * Returns `false` as soon as a matching attribute is found; otherwise returns
 * `true`.
 */
export function presentAttrGate(
  this: AttrRule,
  { attributes }: Element,
  current: string,
) {
  for (const { name } of attributes) {
    if (name !== current && matchesName.call(name, this.match)) {
      return false;
    }
  }
  return true;
}
