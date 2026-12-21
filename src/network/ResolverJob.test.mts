import { afterEach, describe, expect, it, vi } from "vitest";

import { K_URL } from "./K_URL.mts";
import { ResolverJob } from "./ResolverJob.mts";

describe("ResolverJob", () => {
  const createJob = (onUpdate = vi.fn()) => {
    const el = document.createElement("div");
    el.setAttribute("action", "https://example.com/endpoint");

    const url = new K_URL(el);
    const job = new ResolverJob(url, onUpdate);

    return { el, url, job, onUpdate };
  };

  const createResponse = (body: string, status = 200) =>
    new Response(body, { status });

  const createStreamResponse = (chunks: string[], status = 200) => {
    const encoder = new TextEncoder();

    return new Response(
      new ReadableStream({
        start(controller) {
          for (const chunk of chunks) {
            controller.enqueue(encoder.encode(chunk));
          }
          controller.close();
        },
      }),
      { status },
    );
  };

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("initializes the job", () => {
    const { el, url, job } = createJob();

    expect(job.url).toBe(url);
    expect(job.el).toBe(el);
    expect(job.req.el).toBe(el);
    expect(job.isLoading).toBe(false);
    expect(job.isTimeout).toBe(false);
    expect(job.docs).toEqual([]);
    expect(job.error).toBeUndefined();
    expect(job.status).toBeUndefined();
  });

  it("consumes accumulated documents and clears the queue", () => {
    const { job } = createJob();
    const docs = [document.implementation.createHTMLDocument("one")];

    job.docs.push(...docs);

    expect(job.consume()).toEqual(docs);
    expect(job.docs).toEqual([]);
    expect(job.consume()).toEqual([]);
  });

  it.each([
    [undefined, false],
    [200, false],
    [399, false],
    [400, true],
    [500, true],
  ])("reports failure for status %s as %s", (status, expected) => {
    const { job } = createJob();

    job.status = status;

    expect(job.isFailure).toBe(expected);
  });

  it("reports failure when an error exists", () => {
    const { job } = createJob();

    job.error = new Error("failure");

    expect(job.isFailure).toBe(true);
  });

  it("reports failure when timed out", () => {
    const { job } = createJob();

    job.isTimeout = true;

    expect(job.isFailure).toBe(true);
  });

  it("resets state and notifies when starting", async () => {
    const { job, url, onUpdate } = createJob();
    vi.spyOn(url, "resolver").mockResolvedValue(createResponse(""));

    job.error = new Error("previous error");
    job.status = 500;
    job.isTimeout = true;

    await job.start();

    expect(job.error).toBeUndefined();
    expect(job.status).toBe(200);
    expect(job.isTimeout).toBe(false);
    expect(job.isLoading).toBe(false);
    expect(onUpdate).toHaveBeenCalled();
  });

  it("parses documents from a successful response", async () => {
    const { job, url, onUpdate } = createJob();
    vi.spyOn(url, "resolver").mockResolvedValue(
      createResponse("<p>first</p><!-- KEML --><p>second</p>"),
    );

    await job.start();

    expect(job.status).toBe(200);
    expect(job.docs).toHaveLength(2);
    expect(job.docs[0]!.body.textContent).toBe("first");
    expect(job.docs[1]!.body.textContent).toBe("second");
    expect(job.isLoading).toBe(false);
    expect(onUpdate).toHaveBeenCalledTimes(5);
  });

  it("handles delimiters split across stream chunks", async () => {
    const { job, url } = createJob();
    vi.spyOn(url, "resolver").mockResolvedValue(
      createStreamResponse(["<p>first</p><!-- K", "EML --><p>second</p>"]),
    );

    await job.start();

    expect(job.docs).toHaveLength(2);
    expect(job.docs[0]!.body.textContent).toBe("first");
    expect(job.docs[1]!.body.textContent).toBe("second");
  });

  it("does not parse a response without a body", async () => {
    const { job, url } = createJob();
    vi.spyOn(url, "resolver").mockResolvedValue(
      new Response(null, { status: 204 }),
    );

    await job.start();

    expect(job.status).toBe(204);
    expect(job.docs).toEqual([]);
  });

  it("marks the job as timed out and aborts the request", async () => {
    const { job, url } = createJob();
    const abort = vi.spyOn(url, "abort");

    vi.spyOn(url, "resolver").mockRejectedValue(
      new DOMException("Timeout", "TimeoutError"),
    );

    await job.start();

    expect(job.isTimeout).toBe(true);
    expect(job.isFailure).toBe(true);
    expect(job.req.signal.aborted).toBe(true);
    expect(abort).toHaveBeenCalledOnce();
    expect(job.isLoading).toBe(false);
  });

  it("ignores abort errors", async () => {
    const { job, url } = createJob();
    const log = vi.spyOn(console, "log").mockImplementation(() => {});

    vi.spyOn(url, "resolver").mockRejectedValue(
      new DOMException("Aborted", "AbortError"),
    );

    await job.start();

    expect(job.error).toBeUndefined();
    expect(job.isTimeout).toBe(false);
    expect(job.isFailure).toBe(false);
    expect(log).not.toHaveBeenCalled();
  });

  it("records unexpected errors without logging when logging is disabled", async () => {
    const { job, url } = createJob();
    const error = new Error("resolver failed");
    const log = vi.spyOn(console, "log").mockImplementation(() => {});

    vi.spyOn(url, "resolver").mockRejectedValue(error);

    await job.start();

    expect(job.error).toBe(error);
    expect(job.isFailure).toBe(true);
    expect(log).not.toHaveBeenCalled();
  });

  it("logs unexpected errors when logging is enabled", async () => {
    const { el, job, url } = createJob();
    const error = new Error("resolver failed");
    const log = vi.spyOn(console, "log").mockImplementation(() => {});

    el.setAttribute("log", "");
    vi.spyOn(url, "resolver").mockRejectedValue(error);

    await job.start();

    expect(job.error).toBe(error);
    expect(log).toHaveBeenCalledWith(el, "resolver error", error);
  });

  it("aborts the request and its URL", () => {
    const { job, url } = createJob();
    const abort = vi.spyOn(url, "abort");

    job.abort();

    expect(job.req.signal.aborted).toBe(true);
    expect(abort).toHaveBeenCalledOnce();
  });
});
