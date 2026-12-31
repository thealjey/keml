import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ resolverInstances: [] as unknown[] }));

vi.mock("./K_URL.mts", () => ({ K_URL: class K_URL {} }));

vi.mock("./ResolverSource.mts", () => ({
  ResolverSource: class ResolverSource {
    readyState = 0;
    listeners = new Map<string, Set<EventListenerOrEventListenerObject>>();

    addEventListener = vi.fn(
      (type: string, listener: EventListenerOrEventListenerObject) => {
        const listeners = this.listeners.get(type) ?? new Set();
        listeners.add(listener);
        this.listeners.set(type, listeners);
      },
    );

    removeEventListener = vi.fn(
      (type: string, listener: EventListenerOrEventListenerObject) => {
        this.listeners.get(type)?.delete(listener);
      },
    );

    close = vi.fn(() => {
      this.readyState = 2;
    });

    constructor(
      public readonly url: unknown,
      public readonly options: { withCredentials: boolean },
    ) {
      mocks.resolverInstances.push(this);
    }
  },
}));

import { SseSource } from "./SseSource.mts";

type Url = ConstructorParameters<typeof SseSource>[0];

interface Connection {
  readyState: number;
  listeners: Map<string, Set<EventListenerOrEventListenerObject>>;
  addEventListener: ReturnType<typeof vi.fn>;
  removeEventListener: ReturnType<typeof vi.fn>;
  close: ReturnType<typeof vi.fn>;
  url: unknown;
  options: { withCredentials: boolean };
}

class FakeEventSource {
  static readonly CONNECTING = 0;
  static readonly OPEN = 1;
  static readonly CLOSED = 2;
  static instances: FakeEventSource[] = [];

  readyState = FakeEventSource.OPEN;

  listeners = new Map<string, Set<EventListenerOrEventListenerObject>>();

  addEventListener = vi.fn(
    (type: string, listener: EventListenerOrEventListenerObject) => {
      const listeners = this.listeners.get(type) ?? new Set();
      listeners.add(listener);
      this.listeners.set(type, listeners);
    },
  );

  removeEventListener = vi.fn(
    (type: string, listener: EventListenerOrEventListenerObject) => {
      this.listeners.get(type)?.delete(listener);
    },
  );

  close = vi.fn(() => {
    this.readyState = FakeEventSource.CLOSED;
  });

  constructor(
    public readonly url: unknown,
    public readonly options: { withCredentials: boolean },
  ) {
    FakeEventSource.instances.push(this);
  }
}

function createUrl(isRemote: boolean): Url {
  return { href: "https://example.test/events", isRemote } as Url;
}

function createSource(
  events: Set<string> = new Set(),
  isRemote = true,
  withCredentials = false,
  onMessage = vi.fn(),
) {
  const source = new SseSource(
    createUrl(isRemote),
    withCredentials,
    onMessage,
    events,
  );

  return { source, onMessage };
}

function resolverConnections(): Connection[] {
  return mocks.resolverInstances as Connection[];
}

function emit(connection: Connection, type: string, event: Event) {
  for (const listener of connection.listeners.get(type) ?? []) {
    if (typeof listener === "function") {
      listener.call(connection, event);
    } else {
      listener.handleEvent(event);
    }
  }
}

