/**
 * Attempts to focus an element and move its text cursor to the end of its
 * value.
 *
 * Unsupported operations and focus failures are silently ignored.
 */
export const attemptFocus = (el: Element) => {
  try {
    // pretend the element supports this
    // silent failures are ok and expected
    (el as HTMLInputElement).focus();
    const i = (el as HTMLInputElement).value.length;
    (el as HTMLInputElement).setSelectionRange(i, i);
  } catch {}
};
