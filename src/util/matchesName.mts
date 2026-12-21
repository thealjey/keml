/**
 * Checks whether the name matches the supplied matcher.
 *
 * A string matcher requires an exact match. A regular expression is tested
 * against the name. An array of matchers matches when any entry matches.
 * An omitted matcher accepts every name.
 */
export function matchesName(this: string, match?: Matcher) {
  return (
    !match ||
    (typeof match === "string" ? match === this
    : match instanceof RegExp ? match.test(this)
    : match.some(matchesName, this))
  );
}
