import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  jobs: [] as any[],
  pushRenderPayload: vi.fn(),
  markStateDirty: vi.fn(),
}));

vi.mock("../data.mts", () => ({
  markStateDirty: mocks.markStateDirty,
  renderQueue: [],
}));

vi.mock("../util/bind.mts", () => ({
  pushRenderPayload: mocks.pushRenderPayload,
}));

vi.mock("./ResolverJob.mts", () => ({
  ResolverJob: class {
    el: Element;
    isLoading = false;
    isFailure = false;
    isTimeout = false;
    docs: Document[] = [];
    abort = vi.fn();
    start = vi.fn();
    onUpdate: () => void;

    constructor(
      public url: any,
      onUpdate: () => void,
    ) {
      this.el = url.el;
      this.onUpdate = onUpdate;
      mocks.jobs.push(this);
    }

    consume() {
      const docs = this.docs;
      this.docs = [];
      return docs;
    }
  },
}));

import { ResolverQueue } from "./ResolverQueue.mts";

describe("ResolverQueue", () => {
  const createQueue = () => {
    const el = document.createElement("div");
    el.setAttribute("action", "/endpoint");
    return new ResolverQueue(el);
  };

  beforeEach(() => {
    mocks.jobs.length = 0;
    mocks.pushRenderPayload.mockClear();
    mocks.markStateDirty.mockClear();
  });

  it("initializes with no jobs or active states", () => {
    const queue = createQueue();

    expect(queue.jobs).toEqual([]);
    expect(queue.size).toBe(0);
    expect(queue.isLoading).toBe(false);
    expect(queue.isFailure).toBe(false);
    expect(queue.isTimeout).toBe(false);
  });

  it("reads the multiplex attribute", () => {
    const queue = createQueue();

    expect(queue.multiplex).toBeUndefined();

    queue.el.setAttribute("multiplex", "queue");

    expect(queue.multiplex).toBe("queue");
  });

  it("adds and starts a job", () => {
    const queue = createQueue();

    queue.push();

    expect(queue.size).toBe(1);
    expect(mocks.jobs[0].start).toHaveBeenCalledOnce();
    expect(mocks.jobs[0].url.el).toBe(queue.el);
  });

  it("allows parallel jobs by default", () => {
    const queue = createQueue();

    queue.push();
    queue.push();

    expect(queue.size).toBe(2);
  });

  it("ignores new jobs when multiplex is ignore and a job exists", () => {
    const queue = createQueue();
    queue.push();

    queue.el.setAttribute("multiplex", "ignore");
    queue.push();

    expect(queue.size).toBe(1);
  });

  it("allows a job when multiplex is ignore and the queue is empty", () => {
    const queue = createQueue();
    queue.el.setAttribute("multiplex", "ignore");

    queue.push();

    expect(queue.size).toBe(1);
    expect(mocks.jobs[0].start).toHaveBeenCalledOnce();
  });

  it("aborts existing jobs when multiplex is replace", () => {
    const queue = createQueue();
    queue.push();

    const previous = mocks.jobs[0];

    queue.el.setAttribute("multiplex", "replace");
    queue.push();

    expect(previous.abort).toHaveBeenCalledOnce();
    expect(queue.size).toBe(1);
    expect(queue.jobs[0]).not.toBe(previous);
  });

  it("aborts all jobs and clears the queue", () => {
    const queue = createQueue();
    queue.push();
    queue.push();

    const jobs = [...mocks.jobs];

    queue.abort();

    expect(jobs[0].abort).toHaveBeenCalledOnce();
    expect(jobs[1].abort).toHaveBeenCalledOnce();
    expect(queue.jobs).toEqual([]);
    expect(queue.size).toBe(0);
  });

  it("removes a job at the specified index", () => {
    const queue = createQueue();
    queue.push();
    queue.push();

    const second = queue.jobs[1];

    queue.remove(0);

    expect(queue.size).toBe(1);
    expect(queue.jobs[0]).toBe(second);
  });

  it("updates loading state when any job is loading", () => {
    const queue = createQueue();
    queue.push();
    queue.push();

    mocks.jobs[1].isLoading = true;

    queue.onJobUpdate();

    expect(queue.isLoading).toBe(true);
    expect(queue.isFailure).toBe(false);
    expect(queue.isTimeout).toBe(false);
  });

  it("takes failure and timeout state from the last job", () => {
    const queue = createQueue();
    queue.push();
    queue.push();

    mocks.jobs[0].isLoading = true;
    mocks.jobs[1].isLoading = true;

    mocks.jobs[0].isFailure = true;
    mocks.jobs[0].isTimeout = true;

    queue.onJobUpdate();

    expect(queue.isFailure).toBe(false);
    expect(queue.isTimeout).toBe(false);

    mocks.jobs[1].isFailure = true;
    mocks.jobs[1].isTimeout = true;

    queue.onJobUpdate();

    expect(queue.isFailure).toBe(true);
    expect(queue.isTimeout).toBe(true);
  });

  it("pushes render payloads when a job has documents", () => {
    const queue = createQueue();
    queue.push();

    const job = mocks.jobs[0];
    const doc = document.implementation.createHTMLDocument("result");

    job.isLoading = true;
    job.docs.push(doc);

    queue.onJobUpdate();

    expect(mocks.pushRenderPayload).toHaveBeenCalledWith({
      el: queue.el,
      isFailure: false,
      isTimeout: false,
      docs: [doc],
    });
    expect(job.docs).toEqual([]);
    expect(queue.size).toBe(1);
  });

  it("pushes an empty render payload when a job finishes without documents", () => {
    const queue = createQueue();
    queue.push();

    queue.onJobUpdate();

    expect(mocks.pushRenderPayload).toHaveBeenCalledWith({
      el: queue.el,
      isFailure: false,
      isTimeout: false,
      docs: [],
    });
    expect(queue.size).toBe(0);
  });

  it("does not push an empty payload while a job is loading", () => {
    const queue = createQueue();
    queue.push();

    mocks.jobs[0].isLoading = true;

    queue.onJobUpdate();

    expect(mocks.pushRenderPayload).not.toHaveBeenCalled();
    expect(queue.size).toBe(1);
  });

  it("removes all finished jobs while iterating", () => {
    const queue = createQueue();
    queue.push();
    queue.push();

    queue.onJobUpdate();

    expect(queue.size).toBe(0);
    expect(mocks.pushRenderPayload).toHaveBeenCalledTimes(2);
  });

  it("processes only the first active job in queue mode", () => {
    const queue = createQueue();
    queue.el.setAttribute("multiplex", "queue");
    queue.push();
    queue.push();

    mocks.jobs[0].isLoading = true;
    mocks.jobs[1].docs.push(
      document.implementation.createHTMLDocument("second"),
    );

    queue.onJobUpdate();

    expect(mocks.jobs[0].docs).toEqual([]);
    expect(mocks.jobs[1].docs).toHaveLength(1);
    expect(mocks.pushRenderPayload).not.toHaveBeenCalled();
    expect(queue.size).toBe(2);
  });

  it("marks state dirty after a job update", () => {
    const queue = createQueue();

    queue.onJobUpdate();

    expect(mocks.markStateDirty).toHaveBeenCalledOnce();
  });
});
