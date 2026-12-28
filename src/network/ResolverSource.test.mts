import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  log: vi.fn(),
  readDelimited: vi.fn(),
  splitMatch: vi.fn(),
  requests: [] as any[],
  requestAbort: vi.fn(),
  resolver: vi.fn(),
}));

vi.mock("../util/log.mts", () => ({ log: mocks.log }));

vi.mock("../util/readDelimited.mts", () => ({
  readDelimited: mocks.readDelimited,
}));

vi.mock("../util/splitMatch.mts", () => ({ splitMatch: mocks.splitMatch }));

vi.mock("./K_Request.mts", () => ({
  K_Request: class {
    abort = mocks.requestAbort;

    constructor(public input: any) {
      mocks.requests.push(this);
    }
  },
}));

import { ResolverSource } from "./ResolverSource.mts";

const createInput = () => ({
  el: document.createElement("div"),
  resolver: mocks.resolver,
});

const createSource = () => {
  const input = createInput();

  // Suppress the constructor's automatic start so each test controls it.
  const start = vi.spyOn(ResolverSource.prototype, "start").mockResolvedValue();

  const source = new ResolverSource(input as any);
  start.mockRestore();

  return { input, source };
};

const stream = (...batches: string[][]) => {
  mocks.readDelimited.mockImplementation(async function* () {
    yield* batches;
  });
};

