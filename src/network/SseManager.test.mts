import { beforeEach, describe, expect, it, vi } from "vitest";
import { SseManager } from "./SseManager.mts";

const mocks = vi.hoisted(() => ({
  sseElements: [] as Element[],
  pushRenderPayload: vi.fn(),
  requestCredentials: new WeakMap<Element, string>(),
}));

vi.mock("../data.mts", () => ({ sseElements: mocks.sseElements }));

vi.mock("../util/attribute.mts", () => ({
  attribute: (el: Element, name: string) => {
    const value = el.getAttribute(name);
    return value === null ? undefined : { value };
  },
}));

vi.mock("../util/bind.mts", () => ({
  pushRenderPayload: mocks.pushRenderPayload,
}));

vi.mock("./K_URL.mts", () => ({
  K_URL: class {
    href: string;

    constructor(public el: Element) {
      this.href = el.getAttribute("href") ?? "";
    }
  },
}));

vi.mock("./K_Request.mts", () => ({
  K_Request: class {
    credentials: string;
    withCredentials: boolean;

    constructor(url: { el: Element }) {
      this.credentials = mocks.requestCredentials.get(url.el) ?? "same-origin";
      this.withCredentials = this.credentials === "include";
    }
  },
}));

vi.mock("./SseSource.mts", () => ({
  SseSource: class extends Set<string> {
    constructor(
      public url: { href: string },
      public withCredentials: boolean,
      public onMessage: unknown,
      events: Set<string>,
    ) {
      super(events);
    }

    reconcileWith(events: Set<string>) {
      this.clear();
      for (const event of events) this.add(event);
    }
  },
}));

function element(
  href = "/events",
  event?: string,
  credentials = "same-origin",
): Element {
  const el = document.createElement("div");
  el.setAttribute("href", href);

  if (event !== undefined) {
    el.setAttribute("sse", event);
  }

  mocks.requestCredentials.set(el, credentials);

  return el;
}

class ExistingSource extends Set<string> {
  reconcileWith = vi.fn();

  // @ts-ignore
  clear = vi.fn(() => {
    super.clear();
  });
}

function existingSource(events: string[] = []) {
  return new ExistingSource(events);
}

function messageSource(href = "/events", withCredentials = false) {
  return { url: { href }, withCredentials } as never;
}

