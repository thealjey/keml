import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  multiplex: undefined as string | undefined,
  jobs: [] as any[],
  urls: [] as any[],
  nextJob: undefined as any,
  markStateDirty: vi.fn(),
  attribute: vi.fn(),
  pushRenderPayload: vi.fn(),
}));

vi.mock("../data.mts", () => ({ markStateDirty: mocks.markStateDirty }));

vi.mock("../util/attribute.mts", () => ({ attribute: mocks.attribute }));

vi.mock("../util/bind.mts", () => ({
  pushRenderPayload: mocks.pushRenderPayload,
}));

vi.mock("./K_URL.mts", () => ({
  K_URL: class {
    el: Element;

    constructor(el: Element) {
      this.el = el;
      mocks.urls.push(this);
    }
  },
}));

vi.mock("./ResolverJob.mts", () => ({
  ResolverJob: class {
    isLoading: boolean;
    isFailure: boolean;
    isTimeout: boolean;
    abort = vi.fn();
    start = vi.fn();
    consume: ReturnType<typeof vi.fn>;

    constructor(
      public url: any,
      public onUpdate: () => void,
    ) {
      const config = mocks.nextJob ?? {};
      this.isLoading = config.isLoading ?? true;
      this.isFailure = config.isFailure ?? false;
      this.isTimeout = config.isTimeout ?? false;
      this.consume = vi.fn(() => config.docs ?? []);
      mocks.jobs.push(this);
      mocks.nextJob = undefined;
    }
  },
}));

import { ResolverQueue } from "./ResolverQueue.mts";

const createQueue = () => new ResolverQueue(document.createElement("div"));

const createJob = (queue: ResolverQueue, config: any = {}) => {
  mocks.nextJob = config;
  queue.push();
  return mocks.jobs[mocks.jobs.length - 1];
};

beforeEach(() => {
  mocks.multiplex = undefined;
  mocks.jobs.length = 0;
  mocks.urls.length = 0;
  mocks.nextJob = undefined;

  mocks.markStateDirty.mockClear();
  mocks.attribute.mockReset();
  mocks.attribute.mockImplementation((_el, name) =>
    name === "multiplex" && mocks.multiplex !== undefined ?
      { value: mocks.multiplex }
    : undefined,
  );
  mocks.pushRenderPayload.mockClear();
});

