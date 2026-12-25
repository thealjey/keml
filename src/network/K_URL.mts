import { attribute } from "../util/attribute.mts";
import { log } from "../util/log.mts";

const methods = Object.fromEntries(
  ["action", "data", "get", "href", "src"]
    .map<[string, string]>(name => [name, "GET"])
    .concat(
      ["delete", "patch", "post", "put", "query"].map<[string, string]>(
        name => [name, name.toUpperCase()],
      ),
    ),
);

/** Attributes that can specify the request URL. */
export const methodAttrs = Object.keys(methods);

const trailing = /\/+$/;
const timeException = new DOMException("Timeout", "TimeoutError");
const abortException = new DOMException("Abort", "AbortError");
const nullResolver = () => new Response();
const blankResolver = () => new Response("");
const remoteResolver = fetch.bind(globalThis);

/**
 * Represents a URL constructed from an element's attributes.
 *
 * The URL is resolved relative to the element's base URI. Its request method
 * is determined by the `method` attribute or, when absent, by the attribute
 * used to specify the URL.
 *
 * Supports remote URLs, local `javascript:` resolvers, and `about:blank`.
 * Invalid URLs fall back to `about:blank`.
 *
 * The `timeout` attribute limits how long the resolver may take to produce
 * a response. It does not limit how long the response body may take to stream.
 */
export class K_URL extends URL {
  declare private _resolver: Resolver;
  declare private _abort: ((reason: DOMException) => void) | undefined;
  declare method: string;
  declare timer?: ReturnType<typeof setTimeout>;
  declare timeout: number;
  isRemote = false;

  constructor(public el: Element) {
    const name = methodAttrs.find(el.hasAttribute, el);
    const endpoint = name ? attribute(el, name)!.value : "";
    const base = el.baseURI;
    let params: ConstructorParameters<typeof URL> = [endpoint, base];

    try {
      new URL(...params);
    } catch (error) {
      params = ["", base];
      log(el, "URL error", error);
      try {
        new URL(...params);
      } catch (error) {
        params = ["about:blank"];
        log(el, "URL error", error);
      }
    }

    super(...params);

    const pathname = this.pathname.replace(trailing, "");

    if (this.protocol === "javascript:") {
      let resolver = window[pathname as keyof Window];

      if (typeof resolver !== "function") {
        log(el, "cannot find local resolver", pathname);
        resolver = nullResolver;
      }
      this._resolver = resolver;
    } else if (this.protocol === "about:" && pathname === "blank") {
      this._resolver = blankResolver;
    } else {
      this._resolver = remoteResolver;
      this.isRemote = process.env["NODE_ENV"] === "production";
    }

    this.pathname =
      !pathname || pathname.lastIndexOf(".") <= pathname.lastIndexOf("/") ?
        pathname + "/"
      : pathname;

    this.method =
      attribute(el, "method")?.value.toUpperCase() ?? methods[name!] ?? "GET";

    this.timeout = +(attribute(el, "timeout")?.value ?? "");
  }

  /**
   * Cancels the pending timeout, if any.
   */
  stop() {
    clearTimeout(this.timer);
  }

  /**
   * Aborts the current resolver operation.
   */
  abort() {
    this._abort?.(abortException);
  }

  rejectOnTimeout = (_: any, reject: (reason: DOMException) => void) => {
    this.timer = setTimeout(reject, this.timeout, timeException);
  };

  rejectOnAbort = (_: any, reject: (reason: DOMException) => void) => {
    this._abort = reject;
  };

  /**
   * Resolves the URL using the supplied request.
   *
   * Returns the resolver's response, rejecting if the operation is aborted
   * or if the resolver fails to produce a response before the configured
   * timeout.
   *
   * The timeout applies to obtaining the response, not consuming its body.
   */
  async resolver(req: Request) {
    const ps: (Response | Promise<Response>)[] = [
      new Promise<never>(this.rejectOnAbort),
      this._resolver(req),
    ];

    this.timeout && ps.push(new Promise<never>(this.rejectOnTimeout));

    try {
      return await Promise.race(ps);
    } finally {
      this.stop();
      this._abort = undefined;
    }
  }

  /**
   * Appends string-valued form entries to the URL's query parameters.
   *
   * Non-string entries, including files, are ignored.
   */
  applyFormData(formData: FormData) {
    for (const [key, value] of formData) {
      typeof value === "string" && this.searchParams.append(key, value);
    }
  }
}
