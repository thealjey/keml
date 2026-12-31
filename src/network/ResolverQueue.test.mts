import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  attribute: vi.fn(),
  pushRenderPayload: vi.fn(),
  jobInstances: [] as any[],
}));

vi.mock("../util/attribute.mts", () => ({ attribute: mocks.attribute }));

vi.mock("../util/bind.mts", () => ({
  pushRenderPayload: mocks.pushRenderPayload,
}));

vi.mock("./K_URL.mts", () => ({
  K_URL: class {
    constructor(public el: Element) {}
  },
}));

vi.mock("./ResolverJob.mts", () => ({
  ResolverJob: class {
    isLoading = true;
    isFailure = false;
    isTimeout = false;
    results: string[] = [];
    abort = vi.fn();
    start = vi.fn();

    constructor(
      public url: any,
      public onUpdate: () => void,
    ) {
      mocks.jobInstances.push(this);
    }

    consume() {
      const results = this.results;
      this.results = [];
      return results;
    }
  },
}));

import { ResolverQueue } from "./ResolverQueue.mts";

function createQueue(multiplex?: string) {
  const el = document.createElement("div");

  if (multiplex !== undefined) {
    el.setAttribute("multiplex", multiplex);
  }

  const queue = new ResolverQueue(el);

  return { queue, el };
}

function addJob(
  queue: ResolverQueue,
  options: {
    isLoading?: boolean;
    isFailure?: boolean;
    isTimeout?: boolean;
    results?: string[];
  } = {},
) {
  const job = {
    isLoading: options.isLoading ?? true,
    isFailure: options.isFailure ?? false,
    isTimeout: options.isTimeout ?? false,
    results: options.results ?? [],
    abort: vi.fn(),
    start: vi.fn(),
    consume() {
      const results = this.results;
      this.results = [];
      return results;
    },
  };

  queue.jobs.push(job as any);

  return job;
}

