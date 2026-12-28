import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { mocks } = vi.hoisted(() => ({
  mocks: { parseHTML: vi.fn(), resolverSource: vi.fn(), remoteSource: vi.fn() },
}));

vi.mock("../util/parseHTML.mts", () => ({ parseHTML: mocks.parseHTML }));

vi.mock("./ResolverSource.mts", () => ({
  ResolverSource: class {
    constructor(...args: unknown[]) {
      return mocks.resolverSource(...args);
    }
  },
}));

vi.mock("./K_URL.mts", () => ({ K_URL: class {} }));

import { SseSource } from "./SseSource.mts";

const createConnection = () => {
  const listeners = new Map<string, Set<EventListener>>();

  return {
    listeners,
    readyState: 1,
    addEventListener: vi.fn((event: string, listener: EventListener) => {
      let registered = listeners.get(event);

      if (!registered) {
        registered = new Set();
        listeners.set(event, registered);
      }

      registered.add(listener);
    }),
    removeEventListener: vi.fn((event: string, listener: EventListener) => {
      listeners.get(event)?.delete(listener);
    }),
    close: vi.fn(),
    dispatch(event: Event) {
      for (const listener of [...(listeners.get(event.type) ?? [])]) {
        listener.call(this, event);
      }
    },
  };
};

const createUrl = (isRemote: boolean) => ({ isRemote, href: "/events" }) as any;