describe("ResolverQueue", () => {
  describe("multiplex", () => {
    it("returns the multiplex attribute value", () => {
      const queue = createQueue();
      mocks.multiplex = "queue";

      expect(queue.multiplex).toBe("queue");
      expect(mocks.attribute).toHaveBeenCalledWith(queue.el, "multiplex");
    });

    it("returns undefined when the attribute is absent", () => {
      expect(createQueue().multiplex).toBeUndefined();
    });
  });

  describe("size", () => {
    it("returns the number of held jobs", () => {
      const queue = createQueue();

      createJob(queue);
      createJob(queue);

      expect(queue.size).toBe(2);
    });
  });

  describe("abort", () => {
    it("aborts every job and clears the queue", () => {
      const queue = createQueue();
      const first = createJob(queue);
      const second = createJob(queue);

      queue.abort();

      expect(first.abort).toHaveBeenCalledOnce();
      expect(second.abort).toHaveBeenCalledOnce();
      expect(queue.jobs).toEqual([]);
      expect(queue.size).toBe(0);
    });

    it("does nothing when the queue is empty", () => {
      const queue = createQueue();

      queue.abort();

      expect(queue.jobs).toEqual([]);
    });
  });

  describe("push", () => {
    it("starts a job in parallel mode", () => {
      const queue = createQueue();
      mocks.multiplex = "parallel";

      queue.push();

      expect(mocks.urls).toHaveLength(1);
      expect(mocks.urls[0].el).toBe(queue.el);
      expect(mocks.jobs).toHaveLength(1);
      expect(mocks.jobs[0].url).toBe(mocks.urls[0]);
      expect(mocks.jobs[0].onUpdate).toBe(queue.onJobUpdate);
      expect(mocks.jobs[0].start).toHaveBeenCalledOnce();
      expect(queue.size).toBe(1);
    });

    it("starts a job when multiplex is absent", () => {
      const queue = createQueue();

      queue.push();

      expect(mocks.jobs).toHaveLength(1);
      expect(mocks.jobs[0].start).toHaveBeenCalledOnce();
    });

    it("starts a job for an unrecognized multiplex value", () => {
      const queue = createQueue();
      mocks.multiplex = "unknown";

      queue.push();

      expect(mocks.jobs).toHaveLength(1);
      expect(mocks.jobs[0].start).toHaveBeenCalledOnce();
    });

    it("aborts existing jobs before starting a replacement", () => {
      const queue = createQueue();
      mocks.multiplex = "replace";
      const previous = createJob(queue);

      queue.push();

      expect(previous.abort).toHaveBeenCalledOnce();
      expect(queue.jobs).toHaveLength(1);
      expect(mocks.jobs[1].start).toHaveBeenCalledOnce();
      expect(queue.jobs[0]).toBe(mocks.jobs[1]);
    });

    it("starts a job in queue mode without aborting existing jobs", () => {
      const queue = createQueue();
      mocks.multiplex = "queue";
      const previous = createJob(queue);

      queue.push();

      expect(previous.abort).not.toHaveBeenCalled();
      expect(queue.jobs).toHaveLength(2);
      expect(mocks.jobs[1].start).toHaveBeenCalledOnce();
    });

    it("ignores a new request while a job is active in ignore mode", () => {
      const queue = createQueue();
      mocks.multiplex = "ignore";
      createJob(queue);

      queue.push();

      expect(mocks.urls).toHaveLength(1);
      expect(mocks.jobs).toHaveLength(1);
      expect(queue.size).toBe(1);
    });

    it("starts a job in ignore mode when the queue is empty", () => {
      const queue = createQueue();
      mocks.multiplex = "ignore";

      queue.push();

      expect(mocks.jobs).toHaveLength(1);
      expect(mocks.jobs[0].start).toHaveBeenCalledOnce();
    });
  });

  describe("remove", () => {
    it("removes the job at the specified index without aborting it", () => {
      const queue = createQueue();
      const first = createJob(queue);
      const second = createJob(queue);

      queue.remove(0);

      expect(queue.jobs).toEqual([second]);
      expect(first.abort).not.toHaveBeenCalled();
      expect(queue.size).toBe(1);
    });
  });

  describe("onJobUpdate", () => {
    it("resets aggregate state and derives loading state from active jobs", () => {
      const queue = createQueue();
      const first = createJob(queue, { isLoading: false });
      const second = createJob(queue, { isLoading: true });

      queue.isLoading = queue.isFailure = queue.isTimeout = true;
      queue.onJobUpdate();

      expect(queue.isLoading).toBe(true);
      expect(first.consume).toHaveBeenCalledOnce();
      expect(second.consume).toHaveBeenCalledOnce();
      expect(mocks.markStateDirty).toHaveBeenCalledOnce();
    });

    it("uses the most recently added job for failure and timeout state", () => {
      const queue = createQueue();
      createJob(queue, { isFailure: true, isTimeout: true });
      createJob(queue, { isFailure: false, isTimeout: false });

      queue.onJobUpdate();

      expect(queue.isFailure).toBe(false);
      expect(queue.isTimeout).toBe(false);
    });

    it("renders documents consumed from a loading job", () => {
      const queue = createQueue();
      const docs = [document.createElement("p")];
      const job = createJob(queue, { docs, isLoading: true });

      queue.onJobUpdate();

      expect(job.consume).toHaveBeenCalledOnce();
      expect(mocks.pushRenderPayload).toHaveBeenCalledOnce();
      expect(mocks.pushRenderPayload).toHaveBeenCalledWith({
        el: queue.el,
        isFailure: false,
        isTimeout: false,
        docs,
      });
      expect(queue.jobs).toContain(job);
    });

    it("renders an empty payload when a job has finished", () => {
      const queue = createQueue();
      const job = createJob(queue, { isLoading: false });

      queue.onJobUpdate();

      expect(mocks.pushRenderPayload).toHaveBeenCalledWith({
        el: queue.el,
        isFailure: false,
        isTimeout: false,
        docs: [],
      });
      expect(queue.jobs).not.toContain(job);
    });

    it("does not render an empty payload while a job is loading", () => {
      const queue = createQueue();
      createJob(queue, { isLoading: true, docs: [] });

      queue.onJobUpdate();

      expect(mocks.pushRenderPayload).not.toHaveBeenCalled();
    });

    it("renders failure and timeout state from a completed job", () => {
      const queue = createQueue();
      createJob(queue, { isLoading: false, isFailure: true, isTimeout: true });

      queue.onJobUpdate();

      expect(mocks.pushRenderPayload).toHaveBeenCalledWith({
        el: queue.el,
        isFailure: true,
        isTimeout: true,
        docs: [],
      });
      expect(queue.isFailure).toBe(true);
      expect(queue.isTimeout).toBe(true);
    });

    it("removes multiple completed jobs without skipping entries", () => {
      const queue = createQueue();
      const first = createJob(queue, { isLoading: false });
      const second = createJob(queue, { isLoading: false });
      const third = createJob(queue, { isLoading: false });

      queue.onJobUpdate();

      expect(queue.jobs).toEqual([]);
      expect(first.consume).toHaveBeenCalledOnce();
      expect(second.consume).toHaveBeenCalledOnce();
      expect(third.consume).toHaveBeenCalledOnce();
      expect(mocks.pushRenderPayload).toHaveBeenCalledTimes(3);
    });

    it("processes only the first active job in queue mode", () => {
      const queue = createQueue();
      mocks.multiplex = "queue";
      const first = createJob(queue, { isLoading: true });
      const second = createJob(queue, { isLoading: true });

      queue.onJobUpdate();

      expect(first.consume).toHaveBeenCalledOnce();
      expect(second.consume).not.toHaveBeenCalled();
      expect(mocks.pushRenderPayload).not.toHaveBeenCalled();
      expect(queue.jobs).toEqual([first, second]);
    });

    it("continues processing after removing a completed job in queue mode", () => {
      const queue = createQueue();
      mocks.multiplex = "queue";
      const first = createJob(queue, { isLoading: false });
      const second = createJob(queue, { isLoading: true });

      queue.onJobUpdate();

      expect(first.consume).toHaveBeenCalledOnce();
      expect(second.consume).toHaveBeenCalledOnce();
      expect(mocks.pushRenderPayload).toHaveBeenCalledOnce();
      expect(queue.jobs).toEqual([second]);
    });

    it("marks state dirty even when there are no jobs", () => {
      const queue = createQueue();

      queue.onJobUpdate();

      expect(mocks.pushRenderPayload).not.toHaveBeenCalled();
      expect(mocks.markStateDirty).toHaveBeenCalledOnce();
    });
  });
});
