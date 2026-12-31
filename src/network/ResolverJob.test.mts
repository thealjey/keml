import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  log: vi.fn(),
  readDelimited: vi.fn(),
  abort: vi.fn(),
}));

vi.mock("../util/log.mts", () => ({ log: mocks.log }));

vi.mock("../util/readDelimited.mts", () => ({
  readDelimited: mocks.readDelimited,
}));

vi.mock("./K_Request.mts", () => ({
  K_Request: class {
    abort = mocks.abort;
  },
}));

import { ResolverJob } from "./ResolverJob.mts";

function createJob(resolver = vi.fn()) {
  const el = document.createElement("div");
  const url = { el, resolver } as any;
  const onUpdate = vi.fn();

  return { job: new ResolverJob(url, onUpdate), el, url, resolver, onUpdate };
}

function deferred<T = void>() {
  let resolve!: (value: T) => void;

  const promise = new Promise<T>(r => {
    resolve = r;
  });

  return { promise, resolve };
}

describe("ResolverJob", () => {
  beforeEach(() => {
    vi.resetAllMocks();

    mocks.readDelimited.mockImplementation(async function* () {});
  });

  describe("initial state", () => {
    it("initializes with empty results and no failure", () => {
      const { job } = createJob();

      expect(job.isLoading).toBe(false);
      expect(job.isTimeout).toBe(false);
      expect(job.results).toEqual([]);
      expect(job.error).toBeUndefined();
      expect(job.status).toBeUndefined();
      expect(job.isFailure).toBe(false);
    });
  });

  describe("consume", () => {
    it("returns available results and clears them", () => {
      const { job } = createJob();

      job.results = ["first", "second"];

      expect(job.consume()).toEqual(["first", "second"]);
      expect(job.results).toEqual([]);
      expect(job.consume()).toEqual([]);
    });
  });

  describe("successful requests", () => {
    it("updates loading state and reports the response status", async () => {
      const resolver = vi.fn().mockResolvedValue({ status: 200 });
      const { job, onUpdate } = createJob(resolver);

      await job.start();

      expect(resolver).toHaveBeenCalledOnce();
      expect(resolver).toHaveBeenCalledWith(job.req);
      expect(job.status).toBe(200);
      expect(job.isLoading).toBe(false);
      expect(job.isFailure).toBe(false);

      expect(onUpdate).toHaveBeenCalledTimes(3);
    });

    it("makes streamed results available incrementally", async () => {
      const firstChunk = deferred();
      const continueStream = deferred();

      mocks.readDelimited.mockImplementation(async function* () {
        yield ["first", "second"];
        firstChunk.resolve();

        await continueStream.promise;

        yield ["third"];
      });

      const { job, onUpdate } = createJob(
        vi.fn().mockResolvedValue({ status: 200 }),
      );

      const pending = job.start();

      await firstChunk.promise;

      expect(job.isLoading).toBe(true);
      expect(job.results).toEqual(["first", "second"]);
      expect(onUpdate).toHaveBeenCalledTimes(3);

      expect(job.consume()).toEqual(["first", "second"]);
      expect(job.results).toEqual([]);

      continueStream.resolve();
      await pending;

      expect(job.results).toEqual(["third"]);
      expect(job.isLoading).toBe(false);
      expect(onUpdate).toHaveBeenCalledTimes(5);
    });

    it("does not notify when an empty chunk arrives", async () => {
      mocks.readDelimited.mockImplementation(async function* () {
        yield [];
        yield ["document"];
        yield [];
      });

      const { job, onUpdate } = createJob(
        vi.fn().mockResolvedValue({ status: 200 }),
      );

      await job.start();

      expect(job.results).toEqual(["document"]);
      expect(onUpdate).toHaveBeenCalledTimes(4);
    });
  });

  describe("HTTP failures", () => {
    it.each([400, 404, 500])("reports status %i as a failure", async status => {
      const { job } = createJob(vi.fn().mockResolvedValue({ status }));

      await job.start();

      expect(job.status).toBe(status);
      expect(job.isFailure).toBe(true);
      expect(job.error).toBeUndefined();
    });

    it("does not treat successful status codes as failures", async () => {
      const { job } = createJob(vi.fn().mockResolvedValue({ status: 399 }));

      await job.start();

      expect(job.isFailure).toBe(false);
    });
  });

  describe("resolver errors", () => {
    it("exposes the error and logs the failure", async () => {
      const error = new Error("Network error");
      const { job, el, onUpdate } = createJob(vi.fn().mockRejectedValue(error));

      await job.start();

      expect(job.error).toBe(error);
      expect(job.isFailure).toBe(true);
      expect(job.isLoading).toBe(false);
      expect(job.status).toBeUndefined();

      expect(mocks.log).toHaveBeenCalledOnce();
      expect(mocks.log).toHaveBeenCalledWith(el, "resolver error", error);

      expect(onUpdate).toHaveBeenCalledTimes(2);
    });

    it("does not report an AbortError as a failure", async () => {
      const error = new Error("Aborted");
      error.name = "AbortError";

      const { job } = createJob(vi.fn().mockRejectedValue(error));

      await job.start();

      expect(job.error).toBeUndefined();
      expect(job.isFailure).toBe(false);
      expect(job.isLoading).toBe(false);
      expect(mocks.log).not.toHaveBeenCalled();
    });
  });

  describe("timeouts", () => {
    it("reports a timeout and aborts the request", async () => {
      const error = new Error("Timed out");
      error.name = "TimeoutError";

      const { job, onUpdate } = createJob(vi.fn().mockRejectedValue(error));

      await job.start();

      expect(job.isTimeout).toBe(true);
      expect(job.isFailure).toBe(true);
      expect(job.isLoading).toBe(false);
      expect(mocks.abort).toHaveBeenCalledOnce();
      expect(mocks.log).not.toHaveBeenCalled();

      expect(onUpdate).toHaveBeenCalledTimes(2);
    });
  });

  describe("abort", () => {
    it("aborts the request", () => {
      const { job } = createJob();

      job.abort();

      expect(mocks.abort).toHaveBeenCalledOnce();
    });
  });

  describe("recovery", () => {
    it("resets previous failure state when starting another request", async () => {
      const resolver = vi
        .fn()
        .mockRejectedValueOnce(new Error("Network error"))
        .mockResolvedValueOnce({ status: 200 });

      const { job } = createJob(resolver);

      await job.start();

      expect(job.isFailure).toBe(true);
      expect(job.error).toBeInstanceOf(Error);

      await job.start();

      expect(job.isLoading).toBe(false);
      expect(job.isTimeout).toBe(false);
      expect(job.error).toBeUndefined();
      expect(job.status).toBe(200);
      expect(job.isFailure).toBe(false);
    });

    it("resets a previous timeout when starting another request", async () => {
      const timeout = new Error("Timed out");
      timeout.name = "TimeoutError";

      const resolver = vi
        .fn()
        .mockRejectedValueOnce(timeout)
        .mockResolvedValueOnce({ status: 200 });

      const { job } = createJob(resolver);

      await job.start();

      expect(job.isTimeout).toBe(true);

      await job.start();

      expect(job.isTimeout).toBe(false);
      expect(job.isFailure).toBe(false);
    });
  });
});
