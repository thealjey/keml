import { log } from "../util/log.mts";
import { parseHTML } from "../util/parseHTML.mts";
import { readDelimited } from "../util/readDelimited.mts";
import { K_Request } from "./K_Request.mts";
import { K_URL } from "./K_URL.mts";

const DELIM = /<!--\s*keml\s*-->/i;

/**
 * Represents a single request and its response.
 *
 * Parses the response body as a stream of HTML documents separated by KEML
 * delimiters. Makes newly received documents available incrementally and
 * notifies the supplied callback when the job's observable state changes.
 *
 * Tracks loading, timeout, and failure status independently of the documents
 * received.
 */
export class ResolverJob {
  declare req: K_Request;
  declare error?: any;
  declare status?: number | undefined;
  declare el: Element;
  isLoading = false;
  isTimeout = false;
  docs: Document[] = [];

  constructor(
    public url: K_URL,
    public onUpdate: () => void,
  ) {
    this.el = url.el;
    this.req = new K_Request(url);
  }

  /**
   * Returns all documents received since the previous call and clears the
   * available documents.
   */
  consume() {
    const docs = this.docs;
    this.docs = [];
    return docs;
  }

  /**
   * Indicates whether the request failed, returned an unsuccessful HTTP
   * status, or timed out.
   */
  get isFailure() {
    return !!(
      this.error ||
      (this.status != null && this.status > 399) ||
      this.isTimeout
    );
  }

  /**
   * Starts the request and consumes its response stream.
   *
   * Notifies the update callback when loading starts, when the response
   * status becomes available, when new documents arrive, and when processing
   * finishes.
   *
   * A timeout aborts the request. An explicit abort does not count as a
   * failure.
   */
  async start() {
    this.isLoading = true;
    this.isTimeout = false;
    this.error = this.status = undefined;

    this.onUpdate();

    try {
      const res = await this.url.resolver(this.req);

      this.status = res.status;
      this.onUpdate();

      for await (const messages of readDelimited(res, DELIM)) {
        for (const message of messages) {
          this.docs.push(parseHTML(message));
        }
        messages.length && this.onUpdate();
      }
    } catch (error) {
      switch ((error as Error).name) {
        case "TimeoutError":
          this.isTimeout = true;
          this.abort();
        case "AbortError":
          break;
        default:
          log(this.el, "resolver error", error);
          this.error = error;
      }
    }

    this.isLoading = false;
    this.onUpdate();
  }

  /**
   * Aborts the request and its response stream.
   */
  abort() {
    this.req.abort();
  }
}
