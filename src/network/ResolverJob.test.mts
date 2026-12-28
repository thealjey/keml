import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  log: vi.fn(),
  parseHTML: vi.fn(),
  readDelimited: vi.fn(),
  K_Request: vi.fn(),
  requestAbort: vi.fn(),
}));

vi.mock("../util/log.mts", () => ({ log: mocks.log }));

vi.mock("../util/parseHTML.mts", () => ({ parseHTML: mocks.parseHTML }));

vi.mock("../util/readDelimited.mts", () => ({
  readDelimited: mocks.readDelimited,
}));

vi.mock("./K_Request.mts", () => ({
  K_Request: class {
    constructor(url: unknown) {
      mocks.K_Request(url);
      return { abort: mocks.requestAbort };
    }
  },
}));

vi.mock("./K_URL.mts", () => ({ K_URL: class {} }));

import { ResolverJob } from "./ResolverJob.mts";

const createURL = (resolver = vi.fn()) => ({
  el: document.createElement("div"),
  resolver,
});

const createJob = (url = createURL(), onUpdate = vi.fn()) => ({
  job: new ResolverJob(url as any, onUpdate),
  url,
  onUpdate,
});

const response = (status = 200) => ({ status }) as Response;

beforeEach(() => {
  vi.clearAllMocks();

  mocks.parseHTML.mockImplementation((message: string) => ({ message }));

  mocks.readDelimited.mockImplementation(async function* () {});
});

describe("ResolverJob", () => {
  it("initializes its request, element, and observable state", () => {
    const url = createURL();
    const onUpdate = vi.fn();
    const { job } = createJob(url, onUpdate);

    expect(mocks.K_Request).toHaveBeenCalledOnce();
    expect(mocks.K_Request).toHaveBeenCalledWith(url);
    expect(job.req).toEqual({ abort: mocks.requestAbort });
    expect(job.el).toBe(url.el);
    expect(job.onUpdate).toBe(onUpdate);
    expect(job.isLoading).toBe(false);
    expect(job.isTimeout).toBe(false);
    expect(job.docs).toEqual([]);
    expect(job.error).toBeUndefined();
    expect(job.status).toBeUndefined();
  });
});

describe("ResolverJob.consume", () => {
  it("returns all available documents and clears them", () => {
    const { job } = createJob();
    const docs = [{}, {}] as Document[];

    job.docs = docs;

    expect(job.consume()).toBe(docs);
    expect(job.docs).toEqual([]);
    expect(job.consume()).toEqual([]);
  });
});

describe("ResolverJob.isFailure", () => {
  it("returns false when there is no failure state", () => {
    const { job } = createJob();

    expect(job.isFailure).toBe(false);
  });

  it("returns true when an error exists", () => {
    const { job } = createJob();

    job.error = new Error("failed");

    expect(job.isFailure).toBe(true);
  });

  it("returns true when the HTTP status is unsuccessful", () => {
    const { job } = createJob();

    job.status = 400;

    expect(job.isFailure).toBe(true);
  });

  it("returns false when the HTTP status is successful", () => {
    const { job } = createJob();

    job.status = 399;

    expect(job.isFailure).toBe(false);
  });

  it("returns false when the status is null", () => {
    const { job } = createJob();

    job.status = null as any;

    expect(job.isFailure).toBe(false);
  });

  it("returns true when the request timed out", () => {
    const { job } = createJob();

    job.isTimeout = true;

    expect(job.isFailure).toBe(true);
  });
});

