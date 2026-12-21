/**
 * Checks whether a whitespace-separated token is present in a string.
 *
 * Returns a truthy value when the entire string matches the token or the token
 * appears as a distinct whitespace-delimited entry. Partial matches do not
 * count.
 *
 * Returns a falsy value when either argument is nullish or empty.
 */
export const hasToken = (
  haystack: string | null | undefined,
  needle: string | null | undefined,
) =>
  haystack &&
  needle &&
  (haystack == needle ||
    haystack.startsWith(needle + " ") ||
    haystack.endsWith((needle = " " + needle)) ||
    haystack.includes(needle + " "));
