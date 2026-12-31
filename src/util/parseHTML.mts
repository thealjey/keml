import { map } from "./call.mts";

const parser = new DOMParser();

/**
 * Parses an HTML string into a new document.
 *
 * The returned document is separate from the current document and is not
 * automatically inserted into the DOM.
 */
export const parseHTML = (html: string) =>
  parser.parseFromString(html, "text/html");

export const parseResults = map(parseHTML);
