import { describe, expect, it, vi } from "vitest";

import { K_URL } from "./K_URL.mts";
import { ResolverSource } from "./ResolverSource.mts";

describe("ResolverSource", () => {
  const createSource = () => {
    const el = document.createElement("div");
    el.setAttribute("action", "/events");

    const url = new K_URL(el);
    const resolver = vi.spyOn(url, "resolver");

    // The constructor starts the first request automatically.
    // Keep it pending so tests can explicitly await start().
    resolver.mockImplementationOnce(() => new Promise(() => {}));

    return { url, resolver, source: new ResolverSource(url) };
  };

  const response = (body: string, status = 200) =>
    new Response(body, { status });

  const streamResponse = (chunks: string[]) => {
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
    );
  };

  it("initializes its event state", () => {
    const { source } = createSource();

    expect(source.event).toBe("message");
    expect(source.responseText).toBe("");
    expect(source.req).toBeDefined();
  });

  it("aborts the request when closed", () => {
    const { source } = createSource();
    const abort = vi.spyOn(source.req!, "abort");

    source.close();

    expect(abort).toHaveBeenCalledOnce();
  });

  it("does nothing when closed before a request exists", () => {
    const { source } = createSource();

    // @ts-ignore
    source.req = undefined;

    expect(() => source.close()).not.toThrow();
  });

  it("dispatches accumulated data when flushed", () => {
    const { source } = createSource();
    const listener = vi.fn();

    source.addEventListener("message", listener);
    source.responseText = "hello\n";

    source.flush();

    expect(listener).toHaveBeenCalledOnce();
    expect(listener.mock.calls[0]![0].data).toBe("hello\n");
    expect(source.responseText).toBe("");
  });

  it("does not dispatch an empty message when flushed", () => {
    const { source } = createSource();
    const listener = vi.fn();

    source.addEventListener("message", listener);
    source.flush();

    expect(listener).not.toHaveBeenCalled();
  });

  it("appends data fields with a newline", () => {
    const { source } = createSource();

    source.processMessage("data: hello");

    expect(source.responseText).toBe("hello\n");
  });

  it("supports data fields without a space after the colon", () => {
    const { source } = createSource();

    source.processMessage("data:hello");

    expect(source.responseText).toBe("hello\n");
  });

  it("changes the event type", () => {
    const { source } = createSource();

    source.processMessage("event: updates");

    expect(source.event).toBe("updates");
  });

  it("flushes and resets the event type on a message boundary", () => {
    const { source } = createSource();
    const listener = vi.fn();

    source.addEventListener("custom" as any, listener);
    source.responseText = "hello\n";
    source.event = "custom";

    source.processMessage("");

    expect(listener).toHaveBeenCalledOnce();
    expect(listener.mock.calls[0]![0].data).toBe("hello\n");
    expect(source.responseText).toBe("");
    expect(source.event).toBe("message");
  });

  it("ignores unsupported fields", () => {
    const { source } = createSource();

    source.processMessage("id: 123");

    expect(source.responseText).toBe("");
    expect(source.event).toBe("message");
  });

  it("processes messages from a successful response", async () => {
    const { source, resolver } = createSource();
    const listener = vi.fn();

    source.addEventListener("message", listener);
    resolver.mockResolvedValueOnce(response("data: hello\n\n"));

    await source.start();

    expect(listener).toHaveBeenCalledOnce();
    expect(listener.mock.calls[0]![0].data).toBe("hello\n");
    expect(source.responseText).toBe("");
  });

  it("dispatches custom events from a response", async () => {
    const { source, resolver } = createSource();
    const listener = vi.fn();

    source.addEventListener("updates" as any, listener);
    resolver.mockResolvedValueOnce(response("event: updates\ndata: hello\n\n"));

    await source.start();

    expect(listener).toHaveBeenCalledOnce();
    expect(listener.mock.calls[0]![0].data).toBe("hello\n");
  });

  it("handles delimiters split across response chunks", async () => {
    const { source, resolver } = createSource();
    const listener = vi.fn();

    source.addEventListener("message", listener);
    resolver.mockResolvedValueOnce(
      streamResponse(["data: hello\r", "\n\r", "\n"]),
    );

    await source.start();

    expect(listener).toHaveBeenCalledOnce();
    expect(listener.mock.calls[0]![0].data).toBe("hello\n");
  });

  it("flushes remaining data at the end of the response", async () => {
    const { source, resolver } = createSource();
    const listener = vi.fn();

    source.addEventListener("message", listener);
    resolver.mockResolvedValueOnce(response("data: hello"));

    await source.start();

    expect(listener).toHaveBeenCalledOnce();
    expect(listener.mock.calls[0]![0].data).toBe("hello\n");
  });

  it("silently handles resolver errors", async () => {
    const { source, resolver } = createSource();
    const error = new Error("connection failed");

    resolver.mockRejectedValueOnce(error);

    await expect(source.start()).resolves.toBeUndefined();
    expect(source.responseText).toBe("");
  });

  it("silently handles response stream errors", async () => {
    const { source, resolver } = createSource();

    resolver.mockResolvedValueOnce(
      new Response(
        new ReadableStream({
          start(controller) {
            controller.error(new Error("stream failed"));
          },
        }),
      ),
    );

    await expect(source.start()).resolves.toBeUndefined();
  });
});
