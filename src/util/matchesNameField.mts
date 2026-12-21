/**
 * Checks whether the supplied object's `name` field matches the current value.
 */
export function matchesNameField(this: any, { name }: { name: any }) {
  return this === name;
}