beforeEach(() => {
  mocks.log.mockReset();
  mocks.readDelimited.mockReset();
  mocks.splitMatch.mockReset();
  mocks.requests.length = 0;
  mocks.requestAbort.mockReset();
  mocks.resolver.mockReset().mockResolvedValue(new Response());

  mocks.splitMatch.mockImplementation(([separator], message: string) => [
    message.slice(0, message.indexOf(separator)),
    message.slice(message.indexOf(separator) + separator.length),
  ]);

  stream();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("ResolverSource", () => {
  describe("constructor", () => {
    it("starts the resolver request immediately", () => {
      const input = createInput();
      const start = vi
        .spyOn(ResolverSource.prototype, "start")
        .mockResolvedValue();

      const source = new ResolverSource(input as any);

      expect(start).toHaveBeenCalledOnce();
      expect(start).toHaveBeenCalledWith();
      expect(source.input).toBe(input);

      start.mockRestore();
    });

    it("accepts an optional EventSourceInit without changing construction", () => {
      const { input } = createSource();
      const source = new ResolverSource(input as any, {
        withCredentials: true,
      });

      expect(source.input).toBe(input);
    });
  });

  describe("close", () => {
    it("aborts the request when one exists", () => {
      const { source } = createSource();
      const abort = vi.fn();
      source.req = { abort } as any;

      source.close();

      expect(abort).toHaveBeenCalledOnce();
    });

    it("does nothing when no request exists", () => {
      const { source } = createSource();

      expect(() => source.close()).not.toThrow();
      expect(mocks.requestAbort).not.toHaveBeenCalled();
    });
  });

  describe("flush", () => {
    it("dispatches accumulated data using the current event name", () => {
      const { source } = createSource();
      const listener = vi.fn();
      source.addEventListener("custom" as any, listener);
      source.event = "custom";
      source.responseText = "hello\nworld\n";

      source.flush();

      expect(listener).toHaveBeenCalledOnce();
      expect(listener.mock.calls[0]![0]).toBeInstanceOf(MessageEvent);
      expect(listener.mock.calls[0]![0].type).toBe("custom");
      expect(listener.mock.calls[0]![0].data).toBe("hello\nworld\n");
      expect(source.responseText).toBe("");
    });

    it("does not dispatch an event when the buffer is empty", () => {
      const { source } = createSource();
      const listener = vi.fn();
      source.addEventListener("message", listener);

      source.flush();

      expect(listener).not.toHaveBeenCalled();
      expect(source.responseText).toBe("");
    });
  });

  describe("processMessage", () => {
    it("sets the event name from an event field", () => {
      const { source } = createSource();

      source.processMessage("event: custom");

      expect(mocks.splitMatch).toHaveBeenCalledOnce();
      expect(Array.from(mocks.splitMatch.mock.calls[0]![0])).toEqual([": "]);
      expect(mocks.splitMatch.mock.calls[0]![1]).toBe("event: custom");
      expect(source.event).toBe("custom");
    });

    it("appends data fields with a trailing newline", () => {
      const { source } = createSource();

      source.processMessage("data: first");
      source.processMessage("data: second");

      expect(source.responseText).toBe("first\nsecond\n");
    });

    it("flushes accumulated data and resets the event name for a line without a separator", () => {
      const { source } = createSource();
      const listener = vi.fn();
      source.addEventListener("custom" as any, listener);
      source.event = "custom";
      source.responseText = "payload\n";

      source.processMessage("invalid line");

      expect(listener).toHaveBeenCalledOnce();
      expect(listener.mock.calls[0]![0].data).toBe("payload\n");
      expect(source.responseText).toBe("");
      expect(source.event).toBe("message");
      expect(mocks.splitMatch).not.toHaveBeenCalled();
    });

    it("ignores fields other than event and data", () => {
      const { source } = createSource();

      source.processMessage("id: 123");

      expect(source.event).toBe("message");
      expect(source.responseText).toBe("");
      expect(mocks.splitMatch).toHaveBeenCalledOnce();
    });

    it("preserves an empty event value", () => {
      const { source } = createSource();

      source.processMessage("event:");

      expect(source.event).toBe("");
    });

    it("flushes and resets the event when the line has no colon", () => {
      const { source } = createSource();
      const listener = vi.fn();

      source.event = "custom";
      source.responseText = "payload\n";
      source.addEventListener("custom" as any, listener);

      source.processMessage("");

      expect(listener).toHaveBeenCalledOnce();
      expect(listener.mock.calls[0]![0].data).toBe("payload\n");
      expect(source.event).toBe("message");
      expect(source.responseText).toBe("");
    });
  });

  describe("start", () => {
    it("creates a request and passes it to the resolver", async () => {
      const response = new Response();
      mocks.resolver.mockResolvedValue(response);

      const { input, source } = createSource();
      await source.start();

      expect(mocks.requests).toHaveLength(1);
      expect(mocks.requests[0].input).toBe(input);
      expect(source.req).toBe(mocks.requests[0]);
      expect(mocks.resolver).toHaveBeenCalledWith(mocks.requests[0]);
    });

    it("reads the response using the newline delimiter", async () => {
      const response = new Response();
      mocks.resolver.mockResolvedValue(response);

      const { source } = createSource();
      await source.start();

      expect(mocks.readDelimited).toHaveBeenCalledWith(response, /\r\n|\r|\n/);
    });

    it("processes each message in each batch", async () => {
      stream(["event: update", "data: first"], ["data: second", ""]);

      const { source } = createSource();
      const listener = vi.fn();
      source.addEventListener("update" as any, listener);

      await source.start();

      expect(listener).toHaveBeenCalledOnce();
      expect(listener.mock.calls[0]![0].data).toBe("first\nsecond\n");
      expect(source.responseText).toBe("");
      expect(source.event).toBe("message");
    });

    it("flushes remaining data when the stream ends", async () => {
      stream(["data: final"]);

      const { source } = createSource();
      const listener = vi.fn();
      source.addEventListener("message", listener);

      await source.start();

      expect(listener).toHaveBeenCalledOnce();
      expect(listener.mock.calls[0]![0].data).toBe("final\n");
      expect(source.responseText).toBe("");
    });

    it("logs resolver errors", async () => {
      const error = new Error("request failed");
      mocks.resolver.mockRejectedValue(error);

      const { input, source } = createSource();
      await source.start();

      expect(mocks.log).toHaveBeenCalledOnce();
      expect(mocks.log).toHaveBeenCalledWith(input.el, "local SSE", error);
      expect(mocks.readDelimited).not.toHaveBeenCalled();
    });

    it("logs stream-reading errors", async () => {
      const error = new Error("stream failed");
      mocks.readDelimited.mockImplementation(async function* () {
        throw error;
      });

      const { input, source } = createSource();
      await source.start();

      expect(mocks.log).toHaveBeenCalledOnce();
      expect(mocks.log).toHaveBeenCalledWith(input.el, "local SSE", error);
    });
  });
});