describe("ResolverJob.start", () => {
  it("resolves the response and updates the status", async () => {
    const res = response(201);
    const resolver = vi.fn().mockResolvedValue(res);
    const { job, url, onUpdate } = createJob(createURL(resolver));

    await job.start();

    expect(resolver).toHaveBeenCalledWith(job.req);
    expect(job.status).toBe(201);
    expect(job.isLoading).toBe(false);
    expect(job.isTimeout).toBe(false);
    expect(onUpdate).toHaveBeenCalledTimes(3);
    expect(mocks.readDelimited).toHaveBeenCalledWith(res, /<!--\s*keml\s*-->/i);
    expect(url.resolver).toBe(resolver);
  });

  it("sets loading state and clears previous results before starting", async () => {
    const resolver = vi.fn().mockResolvedValue(response());
    const { job, onUpdate } = createJob(createURL(resolver));

    job.isTimeout = true;
    job.error = new Error("previous error");
    job.status = 500;

    let stateAtFirstUpdate: unknown;

    onUpdate.mockImplementationOnce(() => {
      stateAtFirstUpdate = {
        isLoading: job.isLoading,
        isTimeout: job.isTimeout,
        error: job.error,
        status: job.status,
      };
    });

    await job.start();

    expect(stateAtFirstUpdate).toEqual({
      isLoading: true,
      isTimeout: false,
      error: undefined,
      status: undefined,
    });
    expect(job.status).toBe(200);
    expect(job.error).toBeUndefined();
  });

  it("parses received messages and notifies after each nonempty batch", async () => {
    const firstDoc = { message: "first" };
    const secondDoc = { message: "second" };

    mocks.parseHTML
      .mockReturnValueOnce(firstDoc)
      .mockReturnValueOnce(secondDoc);

    mocks.readDelimited.mockImplementation(async function* () {
      yield ["<p>first</p>"];
      yield [];
      yield ["<p>second</p>"];
    });

    const { job, onUpdate } = createJob(
      createURL(vi.fn().mockResolvedValue(response())),
    );

    await job.start();

    expect(mocks.parseHTML).toHaveBeenCalledTimes(2);
    expect(mocks.parseHTML).toHaveBeenNthCalledWith(1, "<p>first</p>");
    expect(mocks.parseHTML).toHaveBeenNthCalledWith(2, "<p>second</p>");
    expect(job.docs).toEqual([firstDoc, secondDoc]);
    expect(onUpdate).toHaveBeenCalledTimes(5);
  });

  it("does not notify for empty message batches", async () => {
    mocks.readDelimited.mockImplementation(async function* () {
      yield [];
      yield [];
    });

    const { job, onUpdate } = createJob(
      createURL(vi.fn().mockResolvedValue(response())),
    );

    await job.start();

    expect(mocks.parseHTML).not.toHaveBeenCalled();
    expect(onUpdate).toHaveBeenCalledTimes(3);
  });

  it("logs an ordinary resolver error and stores it", async () => {
    const error = new Error("resolver failed");
    const resolver = vi.fn().mockRejectedValue(error);
    const { job, onUpdate, url } = createJob(createURL(resolver));

    await job.start();

    expect(mocks.log).toHaveBeenCalledOnce();
    expect(mocks.log).toHaveBeenCalledWith(url.el, "resolver error", error);
    expect(job.error).toBe(error);
    expect(job.isTimeout).toBe(false);
    expect(job.isFailure).toBe(true);
    expect(job.isLoading).toBe(false);
    expect(onUpdate).toHaveBeenCalledTimes(2);
  });

  it("handles AbortError without logging or recording a failure", async () => {
    const error = new DOMException("Abort", "AbortError");
    const resolver = vi.fn().mockRejectedValue(error);
    const { job, onUpdate } = createJob(createURL(resolver));

    await job.start();

    expect(mocks.log).not.toHaveBeenCalled();
    expect(job.error).toBeUndefined();
    expect(job.isTimeout).toBe(false);
    expect(job.isFailure).toBe(false);
    expect(job.isLoading).toBe(false);
    expect(mocks.requestAbort).not.toHaveBeenCalled();
    expect(onUpdate).toHaveBeenCalledTimes(2);
  });

  it("handles TimeoutError by marking timeout and aborting the request", async () => {
    const error = new DOMException("Timeout", "TimeoutError");
    const resolver = vi.fn().mockRejectedValue(error);
    const { job, onUpdate } = createJob(createURL(resolver));

    await job.start();

    expect(job.isTimeout).toBe(true);
    expect(job.isFailure).toBe(true);
    expect(job.error).toBeUndefined();
    expect(mocks.requestAbort).toHaveBeenCalledOnce();
    expect(mocks.log).not.toHaveBeenCalled();
    expect(job.isLoading).toBe(false);
    expect(onUpdate).toHaveBeenCalledTimes(2);
  });

  it("logs errors thrown while processing the response stream", async () => {
    const error = new Error("stream failed");

    mocks.readDelimited.mockImplementation(async function* () {
      throw error;
    });

    const { job, url, onUpdate } = createJob(
      createURL(vi.fn().mockResolvedValue(response())),
    );

    await job.start();

    expect(mocks.log).toHaveBeenCalledWith(url.el, "resolver error", error);
    expect(job.error).toBe(error);
    expect(job.isFailure).toBe(true);
    expect(job.isLoading).toBe(false);
    expect(onUpdate).toHaveBeenCalledTimes(3);
  });

  it("keeps documents received before a stream error", async () => {
    const doc = { message: "received" };
    const error = new Error("stream failed");

    mocks.parseHTML.mockReturnValue(doc);
    mocks.readDelimited.mockImplementation(async function* () {
      yield ["<p>received</p>"];
      throw error;
    });

    const { job } = createJob(createURL(vi.fn().mockResolvedValue(response())));

    await job.start();

    expect(job.docs).toEqual([doc]);
    expect(job.error).toBe(error);
  });

  it("finishes loading after an unsuccessful HTTP response", async () => {
    const { job, onUpdate } = createJob(
      createURL(vi.fn().mockResolvedValue(response(404))),
    );

    await job.start();

    expect(job.status).toBe(404);
    expect(job.isFailure).toBe(true);
    expect(job.isLoading).toBe(false);
    expect(onUpdate).toHaveBeenCalledTimes(3);
  });
});

describe("ResolverJob.abort", () => {
  it("aborts the request", () => {
    const { job } = createJob();

    job.abort();

    expect(mocks.requestAbort).toHaveBeenCalledOnce();
  });
});
