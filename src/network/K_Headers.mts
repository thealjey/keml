const defaultHeader: HeadersInit = [["X-Requested-With", "XMLHttpRequest"]];

/**
 * Creates request headers from an element's attributes.
 *
 * Includes the `X-Requested-With: XMLHttpRequest` header by default.
 * Attributes prefixed with `h-` are added as headers, with the prefix
 * removed from their names.
 */
export class K_Headers extends Headers {
  constructor(el: Element) {
    super(defaultHeader);

    for (const { name, value } of el.attributes) {
      name.startsWith("h-") && this.set(name.slice(2), value);
    }
  }
}