describe("ResolverQueue", () => {
  beforeEach(() => {
    mocks.attribute.mockImplementation((el, name) => {
      const value = el.getAttribute(name);
      return value === null ? undefined : { value };
    });

    mocks.pushRenderPayload.mockClear();
    mocks.jobInstances.length = 0;
  });

  describe("multiplex", () => {
    it.each([["parallel"], ["replace"], ["queue"], ["ignore"]])(
      "returns the %s attribute",
      value => {
        const { queue } = createQueue(value);

        expect(queue.multiplex).toBe(value);
      },
    );

    it("returns undefined when the attribute is absent", () => {
      const { queue } = createQueue();

      expect(queue.multiplex).toBeUndefined();
    });

    it("returns an unrecognized value unchanged", () => {
      const { queue } = createQueue("unknown");

      expect(queue.multiplex).toBe("unknown");
    });
  });

  describe("size", () => {
    it("returns the number of jobs", () => {
      const { queue } = createQueue();

      expect(queue.size).toBe(0);

      addJob(queue);
      addJob(queue);

      expect(queue.size).toBe(2);
    });
  });

  describe("abort", () => {
    it("aborts every job and empties the queue", () => {
      const { queue } = createQueue();

      const first = addJob(queue);
      const second = addJob(queue);
      const third = addJob(queue);

      queue.abort();

      expect(first.abort).toHaveBeenCalledOnce();
      expect(second.abort).toHaveBeenCalledOnce();
      expect(third.abort).toHaveBeenCalledOnce();
      expect(queue.jobs).toEqual([]);
      expect(queue.size).toBe(0);
    });

    it("does nothing when the queue is empty", () => {
      const { queue } = createQueue();

      expect(() => queue.abort()).not.toThrow();
      expect(queue.size).toBe(0);
    });
  });

  describe("remove", () => {
    it("removes the requested job without aborting it", () => {
      const { queue } = createQueue();

      const first = addJob(queue);
      const second = addJob(queue);
      const third = addJob(queue);

      queue.remove(1);

      expect(queue.jobs).toEqual([first, third]);
      expect(second.abort).not.toHaveBeenCalled();
      expect(queue.size).toBe(2);
    });
  });

  describe("push", () => {
    it("creates and starts a job in parallel mode", () => {
      const { queue, el } = createQueue("parallel");

      queue.push();

      expect(queue.size).toBe(1);
      expect(mocks.jobInstances).toHaveLength(1);

      const job = mocks.jobInstances[0];

      expect(job.url.el).toBe(el);
      expect(job.onUpdate).toBe(queue.onJobUpdate);
      expect(job.start).toHaveBeenCalledOnce();
    });

    it("uses parallel mode when multiplex is absent", () => {
      const { queue } = createQueue();

      queue.push();

      expect(queue.size).toBe(1);
      expect(mocks.jobInstances[0].start).toHaveBeenCalledOnce();
    });

    it("uses parallel mode for an unrecognized value", () => {
      const { queue } = createQueue("unknown");

      queue.push();

      expect(queue.size).toBe(1);
      expect(mocks.jobInstances[0].start).toHaveBeenCalledOnce();
    });

    it("keeps existing jobs in parallel mode", () => {
      const { queue } = createQueue("parallel");

      const existing = addJob(queue);

      queue.push();

      expect(queue.size).toBe(2);
      expect(existing.abort).not.toHaveBeenCalled();
    });

    it("aborts existing jobs before starting a replacement", () => {
      const { queue } = createQueue("replace");

      const first = addJob(queue);
      const second = addJob(queue);

      queue.push();

      expect(first.abort).toHaveBeenCalledOnce();
      expect(second.abort).toHaveBeenCalledOnce();
      expect(queue.size).toBe(1);
      expect(queue.jobs[0]).toBe(mocks.jobInstances[0]);
      expect(mocks.jobInstances[0].start).toHaveBeenCalledOnce();
    });

    it("starts a job in replace mode when the queue is empty", () => {
      const { queue } = createQueue("replace");

      queue.push();

      expect(queue.size).toBe(1);
      expect(mocks.jobInstances[0].start).toHaveBeenCalledOnce();
    });

    it("ignores a request while another job exists", () => {
      const { queue } = createQueue("ignore");

      const existing = addJob(queue);

      queue.push();

      expect(queue.size).toBe(1);
      expect(existing.abort).not.toHaveBeenCalled();
      expect(mocks.jobInstances).toHaveLength(0);
    });

    it("accepts a request in ignore mode when the queue is empty", () => {
      const { queue } = createQueue("ignore");

      queue.push();

      expect(queue.size).toBe(1);
      expect(mocks.jobInstances).toHaveLength(1);
      expect(mocks.jobInstances[0].start).toHaveBeenCalledOnce();
    });

    it("starts a new job in queue mode without removing existing jobs", () => {
      const { queue } = createQueue("queue");

      const existing = addJob(queue);

      queue.push();

      expect(queue.size).toBe(2);
      expect(existing.abort).not.toHaveBeenCalled();
      expect(mocks.jobInstances).toHaveLength(1);
      expect(mocks.jobInstances[0].start).toHaveBeenCalledOnce();
    });
  });

  describe("onJobUpdate", () => {
    it("reports aggregate loading state", () => {
      const { queue } = createQueue();

      const first = addJob(queue, { isLoading: false });
      const second = addJob(queue, { isLoading: true });
      const third = addJob(queue, { isLoading: false });

      queue.onJobUpdate();

      expect(queue.isLoading).toBe(true);
      expect(first.results).toEqual([]);
      expect(second.results).toEqual([]);
      expect(third.results).toEqual([]);
    });

    it("reports failure and timeout from the last job", () => {
      const { queue } = createQueue();

      addJob(queue, { isFailure: true, isTimeout: true });

      addJob(queue, { isFailure: false, isTimeout: false });

      queue.onJobUpdate();

      expect(queue.isFailure).toBe(false);
      expect(queue.isTimeout).toBe(false);
    });

    it("reports failure and timeout from the most recently added job", () => {
      const { queue } = createQueue();

      addJob(queue, { isLoading: true, isFailure: true, isTimeout: true });

      queue.onJobUpdate();

      expect(queue.isLoading).toBe(true);
      expect(queue.isFailure).toBe(true);
      expect(queue.isTimeout).toBe(true);
    });

    it("resets aggregate state when there are no jobs", () => {
      const { queue } = createQueue();

      queue.isLoading = true;
      queue.isFailure = true;
      queue.isTimeout = true;

      queue.onJobUpdate();

      expect(queue.isLoading).toBe(false);
      expect(queue.isFailure).toBe(false);
      expect(queue.isTimeout).toBe(false);
    });

    it("renders results from a loading job", () => {
      const { queue, el } = createQueue();

      const job = addJob(queue, {
        isLoading: true,
        results: ["first", "second"],
      });

      queue.onJobUpdate();

      expect(mocks.pushRenderPayload).toHaveBeenCalledOnce();
      expect(mocks.pushRenderPayload).toHaveBeenCalledWith({
        el,
        isFailure: false,
        isTimeout: false,
        results: ["first", "second"],
      });

      expect(job.results).toEqual([]);
      expect(queue.size).toBe(1);
    });

    it("does not render an empty result from a loading job", () => {
      const { queue } = createQueue();

      addJob(queue, { isLoading: true });

      queue.onJobUpdate();

      expect(mocks.pushRenderPayload).not.toHaveBeenCalled();
    });

    it("renders an empty result when a job finishes", () => {
      const { queue, el } = createQueue();

      addJob(queue, { isLoading: false });

      queue.onJobUpdate();

      expect(mocks.pushRenderPayload).toHaveBeenCalledOnce();
      expect(mocks.pushRenderPayload).toHaveBeenCalledWith({
        el,
        isFailure: false,
        isTimeout: false,
        results: [],
      });
    });

    it("removes completed jobs", () => {
      const { queue } = createQueue();

      const first = addJob(queue, { isLoading: false });
      const second = addJob(queue, { isLoading: true });
      const third = addJob(queue, { isLoading: false });

      queue.onJobUpdate();

      expect(queue.jobs).toEqual([second]);
      expect(queue.size).toBe(1);
      expect(first.results).toEqual([]);
      expect(third.results).toEqual([]);
    });

    it("processes all jobs in parallel mode", () => {
      const { queue } = createQueue("parallel");

      const first = addJob(queue, { isLoading: true, results: ["first"] });

      const second = addJob(queue, { isLoading: true, results: ["second"] });

      queue.onJobUpdate();

      expect(mocks.pushRenderPayload).toHaveBeenCalledTimes(2);
      expect(mocks.pushRenderPayload).toHaveBeenNthCalledWith(
        1,
        expect.objectContaining({ results: ["first"] }),
      );
      expect(mocks.pushRenderPayload).toHaveBeenNthCalledWith(
        2,
        expect.objectContaining({ results: ["second"] }),
      );

      expect(first.results).toEqual([]);
      expect(second.results).toEqual([]);
    });

    it("stops processing after the first loading job in queue mode", () => {
      const { queue } = createQueue("queue");

      const first = addJob(queue, { isLoading: true, results: ["first"] });

      const second = addJob(queue, { isLoading: true, results: ["second"] });

      queue.onJobUpdate();

      expect(mocks.pushRenderPayload).toHaveBeenCalledOnce();
      expect(mocks.pushRenderPayload).toHaveBeenCalledWith(
        expect.objectContaining({ results: ["first"] }),
      );

      expect(first.results).toEqual([]);
      expect(second.results).toEqual(["second"]);
    });

    it("processes completed jobs before stopping at a loading job in queue mode", () => {
      const { queue } = createQueue("queue");

      const first = addJob(queue, { isLoading: false, results: ["first"] });

      const second = addJob(queue, { isLoading: true, results: ["second"] });

      const third = addJob(queue, { isLoading: true, results: ["third"] });

      queue.onJobUpdate();

      expect(queue.jobs).toEqual([second, third]);
      expect(mocks.pushRenderPayload).toHaveBeenCalledTimes(2);

      expect(mocks.pushRenderPayload).toHaveBeenNthCalledWith(
        1,
        expect.objectContaining({ results: ["first"] }),
      );

      expect(mocks.pushRenderPayload).toHaveBeenNthCalledWith(
        2,
        expect.objectContaining({ results: ["second"] }),
      );

      expect(first.results).toEqual([]);
      expect(third.results).toEqual(["third"]);
    });

    it("continues processing after removing completed jobs", () => {
      const { queue } = createQueue("parallel");

      const first = addJob(queue, { isLoading: false, results: ["first"] });

      const second = addJob(queue, { isLoading: false, results: ["second"] });

      queue.onJobUpdate();

      expect(queue.size).toBe(0);
      expect(first.results).toEqual([]);
      expect(second.results).toEqual([]);
      expect(mocks.pushRenderPayload).toHaveBeenCalledTimes(2);
    });

    it("passes failure and timeout state with the rendered results", () => {
      const { queue, el } = createQueue();

      addJob(queue, {
        isLoading: false,
        isFailure: true,
        isTimeout: true,
        results: ["partial"],
      });

      queue.onJobUpdate();

      expect(mocks.pushRenderPayload).toHaveBeenCalledWith({
        el,
        isFailure: true,
        isTimeout: true,
        results: ["partial"],
      });
    });

    it("delivers results only once", () => {
      const { queue } = createQueue();

      const job = addJob(queue, { isLoading: true, results: ["document"] });

      queue.onJobUpdate();
      queue.onJobUpdate();

      expect(mocks.pushRenderPayload).toHaveBeenCalledOnce();
      expect(job.results).toEqual([]);
    });
  });
});
