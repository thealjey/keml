import { markStateDirty } from "../data.mts";
import { attribute } from "../util/attribute.mts";
import { pushRenderPayload } from "../util/bind.mts";
import { K_URL } from "./K_URL.mts";
import { ResolverJob } from "./ResolverJob.mts";

/**
 * Manages the requests initiated by an element.
 *
 * Controls how concurrent requests are handled through the `multiplex`
 * attribute. Tracks active jobs and exposes their aggregate loading state,
 * along with the failure and timeout status of the most recently added job.
 */
export class ResolverQueue {
  jobs: ResolverJob[] = [];
  isLoading = false;
  isFailure = false;
  isTimeout = false;

  constructor(public el: Element) {}

  /**
   * Determines how new requests are handled while other requests are active.
   *
   * - `parallel` processes each response as it becomes available. This is the
   *   default when the attribute is absent or unrecognized.
   * - `replace` aborts and discards existing jobs before starting the new one.
   * - `queue` processes responses in request order, allowing the current job
   *   to deliver documents incrementally.
   * - `ignore` skips a new request while any job is active.
   */
  get multiplex() {
    return attribute(this.el, "multiplex")?.value as
      "parallel" | "replace" | "queue" | "ignore" | undefined;
  }

  /** Returns the number of jobs currently held by the queue. */
  get size() {
    return this.jobs.length;
  }

  /**
   * Aborts every job and removes it from the queue.
   */
  abort() {
    for (const job of this.jobs) {
      job.abort();
    }
    this.jobs = [];
  }

  /**
   * Starts a new request for the element, subject to its multiplexing mode.
   *
   * In `ignore` mode, does nothing while another job is active. In `replace`
   * mode, aborts existing jobs before starting the new request.
   */
  push() {
    const multiplex = this.multiplex;

    if (multiplex !== "ignore" || !this.size) {
      multiplex === "replace" && this.abort();

      const job = new ResolverJob(new K_URL(this.el), this.onJobUpdate);

      this.jobs.push(job);
      job.start();
    }
  }

  /**
   * Removes a job from the queue without aborting it.
   */
  remove(index: number) {
    this.jobs.splice(index, 1);
  }

  onJobUpdate = () => {
    this.isLoading = this.isFailure = this.isTimeout = false;

    for (const job of this.jobs) {
      if (job.isLoading) {
        this.isLoading = true;
        break;
      }
    }

    const last = this.jobs[this.size - 1];
    if (last) {
      this.isFailure = last.isFailure;
      this.isTimeout = last.isTimeout;
    }

    for (
      let i = 0,
        job,
        isFailure,
        isTimeout,
        isLoading,
        docs,
        multiplex = this.multiplex;
      i < this.size;
      ++i
    ) {
      job = this.jobs[i]!;
      ({ isFailure, isTimeout, isLoading } = job);
      docs = job.consume();

      (docs.length || !isLoading) &&
        pushRenderPayload({ el: this.el, isFailure, isTimeout, docs });

      if (!isLoading) {
        this.remove(i--);
      } else if (multiplex === "queue") {
        break;
      }
    }

    markStateDirty();
  };
}