describe("SseManager", () => {
  beforeEach(() => {
    mocks.sseElements.length = 0;
    mocks.pushRenderPayload.mockReset();
    mocks.requestCredentials = new WeakMap();
  });

  describe("getEvent", () => {
    it("returns the configured event", () => {
      const manager = new SseManager();

      expect(manager.getEvent(element("/events", "updates"))).toBe("updates");
    });

    it("defaults to message when the event is absent", () => {
      const manager = new SseManager();

      expect(manager.getEvent(element())).toBe("message");
    });

    it("defaults to message when the event is empty", () => {
      const manager = new SseManager();

      expect(manager.getEvent(element("/events", ""))).toBe("message");
    });
  });

  describe("onMessage", () => {
    it("delivers a matching message", () => {
      const manager = new SseManager();
      const el = element("/events", "updates");

      mocks.sseElements.push(el);

      manager.onMessage(messageSource(), "updates", "payload");

      expect(mocks.pushRenderPayload).toHaveBeenCalledTimes(1);
      expect(mocks.pushRenderPayload).toHaveBeenCalledWith({
        el,
        isFailure: false,
        isTimeout: false,
        results: ["payload"],
      });
    });

    it("does not deliver a message for a different event", () => {
      const manager = new SseManager();

      mocks.sseElements.push(element("/events", "updates"));

      manager.onMessage(messageSource(), "alerts", "payload");

      expect(mocks.pushRenderPayload).not.toHaveBeenCalled();
    });

    it("does not deliver a message for a different URL", () => {
      const manager = new SseManager();

      mocks.sseElements.push(element("/other", "updates"));

      manager.onMessage(messageSource("/events"), "updates", "payload");

      expect(mocks.pushRenderPayload).not.toHaveBeenCalled();
    });

    it("does not deliver a message when credentials modes differ", () => {
      const manager = new SseManager();

      mocks.sseElements.push(element("/events", "updates", "include"));

      manager.onMessage(messageSource("/events", false), "updates", "payload");

      expect(mocks.pushRenderPayload).not.toHaveBeenCalled();
    });

    it("delivers a message when both sides use credentials", () => {
      const manager = new SseManager();
      const el = element("/events", "updates", "include");

      mocks.sseElements.push(el);

      manager.onMessage(messageSource("/events", true), "updates", "payload");

      expect(mocks.pushRenderPayload).toHaveBeenCalledTimes(1);
      expect(mocks.pushRenderPayload).toHaveBeenCalledWith({
        el,
        isFailure: false,
        isTimeout: false,
        results: ["payload"],
      });
    });

    it("uses message as the default event", () => {
      const manager = new SseManager();
      const el = element();

      mocks.sseElements.push(el);

      manager.onMessage(messageSource(), "message", "payload");

      expect(mocks.pushRenderPayload).toHaveBeenCalledTimes(1);
      expect(mocks.pushRenderPayload).toHaveBeenCalledWith({
        el,
        isFailure: false,
        isTimeout: false,
        results: ["payload"],
      });
    });

    it("delivers only to matching elements", () => {
      const manager = new SseManager();
      const matching = element("/events", "updates");

      mocks.sseElements.push(
        matching,
        element("/events", "alerts"),
        element("/other", "updates"),
      );

      manager.onMessage(messageSource(), "updates", "payload");

      expect(mocks.pushRenderPayload).toHaveBeenCalledTimes(1);
      expect(mocks.pushRenderPayload).toHaveBeenCalledWith({
        el: matching,
        isFailure: false,
        isTimeout: false,
        results: ["payload"],
      });
    });
  });

  describe("start", () => {
    it("creates connections for a new subscription", () => {
      const manager = new SseManager();

      mocks.sseElements.push(element("/events", "updates"));

      manager.start();

      expect(manager.has("/events")).toBe(true);

      const [left, right] = manager.get("/events")!;

      expect([...left]).toEqual(["updates"]);
      expect([...right]).toEqual([]);
    });

    it("groups subscriptions by URL and credentials mode", () => {
      const manager = new SseManager();

      mocks.sseElements.push(
        element("/events", "updates"),
        element("/events", "alerts"),
        element("/events", "private", "include"),
      );

      manager.start();

      const [left, right] = manager.get("/events")!;

      expect([...left]).toEqual(["updates", "alerts"]);
      expect([...right]).toEqual(["private"]);
    });

    it("creates separate connections for different URLs", () => {
      const manager = new SseManager();

      mocks.sseElements.push(
        element("/first", "updates"),
        element("/second", "alerts"),
      );

      manager.start();

      expect(manager.has("/first")).toBe(true);
      expect(manager.has("/second")).toBe(true);
      expect([...manager.get("/first")![0]]).toEqual(["updates"]);
      expect([...manager.get("/second")![0]]).toEqual(["alerts"]);
    });

    it("uses message when the event is absent", () => {
      const manager = new SseManager();

      mocks.sseElements.push(element());

      manager.start();

      expect([...manager.get("/events")![0]]).toEqual(["message"]);
    });

    it("reconciles existing connections with current subscriptions", () => {
      const manager = new SseManager();
      const left = existingSource();
      const right = existingSource();

      manager.set("/events", [left, right] as never);

      mocks.sseElements.push(
        element("/events", "updates"),
        element("/events", "private", "include"),
      );

      manager.start();

      expect(left.reconcileWith).toHaveBeenCalledTimes(1);
      expect([...left.reconcileWith.mock.calls[0]![0]]).toEqual(["updates"]);

      expect(right.reconcileWith).toHaveBeenCalledTimes(1);
      expect([...right.reconcileWith.mock.calls[0]![0]]).toEqual(["private"]);

      expect(manager.get("/events")![0]).toBe(left);
      expect(manager.get("/events")![1]).toBe(right);
    });

    it("removes connections whose URLs are no longer subscribed", () => {
      const manager = new SseManager();
      const left = existingSource(["updates"]);
      const right = existingSource(["private"]);

      manager.set("/events", [left, right] as never);

      manager.start();

      expect(manager.has("/events")).toBe(false);
      expect(left.clear).toHaveBeenCalledTimes(1);
      expect(right.clear).toHaveBeenCalledTimes(1);
    });

    it("retains existing connections for subscribed URLs", () => {
      const manager = new SseManager();
      const left = existingSource();
      const right = existingSource();

      manager.set("/events", [left, right] as never);
      mocks.sseElements.push(element("/events", "updates"));

      manager.start();

      expect(manager.get("/events")![0]).toBe(left);
      expect(manager.get("/events")![1]).toBe(right);
      expect(left.clear).not.toHaveBeenCalled();
      expect(right.clear).not.toHaveBeenCalled();
    });

    it("does not create duplicate connections for an existing URL", () => {
      const manager = new SseManager();
      const left = existingSource();
      const right = existingSource();

      manager.set("/events", [left, right] as never);
      mocks.sseElements.push(element("/events", "updates"));

      manager.start();

      expect(manager.size).toBe(1);
      expect(manager.get("/events")![0]).toBe(left);
      expect(manager.get("/events")![1]).toBe(right);
    });
  });

  describe("stop", () => {
    it("clears every connection and empties the manager", () => {
      const manager = new SseManager();
      const left = existingSource(["updates"]);
      const right = existingSource(["private"]);
      const otherLeft = existingSource(["alerts"]);
      const otherRight = existingSource();

      manager.set("/events", [left, right] as never);
      manager.set("/other", [otherLeft, otherRight] as never);

      manager.stop();

      expect(manager.size).toBe(0);

      expect(left.clear).toHaveBeenCalledTimes(1);
      expect(right.clear).toHaveBeenCalledTimes(1);
      expect(otherLeft.clear).toHaveBeenCalledTimes(1);
      expect(otherRight.clear).toHaveBeenCalledTimes(1);
    });

    it("handles an empty manager", () => {
      const manager = new SseManager();

      expect(() => manager.stop()).not.toThrow();
      expect(manager.size).toBe(0);
    });
  });

  describe("instance", () => {
    it("creates the singleton instance on first access", () => {
      const instance = SseManager.instance;

      expect(instance).toBeInstanceOf(SseManager);
    });

    it("returns the same instance on subsequent access", () => {
      const first = SseManager.instance;
      const second = SseManager.instance;

      expect(second).toBe(first);
    });

    it("preserves state across accesses", () => {
      const instance = SseManager.instance;

      instance.set("/events", [] as never);

      expect(SseManager.instance.has("/events")).toBe(true);

      instance.clear();
    });
  });
});
