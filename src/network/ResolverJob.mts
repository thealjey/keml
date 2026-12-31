import { log } from "../util/log.mts";
import { readDelimited } from "../util/readDelimited.mts";
import { K_Request } from "./K_Request.mts";
import { K_URL } from "./K_URL.mts";

const DELIM = /<!--\s*keml\s*-->/i;

/**
 * Executes a resolver and collects its HTML results.
 *
 * A job represents a single execution. It notifies consumers of state changes
 * through `onUpdate` and accumulates results as they arrive.
 */
export class ResolverJob {
  /** The request sent to the resolver. */
  declare req: K_Request;
  /** An error encountered during execution. */
  declare error?: any;
  /** The HTTP response status. */
  declare status?: number | undefined;
  /** The element associated with the resolver. */
  declare el: Element;
  /** Whether the resolver is currently executing. */
  isLoading = false;
  /** Whether execution timed out. */
  isTimeout = false;
  /** Results received so far. */
  results: string[] = [];

  /**
   * Creates a job for a resolver execution.
   *
   * @param url The resolver URL and its associated element.
   * @param onUpdate Called whenever the job's observable state changes.
   */
  constructor(
    public url: K_URL,
    public onUpdate: () => void,
  ) {
    this.el = url.el;
    this.req = new K_Request(url);
  }

  /**
   * Returns all pending results and clears the result buffer.
   */
  consume() {
    const results = this.results;
    this.results = [];
    return results;
  }

  /**
   * Whether execution ended in failure.
   *
   * An execution is considered a failure if it encounters an error, times out,
   * or receives an HTTP response with a status above 399.
   */
  get isFailure() {
    return !!(
      this.error ||
      (this.status != null && this.status > 399) ||
      this.isTimeout
    );
  }

  /**
   * Executes the resolver and collects its results.
   *
   * Notifies consumers when execution starts, when the response status becomes
   * available, when non-empty result batches arrive, and when execution ends.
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
        this.results = this.results.concat(messages);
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
   * Aborts the underlying request.
   */
  abort() {
    this.req.abort();
  }
}
