import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { mocks } = vi.hoisted(() => ({
  mocks: {
    sseElements: new Set<Element>(),
    attribute: vi.fn(),
    pushRenderPayload: vi.fn(),
    K_URL: vi.fn(),
    K_Request: vi.fn(),
    SseSource: vi.fn(),
  },
}));

vi.mock("../data.mts", () => ({ sseElements: mocks.sseElements }));

vi.mock("../util/attribute.mts", () => ({ attribute: mocks.attribute }));

vi.mock("../util/bind.mts", () => ({
  pushRenderPayload: mocks.pushRenderPayload,
}));

vi.mock("./K_URL.mts", () => ({
  K_URL: class {
    constructor(el: Element) {
      mocks.K_URL(el);
      return { href: (el as Element & { href: string }).href, el };
    }
  },
}));

vi.mock("./K_Request.mts", () => ({
  K_Request: class {
    constructor(url: { el: Element }) {
      mocks.K_Request(url);
      const credentials = (url.el as Element & { credentials: string })
        .credentials;
      return { credentials, withCredentials: credentials === "include" };
    }
  },
}));

vi.mock("./SseSource.mts", () => ({
  SseSource: class {
    constructor(...args: unknown[]) {
      return mocks.SseSource(...args);
    }
  },
}));

import { SseManager } from "./SseManager.mts";

const createSource = () => ({ clear: vi.fn(), reconcileWith: vi.fn() });

const createElement = (
  href: string,
  credentials = "same-origin",
  event?: string,
) => {
  const el = document.createElement("div") as any;

  el.href = href;
  el.credentials = credentials;

  if (event !== undefined) el.setAttribute("sse", event);

  return el;
};

const configureSources = () => {
  const sources: ReturnType<typeof createSource>[] = [];

  mocks.SseSource.mockImplementation(() => {
    const source = createSource();
    sources.push(source);
    return source;
  });

  return sources;
};

