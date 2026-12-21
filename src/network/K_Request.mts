import { attribute } from "../util/attribute.mts";
import { K_FormData } from "./K_FormData.mts";
import { K_Headers } from "./K_Headers.mts";
import { K_URL } from "./K_URL.mts";

const attrMapping = [
  "cache",
  "credentials",
  "integrity",
  "mode",
  "priority",
  "redirect",
  "referrer",
] as const;

/**
 * Creates a request using an element's attributes and form data.
 *
 * The element's `h-*` attributes define request headers. Request options can
 * be configured through corresponding attributes, and `keepalive` enables
 * request keepalive.
 *
 * Form data is appended to the URL for GET requests and sent as the request
 * body for other methods.
 *
 * Each request has an associated abort signal and can be cancelled through
 * {@link abort}.
 */
export class K_Request extends Request {
  declare el: Element;
  declare controller: AbortController;

  constructor(public input: K_URL) {
    const { method, el } = input;
    const init: RequestInit = { headers: new K_Headers(el), method };
    const body = new K_FormData(el);
    const controller = new AbortController();
    let attr;

    if (method === "GET") {
      input.applyFormData(body);
    } else {
      init.body = body;
    }

    if (attribute(el, "keepalive")) {
      init.keepalive = true;
    }
    if ((attr = attribute(el, "referrer-policy"))) {
      init.referrerPolicy = attr.value as ReferrerPolicy;
    }
    for (const mapping of attrMapping) {
      if ((attr = attribute(el, mapping))) {
        (init as any)[mapping] = attr.value;
      }
    }
    init.signal = controller.signal;

    super(input, init);
    this.el = el;
    this.controller = controller;
  }

  /**
   * Aborts the request and its associated URL operation.
   */
  abort() {
    this.controller.abort();
    this.input.abort();
  }

  /**
   * Indicates whether credentials are included with the request.
   */
  get withCredentials() {
    return this.credentials === "include";
  }
}