beforeEach(() => {
  FakeEventSource.instances = [];
  mocks.resolverInstances.length = 0;
  vi.stubGlobal("EventSource", FakeEventSource);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("SseSource", () => {
  it("starts without a connection when there are no subscriptions", () => {
    const { source } = createSource();

    expect(source.size).toBe(0);
    expect(source).toBeInstanceOf(Set);
    expect(FakeEventSource.instances).toHaveLength(0);
    expect(resolverConnections()).toHaveLength(0);
  });

  it("opens a remote EventSource for initial subscriptions", () => {
    const { source } = createSource(new Set(["message", "update"]));

    expect([...source]).toEqual(["message", "update"]);
    expect(FakeEventSource.instances).toHaveLength(1);
    expect(resolverConnections()).toHaveLength(0);
  });

  it("opens a ResolverSource for a local URL", () => {
    const { source } = createSource(new Set(["message"]), false, true);
    const [connection] = resolverConnections();

    expect(source.size).toBe(1);
    expect(connection!.url).toBe(source.url);
    expect(connection!.options).toEqual({ withCredentials: true });
  });

  it("passes credentials to a remote EventSource", () => {
    createSource(new Set(["message"]), true, true);

    expect(FakeEventSource.instances[0]!.options).toEqual({
      withCredentials: true,
    });
  });

  it("opens a connection when the first event is added", () => {
    const { source } = createSource();

    expect(source.add("message")).toBe(source);
    expect(source.has("message")).toBe(true);
    expect(FakeEventSource.instances).toHaveLength(1);
  });

  it("does not reopen or register a duplicate event", () => {
    const { source } = createSource(new Set(["message"]));
    const connection = FakeEventSource.instances[0]!;

    source.add("message");

    expect(FakeEventSource.instances).toHaveLength(1);
    expect(connection.addEventListener).toHaveBeenCalledTimes(2);
  });

  it("adds a listener for each new event", () => {
    const { source } = createSource(new Set(["message"]));
    const connection = FakeEventSource.instances[0]!;

    source.add("update");

    expect(connection.addEventListener).toHaveBeenCalledWith(
      "update",
      expect.any(Function),
    );
    expect([...source]).toEqual(["message", "update"]);
  });

  it("dispatches received messages to the callback", () => {
    const { source, onMessage } = createSource(new Set(["message"]));
    const connection = FakeEventSource.instances[0]!;

    emit(
      connection,
      "message",
      new MessageEvent("message", { data: "payload" }),
    );

    expect(onMessage).toHaveBeenCalledWith(source, "message", "payload");
  });

  it("removes an event listener when an event is deleted", () => {
    const { source } = createSource(new Set(["message", "update"]));
    const connection = FakeEventSource.instances[0]!;
    const listener = connection.listeners.get("message")?.values().next().value;

    expect(source.delete("message")).toBe(true);
    expect(source.has("message")).toBe(false);
    expect(connection.removeEventListener).toHaveBeenCalledWith(
      "message",
      listener,
    );
    expect(connection.close).not.toHaveBeenCalled();
  });

  it("returns false when deleting an event that does not exist", () => {
    const { source } = createSource(new Set(["message"]));
    const connection = FakeEventSource.instances[0]!;

    expect(source.delete("missing")).toBe(false);
    expect(connection.removeEventListener).not.toHaveBeenCalled();
    expect(connection.close).not.toHaveBeenCalled();
  });

  it("closes the connection when the last event is deleted", () => {
    const { source } = createSource(new Set(["message"]));
    const connection = FakeEventSource.instances[0]!;

    expect(source.delete("message")).toBe(true);
    expect(source.size).toBe(0);
    expect(connection.close).toHaveBeenCalledOnce();
  });

  it("closes the connection and removes all subscriptions when cleared", () => {
    const { source } = createSource(new Set(["message", "update"]));
    const connection = FakeEventSource.instances[0]!;

    source.clear();

    expect(source.size).toBe(0);
    expect(connection.close).toHaveBeenCalledOnce();
  });

  it("does not close an unopened connection when cleared", () => {
    const { source } = createSource();

    source.clear();

    expect(source.size).toBe(0);
    expect(FakeEventSource.instances).toHaveLength(0);
  });

  it("reconnects when the connection enters the CLOSED state", () => {
    const { source } = createSource(new Set(["message", "update"]));
    const original = FakeEventSource.instances[0]!;

    original.readyState = FakeEventSource.CLOSED;
    emit(original, "error", new Event("error"));

    const connections = FakeEventSource.instances;

    expect(original.close).toHaveBeenCalledOnce();
    expect(connections).toHaveLength(2);
    expect(connections[1]!.addEventListener).toHaveBeenCalledWith(
      "message",
      expect.any(Function),
    );
    expect(connections[1]!.addEventListener).toHaveBeenCalledWith(
      "update",
      expect.any(Function),
    );
    expect(source.size).toBe(2);
  });

  it("does not reconnect when the connection is not CLOSED", () => {
    createSource(new Set(["message"]));
    const connection = FakeEventSource.instances[0]!;

    connection.readyState = FakeEventSource.OPEN;
    emit(connection, "error", new Event("error"));

    expect(FakeEventSource.instances).toHaveLength(1);
    expect(connection.close).not.toHaveBeenCalled();
  });

  it("reconciles subscriptions without restarting an active connection", () => {
    const { source } = createSource(new Set(["message", "obsolete"]));
    const connection = FakeEventSource.instances[0]!;

    source.reconcileWith(new Set(["message", "update"]));

    expect([...source]).toEqual(["message", "update"]);
    expect(connection.close).not.toHaveBeenCalled();
    expect(FakeEventSource.instances).toHaveLength(1);
    expect(connection.removeEventListener).toHaveBeenCalledWith(
      "obsolete",
      expect.any(Function),
    );
    expect(connection.addEventListener).toHaveBeenCalledWith(
      "update",
      expect.any(Function),
    );
  });

  it("opens a connection when reconciliation adds the first subscriptions", () => {
    const { source } = createSource();

    source.reconcileWith(new Set(["message", "update"]));

    expect([...source]).toEqual(["message", "update"]);
    expect(FakeEventSource.instances).toHaveLength(1);
  });

  it("closes the connection when reconciliation removes all subscriptions", () => {
    const { source } = createSource(new Set(["message", "update"]));
    const connection = FakeEventSource.instances[0]!;

    source.reconcileWith(new Set());

    expect(source.size).toBe(0);
    expect(connection.close).toHaveBeenCalledOnce();
  });

  it("does not change the connection when subscriptions are unchanged", () => {
    const { source } = createSource(new Set(["message", "update"]));
    const connection = FakeEventSource.instances[0]!;

    source.reconcileWith(new Set(["message", "update"]));

    expect([...source]).toEqual(["message", "update"]);
    expect(FakeEventSource.instances).toHaveLength(1);
    expect(connection.close).not.toHaveBeenCalled();
    expect(connection.addEventListener).toHaveBeenCalledTimes(3);
    expect(connection.removeEventListener).not.toHaveBeenCalled();
  });
});
