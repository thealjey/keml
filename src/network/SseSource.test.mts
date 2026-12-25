import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  instances: [] as any[],
  onMessage: vi.fn(),
}));

vi.mock("./ResolverSource.mts", () => ({
  ResolverSource: class extends EventTarget {
    readyState = 0;
    close = vi.fn(() => {
      this.readyState = 2;
    });

    constructor(
      public url: any,
      public init?: EventSourceInit,
    ) {
      super();
      mocks.instances.push(this);
    }
  },
}));

class TestEventSource extends EventTarget {
  static readonly CONNECTING = 0;
  static readonly OPEN = 1;
  static readonly CLOSED = 2;

  static instances: TestEventSource[] = [];

  readyState = TestEventSource.CONNECTING;
  close = vi.fn(() => {
    this.readyState = TestEventSource.CLOSED;
  });

  constructor(
    public url: string | URL,
    public init?: EventSourceInit,
  ) {
    super();
    TestEventSource.instances.push(this);
  }
}

vi.stubGlobal("EventSource", TestEventSource);

import { K_URL } from "./K_URL.mts";
import { SseSource } from "./SseSource.mts";

function createURL(remote = false) {
  const element = document.createElement("div");

  element.setAttribute(
    "action",
    remote ? "https://example.com/events" : "javascript:resolver",
  );

  return new K_URL(element);
}

function createSource(events = new Set(["message"])) {
  const url = createURL();
  const source = new SseSource(url, true, mocks.onMessage, events);

  return { source, url };
}

describe("SseSource", () => {
  beforeEach(() => {
    vi.stubGlobal("EventSource", TestEventSource);
    mocks.instances.length = 0;
    mocks.onMessage.mockReset();
    TestEventSource.instances.length = 0;
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("opens a connection for its initial events", () => {
    createSource();

    expect(mocks.instances).toHaveLength(1);
  });

  it("does not open a connection without events", () => {
    createSource(new Set());

    expect(mocks.instances).toHaveLength(0);
  });

  it("opens a connection when the first event is added", () => {
    const { source } = createSource(new Set());

    source.add("message");

    expect(mocks.instances).toHaveLength(1);
  });

  it("reuses the connection when another event is added", () => {
    const { source } = createSource();

    source.add("update");

    expect(mocks.instances).toHaveLength(1);
  });

  it("does not register a duplicate event", () => {
    const { source } = createSource();

    source.add("message");

    expect(source.size).toBe(1);
  });

  it("forwards messages as parsed documents", () => {
    const { source } = createSource();

    mocks.instances[0].dispatchEvent(
      new MessageEvent("message", { data: "<p>Hello</p>" }),
    );

    expect(mocks.onMessage).toHaveBeenCalledOnce();

    const [receivedSource, type, doc] = mocks.onMessage.mock.calls[0]!;

    expect(receivedSource).toBe(source);
    expect(type).toBe("message");
    expect(doc.body.textContent).toBe("Hello");
  });

  it("forwards custom event messages", () => {
    const { source } = createSource(new Set(["update"]));

    mocks.instances[0].dispatchEvent(
      new MessageEvent("update", { data: "<p>Updated</p>" }),
    );

    expect(mocks.onMessage).toHaveBeenCalledOnce();

    const [receivedSource, type, doc] = mocks.onMessage.mock.calls[0]!;

    expect(receivedSource).toBe(source);
    expect(type).toBe("update");
    expect(doc.body.textContent).toBe("Updated");
  });

  it("passes the credentials option to the connection", () => {
    createSource();

    expect(mocks.instances[0].init).toEqual({ withCredentials: true });
  });

  it("removes the listener when an event is deleted", () => {
    const { source } = createSource();
    const instance = mocks.instances[0];

    source.delete("message");
    instance.dispatchEvent(
      new MessageEvent("message", { data: "<p>Hello</p>" }),
    );

    expect(mocks.onMessage).not.toHaveBeenCalled();
  });

  it("closes the connection when the last event is deleted", () => {
    const { source } = createSource();
    const instance = mocks.instances[0];

    source.delete("message");

    expect(instance.close).toHaveBeenCalledOnce();
  });

  it("keeps the connection open when another event remains", () => {
    const { source } = createSource();
    const instance = mocks.instances[0];

    source.add("update");
    source.delete("message");

    expect(instance.close).not.toHaveBeenCalled();
  });

  it("returns false when deleting a missing event", () => {
    const { source } = createSource();

    expect(source.delete("missing")).toBe(false);
  });

  it("closes the connection and removes all events when cleared", () => {
    const { source } = createSource();
    const instance = mocks.instances[0];

    source.clear();

    expect(instance.close).toHaveBeenCalledOnce();
    expect(source.size).toBe(0);
  });

  it("clears an empty source without opening a connection", () => {
    const { source } = createSource(new Set());

    source.clear();

    expect(source.size).toBe(0);
    expect(mocks.instances).toHaveLength(0);
  });

  it("reconciles added and removed events without reopening the connection", () => {
    const { source } = createSource(new Set(["message", "update"]));
    const instance = mocks.instances[0];

    source.reconcileWith(new Set(["message", "delete"]));

    expect([...source]).toEqual(["message", "delete"]);
    expect(instance.close).not.toHaveBeenCalled();
    expect(mocks.instances).toHaveLength(1);
  });

  it("opens a connection when reconciliation adds events to an empty source", () => {
    const { source } = createSource(new Set());

    source.reconcileWith(new Set(["message"]));

    expect(mocks.instances).toHaveLength(1);
  });

  it("closes the connection when reconciliation removes all events", () => {
    const { source } = createSource();
    const instance = mocks.instances[0];

    source.reconcileWith(new Set());

    expect(instance.close).toHaveBeenCalledOnce();
    expect(source.size).toBe(0);
  });

  it("does not change the connection when reconciliation changes nothing", () => {
    const { source } = createSource();
    const instance = mocks.instances[0];

    source.reconcileWith(new Set(["message"]));

    expect(instance.close).not.toHaveBeenCalled();
    expect(mocks.instances).toHaveLength(1);
  });

  it("reopens a closed connection after an error", () => {
    createSource();
    const instance = mocks.instances[0];

    instance.readyState = TestEventSource.CLOSED;
    instance.dispatchEvent(new Event("error"));

    expect(instance.close).toHaveBeenCalledOnce();
    expect(mocks.instances).toHaveLength(2);
  });

  it("does not reopen a connection unless it is closed", () => {
    createSource();
    const instance = mocks.instances[0];

    instance.readyState = TestEventSource.CONNECTING;
    instance.dispatchEvent(new Event("error"));

    expect(mocks.instances).toHaveLength(1);
    expect(instance.close).not.toHaveBeenCalled();
  });

  it("uses native EventSource for remote URLs", () => {
    const url = createURL(true);
    url.isRemote = true;

    const source = new SseSource(
      url,
      true,
      mocks.onMessage,
      new Set(["message"]),
    );

    expect(TestEventSource.instances).toHaveLength(1);
    expect(TestEventSource.instances[0]!.url).toBe(url);
    expect(TestEventSource.instances[0]!.init).toEqual({
      withCredentials: true,
    });
    expect(mocks.instances).toHaveLength(0);

    source.clear();

    expect(TestEventSource.instances[0]!.close).toHaveBeenCalledOnce();
  });
});