describe("SseManager", () => {
  beforeEach(() => {
    mocks.sseElements.clear();
    mocks.attribute.mockReset();
    mocks.pushRenderPayload.mockReset();
    mocks.K_URL.mockReset();
    mocks.K_Request.mockReset();
    mocks.SseSource.mockReset();

    mocks.attribute.mockImplementation((el: Element, name: string) =>
      el.hasAttribute(name) ? el.getAttributeNode(name) : null,
    );
  });

  afterEach(() => {
    mocks.sseElements.clear();
  });

  describe("instance", () => {
    it("returns the singleton instance", () => {
      const first = SseManager.instance;
      const second = SseManager.instance;

      expect(first).toBeInstanceOf(SseManager);
      expect(second).toBe(first);
    });
  });

  describe("getEvent", () => {
    it("returns the configured event name", () => {
      const manager = new SseManager();
      const el = createElement("/events", "same-origin", "update");

      expect(manager.getEvent(el)).toBe("update");
      expect(mocks.attribute).toHaveBeenCalledWith(el, "sse");
    });

    it("defaults to message when the attribute is absent", () => {
      const manager = new SseManager();
      const el = createElement("/events");

      expect(manager.getEvent(el)).toBe("message");
    });

    it("defaults to message when the attribute is empty", () => {
      const manager = new SseManager();
      const el = createElement("/events", "same-origin", "");

      expect(manager.getEvent(el)).toBe("message");
    });
  });

  describe("onMessage", () => {
    it("dispatches the document to a matching subscription", () => {
      const manager = new SseManager();
      const el = createElement("/events", "same-origin", "update");
      const source = {
        url: { href: "/events" },
        withCredentials: false,
      } as any;
      const data = document.implementation.createHTMLDocument("message");

      mocks.sseElements.add(el);

      manager.onMessage(source, "update", data);

      expect(mocks.K_URL).toHaveBeenCalledWith(el);
      expect(mocks.K_Request).toHaveBeenCalledOnce();
      expect(mocks.pushRenderPayload).toHaveBeenCalledWith({
        el,
        isFailure: false,
        isTimeout: false,
        docs: [data],
      });
    });

    it("does not dispatch when the event name differs", () => {
      const manager = new SseManager();
      const el = createElement("/events", "same-origin", "update");
      const source = {
        url: { href: "/events" },
        withCredentials: false,
      } as any;

      mocks.sseElements.add(el);

      manager.onMessage(source, "message", document);

      expect(mocks.pushRenderPayload).not.toHaveBeenCalled();
    });

    it("does not dispatch when the URL differs", () => {
      const manager = new SseManager();
      const el = createElement("/other", "same-origin", "update");
      const source = {
        url: { href: "/events" },
        withCredentials: false,
      } as any;

      mocks.sseElements.add(el);

      manager.onMessage(source, "update", document);

      expect(mocks.pushRenderPayload).not.toHaveBeenCalled();
    });

    it("does not dispatch when the credentials mode differs", () => {
      const manager = new SseManager();
      const el = createElement("/events", "include", "update");
      const source = {
        url: { href: "/events" },
        withCredentials: false,
      } as any;

      mocks.sseElements.add(el);

      manager.onMessage(source, "update", document);

      expect(mocks.pushRenderPayload).not.toHaveBeenCalled();
    });

    it("dispatches when both source and request use included credentials", () => {
      const manager = new SseManager();
      const el = createElement("/events", "include", "update");
      const source = { url: { href: "/events" }, withCredentials: true } as any;

      mocks.sseElements.add(el);

      manager.onMessage(source, "update", document);

      expect(mocks.pushRenderPayload).toHaveBeenCalledOnce();
    });

    it("checks every subscribed element", () => {
      const manager = new SseManager();
      const first = createElement("/other", "same-origin", "update");
      const second = createElement("/events", "same-origin", "update");
      const source = {
        url: { href: "/events" },
        withCredentials: false,
      } as any;

      mocks.sseElements.add(first);
      mocks.sseElements.add(second);

      manager.onMessage(source, "update", document);

      expect(mocks.pushRenderPayload).toHaveBeenCalledOnce();
      expect(mocks.pushRenderPayload).toHaveBeenCalledWith(
        expect.objectContaining({ el: second }),
      );
    });
  });

  describe("start", () => {
    it("creates both credential variants for a new URL", () => {
      const manager = new SseManager();
      const el = createElement("/events", "same-origin", "update");
      const sources = configureSources();

      mocks.sseElements.add(el);

      manager.start();

      expect(manager.size).toBe(1);
      expect(mocks.SseSource).toHaveBeenCalledTimes(2);
      expect(mocks.SseSource).toHaveBeenNthCalledWith(
        1,
        expect.objectContaining({ href: "/events" }),
        false,
        manager.onMessage,
        new Set(["update"]),
      );
      expect(mocks.SseSource).toHaveBeenNthCalledWith(
        2,
        expect.objectContaining({ href: "/events" }),
        true,
        manager.onMessage,
        new Set(),
      );
      expect(manager.get("/events")).toEqual(sources);
    });

    it("groups subscriptions by URL and credentials mode", () => {
      const manager = new SseManager();
      const first = createElement("/events", "same-origin", "update");
      const second = createElement("/events", "same-origin", "message");
      const third = createElement("/events", "include", "custom");
      const sources = configureSources();

      mocks.sseElements.add(first);
      mocks.sseElements.add(second);
      mocks.sseElements.add(third);

      manager.start();

      expect(mocks.SseSource).toHaveBeenCalledTimes(2);
      expect(mocks.SseSource).toHaveBeenNthCalledWith(
        1,
        expect.objectContaining({ href: "/events" }),
        false,
        manager.onMessage,
        new Set(["update", "message"]),
      );
      expect(mocks.SseSource).toHaveBeenNthCalledWith(
        2,
        expect.objectContaining({ href: "/events" }),
        true,
        manager.onMessage,
        new Set(["custom"]),
      );
      expect(manager.get("/events")).toEqual(sources);
    });

    it("uses message for subscriptions without an event attribute", () => {
      const manager = new SseManager();
      const el = createElement("/events");
      configureSources();

      mocks.sseElements.add(el);

      manager.start();

      expect(mocks.SseSource).toHaveBeenNthCalledWith(
        1,
        expect.objectContaining({ href: "/events" }),
        false,
        manager.onMessage,
        new Set(["message"]),
      );
    });

    it("reconciles existing connections with updated subscriptions", () => {
      const manager = new SseManager();
      const left = createSource();
      const right = createSource();
      const el = createElement("/events", "same-origin", "update");

      manager.set("/events", [left, right] as any);
      mocks.sseElements.add(el);

      manager.start();

      expect(left.reconcileWith).toHaveBeenCalledOnce();
      expect(left.reconcileWith).toHaveBeenCalledWith(new Set(["update"]));
      expect(right.reconcileWith).toHaveBeenCalledOnce();
      expect(right.reconcileWith).toHaveBeenCalledWith(new Set());
      expect(mocks.SseSource).not.toHaveBeenCalled();
      expect(manager.get("/events")).toEqual([left, right]);
    });

    it("reconciles both credential variants independently", () => {
      const manager = new SseManager();
      const left = createSource();
      const right = createSource();
      const sameOrigin = createElement("/events", "same-origin", "update");
      const included = createElement("/events", "include", "custom");

      manager.set("/events", [left, right] as any);
      mocks.sseElements.add(sameOrigin);
      mocks.sseElements.add(included);

      manager.start();

      expect(left.reconcileWith).toHaveBeenCalledWith(new Set(["update"]));
      expect(right.reconcileWith).toHaveBeenCalledWith(new Set(["custom"]));
    });

    it("clears and removes connections with no remaining subscribers", () => {
      const manager = new SseManager();
      const left = createSource();
      const right = createSource();

      manager.set("/events", [left, right] as any);

      manager.start();

      expect(left.clear).toHaveBeenCalledOnce();
      expect(right.clear).toHaveBeenCalledOnce();
      expect(manager.has("/events")).toBe(false);
      expect(manager.size).toBe(0);
      expect(mocks.SseSource).not.toHaveBeenCalled();
    });

    it("removes outdated connections while creating connections for new URLs", () => {
      const manager = new SseManager();
      const oldLeft = createSource();
      const oldRight = createSource();
      const el = createElement("/new-events", "same-origin", "update");
      const sources = configureSources();

      manager.set("/old-events", [oldLeft, oldRight] as any);
      mocks.sseElements.add(el);

      manager.start();

      expect(oldLeft.clear).toHaveBeenCalledOnce();
      expect(oldRight.clear).toHaveBeenCalledOnce();
      expect(manager.has("/old-events")).toBe(false);
      expect(manager.get("/new-events")).toEqual(sources);
      expect(mocks.SseSource).toHaveBeenCalledTimes(2);
    });

    it("does not create duplicate connections for multiple subscriptions to one URL", () => {
      const manager = new SseManager();
      const first = createElement("/events", "same-origin", "update");
      const second = createElement("/events", "include", "custom");
      configureSources();

      mocks.sseElements.add(first);
      mocks.sseElements.add(second);

      manager.start();
      manager.start();

      expect(mocks.SseSource).toHaveBeenCalledTimes(2);
      expect(manager.size).toBe(1);
    });
  });

  describe("stop", () => {
    it("clears both connections and empties the registry", () => {
      const manager = new SseManager();
      const left = createSource();
      const right = createSource();
      const otherLeft = createSource();
      const otherRight = createSource();

      manager.set("/first", [left, right] as any);
      manager.set("/second", [otherLeft, otherRight] as any);

      manager.stop();

      for (const connection of [left, right, otherLeft, otherRight]) {
        expect(connection.clear).toHaveBeenCalledOnce();
      }
      expect(manager.size).toBe(0);
    });

    it("handles an empty registry", () => {
      const manager = new SseManager();

      expect(() => manager.stop()).not.toThrow();
      expect(manager.size).toBe(0);
    });
  });
});
