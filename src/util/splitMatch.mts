/**
 * Splits a string around the portion matched by a regular expression.
 *
 * Returns the text preceding the match and the text following it,
 * excluding the matched portion.
 */
export const splitMatch = (
  match: RegExpExecArray,
  value: string,
): [string, string] => [
  value.slice(0, match.index),
  value.slice(match.index + match[0].length),
];
