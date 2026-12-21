/**
 * Checks whether a value is neither `null` nor `undefined`.
 * Useful for filtering out nullish values while preserving other falsy values,
 * such as `false`, `0`, and an empty string.
 */
export const notNil = (value: any): value is NonNullable<typeof value> =>
  value != null;