describe("SseSource", () => {
  let connections: ReturnType<typeof createConnection>[];

  beforeEach(() => {
    connections = [];

    mocks.parseHTML.mockReset();
    mocks.resolverSource.mockReset();
    mocks.remoteSource.mockReset();

    mocks.parseHTML.mockImplementation((data: string) =>
      document.implementation.createHTMLDocument(data),
    );

    mocks.remoteSource.mockImplementation(() => {
      const connection = createConnection();
      connections.push(connection);
      return connection;
    });

    mocks.resolverSource.mockImplementation(() => {
      const connection = createConnection();
      connections.push(connection);
      return connection;
    });

    class MockEventSource {
      static CONNECTING = 0;
      static OPEN = 1;
      static CLOSED = 2;

      static readonly instances: unknown[] = [];

      constructor(...args: unknown[]) {
        MockEventSource.instances.push(args);
        return mocks.remoteSource(...args);
      }
    }

    MockEventSource.instances.length = 0;
    vi.stubGlobal("EventSource", MockEventSource);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("constructor", () => {
    it("does not open a connection when there are no subscriptions", () => {
      const source = new SseSource(createUrl(true), false, vi.fn(), new Set());

      expect(source.size).toBe(0);
      expect(mocks.remoteSource).not.toHaveBeenCalled();
      expect(mocks.resolverSource).not.toHaveBeenCalled();
    });

    it("opens one remote connection for the initial subscriptions", () => {
      const url = createUrl(true);
      const onMessage = vi.fn();

      const source = new SseSource(
        url,
        true,
        onMessage,
        new Set(["message", "update"]),
      );

      expect([...source]).toEqual(["message", "update"]);
      expect(mocks.remoteSource).toHaveBeenCalledOnce();
      expect(mocks.remoteSource).toHaveBeenCalledWith(url, {
        withCredentials: true,
      });
      expect(mocks.resolverSource).not.toHaveBeenCalled();

      const connection = connections[0]!;
      expect(connection.listeners.get("message")?.size).toBe(1);
      expect(connection.listeners.get("update")?.size).toBe(1);
      expect(connection.listeners.get("error")?.size).toBe(1);
    });

    it("opens a resolver-backed connection for a local URL", () => {
      const url = createUrl(false);

      const source = new SseSource(url, false, vi.fn(), new Set(["message"]));

      expect(source.size).toBe(1);
      expect(mocks.resolverSource).toHaveBeenCalledOnce();
      expect(mocks.resolverSource).toHaveBeenCalledWith(url, {
        withCredentials: false,
      });
      expect(mocks.remoteSource).not.toHaveBeenCalled();
    });
  });

  describe("add", () => {
    it("opens the connection when the first event is added", () => {
      const url = createUrl(true);
      const source = new SseSource(url, false, vi.fn(), new Set());

      expect(source.add("message")).toBe(source);

      expect(mocks.remoteSource).toHaveBeenCalledOnce();
      expect(mocks.remoteSource).toHaveBeenCalledWith(url, {
        withCredentials: false,
      });

      expect(connections[0]!.listeners.get("message")?.size).toBe(1);
      expect(connections[0]!.listeners.get("error")?.size).toBe(1);
    });

    it("registers a listener when adding an event to an open connection", () => {
      const source = new SseSource(
        createUrl(true),
        false,
        vi.fn(),
        new Set(["message"]),
      );

      source.add("update");

      expect(mocks.remoteSource).toHaveBeenCalledOnce();
      expect(connections[0]!.listeners.get("update")?.size).toBe(1);
    });

    it("does not register a duplicate subscription or listener", () => {
      const source = new SseSource(
        createUrl(true),
        false,
        vi.fn(),
        new Set(["message"]),
      );

      source.add("message");

      expect(source.size).toBe(1);
      expect(mocks.remoteSource).toHaveBeenCalledOnce();
      expect(
        connections[0]!.addEventListener.mock.calls.filter(
          ([event]) => event === "message",
        ),
      ).toHaveLength(1);
    });
  });

  describe("delete", () => {
    it("removes the event listener when a subscription is deleted", () => {
      const source = new SseSource(
        createUrl(true),
        false,
        vi.fn(),
        new Set(["message", "update"]),
      );
      const connection = connections[0]!;

      expect(source.delete("message")).toBe(true);

      expect(source.has("message")).toBe(false);
      expect(connection.listeners.get("message")?.size).toBe(0);
      expect(connection.close).not.toHaveBeenCalled();
    });

    it("closes the connection when the last subscription is deleted", () => {
      const source = new SseSource(
        createUrl(true),
        false,
        vi.fn(),
        new Set(["message"]),
      );
      const connection = connections[0]!;

      expect(source.delete("message")).toBe(true);

      expect(source.size).toBe(0);
      expect(connection.listeners.get("message")?.size).toBe(0);
      expect(connection.listeners.get("error")?.size).toBe(0);
      expect(connection.close).toHaveBeenCalledOnce();
    });

    it("does nothing when the event is not subscribed", () => {
      const source = new SseSource(
        createUrl(true),
        false,
        vi.fn(),
        new Set(["message"]),
      );
      const connection = connections[0]!;

      expect(source.delete("update")).toBe(false);

      expect(connection.removeEventListener).not.toHaveBeenCalled();
      expect(connection.close).not.toHaveBeenCalled();
      expect(source.size).toBe(1);
    });
  });

  describe("clear", () => {
    it("removes all subscriptions and closes the connection", () => {
      const source = new SseSource(
        createUrl(true),
        false,
        vi.fn(),
        new Set(["message", "update"]),
      );
      const connection = connections[0]!;

      source.clear();

      expect(source.size).toBe(0);
      expect(connection.listeners.get("message")?.size).toBe(0);
      expect(connection.listeners.get("update")?.size).toBe(0);
      expect(connection.listeners.get("error")?.size).toBe(0);
      expect(connection.close).toHaveBeenCalledOnce();
    });

    it("does not open or close a connection when clearing an empty source", () => {
      const source = new SseSource(createUrl(true), false, vi.fn(), new Set());

      source.clear();

      expect(source.size).toBe(0);
      expect(mocks.remoteSource).not.toHaveBeenCalled();
      expect(mocks.resolverSource).not.toHaveBeenCalled();
    });
  });

  describe("message handling", () => {
    it("parses message data and invokes the callback", () => {
      const onMessage = vi.fn();
      const source = new SseSource(
        createUrl(true),
        false,
        onMessage,
        new Set(["update"]),
      );
      const data = "<p>updated</p>";
      const parsed = document.implementation.createHTMLDocument("parsed");

      mocks.parseHTML.mockReturnValue(parsed);

      connections[0]!.dispatch(new MessageEvent("update", { data }));

      expect(mocks.parseHTML).toHaveBeenCalledOnce();
      expect(mocks.parseHTML).toHaveBeenCalledWith(data);
      expect(onMessage).toHaveBeenCalledOnce();
      expect(onMessage).toHaveBeenCalledWith(source, "update", parsed);
    });

    it("does not handle events without a registered listener", () => {
      const onMessage = vi.fn();

      new SseSource(createUrl(true), false, onMessage, new Set(["update"]));

      connections[0]!.dispatch(
        new MessageEvent("message", { data: "ignored" }),
      );

      expect(mocks.parseHTML).not.toHaveBeenCalled();
      expect(onMessage).not.toHaveBeenCalled();
    });
  });

  describe("error handling", () => {
    it("reopens a closed connection and restores all event listeners", () => {
      const url = createUrl(true);

      new SseSource(url, true, vi.fn(), new Set(["message", "update"]));

      const previous = connections[0]!;
      previous.readyState = EventSource.CLOSED;

      previous.dispatch(new Event("error"));

      expect(previous.close).toHaveBeenCalledOnce();
      expect(mocks.remoteSource).toHaveBeenCalledTimes(2);
      expect(mocks.remoteSource).toHaveBeenLastCalledWith(url, {
        withCredentials: true,
      });

      const current = connections[1]!;
      expect(current.listeners.get("message")?.size).toBe(1);
      expect(current.listeners.get("update")?.size).toBe(1);
      expect(current.listeners.get("error")?.size).toBe(1);
    });

    it("does not reopen a connection that is not closed", () => {
      new SseSource(createUrl(true), false, vi.fn(), new Set(["message"]));

      const connection = connections[0]!;
      connection.readyState = EventSource.CONNECTING;

      connection.dispatch(new Event("error"));

      expect(connection.close).not.toHaveBeenCalled();
      expect(mocks.remoteSource).toHaveBeenCalledOnce();
    });
  });

  describe("reconcileWith", () => {
    it("opens a connection when subscriptions change from empty to nonempty", () => {
      const url = createUrl(true);
      const source = new SseSource(url, false, vi.fn(), new Set());

      source.reconcileWith(new Set(["message", "update"]));

      expect([...source]).toEqual(["message", "update"]);
      expect(mocks.remoteSource).toHaveBeenCalledOnce();
      expect(mocks.remoteSource).toHaveBeenCalledWith(url, {
        withCredentials: false,
      });

      expect(connections[0]!.listeners.get("message")?.size).toBe(1);
      expect(connections[0]!.listeners.get("update")?.size).toBe(1);
    });

    it("closes the connection when subscriptions change to empty", () => {
      const source = new SseSource(
        createUrl(true),
        false,
        vi.fn(),
        new Set(["message", "update"]),
      );
      const connection = connections[0]!;

      source.reconcileWith(new Set());

      expect(source.size).toBe(0);
      expect(connection.close).toHaveBeenCalledOnce();
      expect(connection.listeners.get("message")?.size).toBe(0);
      expect(connection.listeners.get("update")?.size).toBe(0);
      expect(connection.listeners.get("error")?.size).toBe(0);
    });

    it("updates listeners without reopening an existing connection", () => {
      const source = new SseSource(
        createUrl(true),
        false,
        vi.fn(),
        new Set(["message", "update"]),
      );
      const connection = connections[0]!;

      source.reconcileWith(new Set(["update", "custom"]));

      expect([...source]).toEqual(["update", "custom"]);
      expect(connection.close).not.toHaveBeenCalled();
      expect(mocks.remoteSource).toHaveBeenCalledOnce();
      expect(connection.listeners.get("message")?.size).toBe(0);
      expect(connection.listeners.get("update")?.size).toBe(1);
      expect(connection.listeners.get("custom")?.size).toBe(1);
    });

    it("does not restart the connection when all subscriptions are replaced", () => {
      const source = new SseSource(
        createUrl(true),
        false,
        vi.fn(),
        new Set(["message"]),
      );
      const connection = connections[0]!;

      source.reconcileWith(new Set(["update"]));

      expect(connection.close).not.toHaveBeenCalled();
      expect(mocks.remoteSource).toHaveBeenCalledOnce();
      expect(connection.listeners.get("message")?.size).toBe(0);
      expect(connection.listeners.get("update")?.size).toBe(1);
    });

    it("does not change listeners when subscriptions are identical", () => {
      const source = new SseSource(
        createUrl(true),
        false,
        vi.fn(),
        new Set(["message", "update"]),
      );
      const connection = connections[0]!;
      const addCalls = connection.addEventListener.mock.calls.length;
      const removeCalls = connection.removeEventListener.mock.calls.length;

      source.reconcileWith(new Set(["message", "update"]));

      expect(connection.addEventListener).toHaveBeenCalledTimes(addCalls);
      expect(connection.removeEventListener).toHaveBeenCalledTimes(removeCalls);
      expect(connection.close).not.toHaveBeenCalled();
      expect(mocks.remoteSource).toHaveBeenCalledOnce();
    });
  });
});
