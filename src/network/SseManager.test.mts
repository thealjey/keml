import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  sources: [] as any[],
  sseElements: new Set<Element>(),
  pushRenderPayload: vi.fn(),
  reconciliations: [] as any[],
  cleared: [] as any[],
}));

vi.mock("../util/bind.mts", () => ({
  pushRenderPayload: mocks.pushRenderPayload,
}));

vi.mock("./K_URL.mts", () => ({
  K_URL: class {
    href: string;
    isRemote = true;

    constructor(public el: Element) {
      this.href = el.getAttribute("data-url") ?? "";
    }
  },
}));

vi.mock("./K_Request.mts", () => ({
  K_Request: class {
    credentials: RequestCredentials;
    withCredentials: boolean;

    constructor(url: InstanceType<any>) {
      this.withCredentials =
        url.el.getAttribute("data-credentials") === "include";
      this.credentials = this.withCredentials ? "include" : "same-origin";
    }
  },
}));

vi.mock("./SseSource.mts", () => ({
  SseSource: class extends Set<string> {
    constructor(
      public url: any,
      public withCredentials: boolean,
      public onMessage: any,
      events: Set<string>,
    ) {
      super();
      events.forEach(event => super.add(event));
      mocks.sources.push(this);
    }

    reconcileWith(other: Set<string>) {
      mocks.reconciliations.push([this, new Set(other)]);
      super.clear();
      other.forEach(event => super.add(event));
    }

    override clear() {
      mocks.cleared.push(this);
      super.clear();
    }
  },
}));

import { sseElements } from "../data.mts";
import { SseManager } from "./SseManager.mts";

const element = (url: string, event?: string, credentials?: "include") => {
  const el = document.createElement("div");
  el.setAttribute("data-url", url);

  if (event) el.setAttribute("sse", event);
  if (credentials) el.setAttribute("data-credentials", credentials);

  return el;
};

describe("SseManager", () => {
  beforeEach(() => {
    sseElements.clear();
    mocks.sources.length = 0;
    mocks.reconciliations.length = 0;
    mocks.cleared.length = 0;
    mocks.pushRenderPayload.mockClear();
  });

  it("returns the default event name when sse is absent", () => {
    const manager = new SseManager();

    expect(manager.getEvent(element("/events"))).toBe("message");
  });

  it("returns the configured event name", () => {
    const manager = new SseManager();

    expect(manager.getEvent(element("/events", "update"))).toBe("update");
  });

  it("only renders messages matching event, URL, and credentials", () => {
    const manager = new SseManager();
    const data = {} as Document;
    const source = { url: { href: "/events" }, withCredentials: false } as any;

    sseElements.add(element("/events", "other"));
    sseElements.add(element("/elsewhere", "message"));
    sseElements.add(element("/events", "message", "include"));
    sseElements.add(element("/events", "message"));

    manager.onMessage(source, "message", data);

    expect(mocks.pushRenderPayload).toHaveBeenCalledTimes(1);
    expect(mocks.pushRenderPayload).toHaveBeenCalledWith({
      el: [...sseElements][3],
      isFailure: false,
      isTimeout: false,
      docs: [data],
    });
  });

  it("creates sources grouped by URL, credentials, and event", () => {
    const manager = new SseManager();

    sseElements.add(element("/one", "message"));
    sseElements.add(element("/one", "update"));
    sseElements.add(element("/one", "message", "include"));
    sseElements.add(element("/two", "update", "include"));

    manager.start();

    expect(manager.size).toBe(2);
    expect(mocks.sources).toHaveLength(4);

    const [
      oneWithoutCredentials,
      oneWithCredentials,
      twoWithoutCredentials,
      twoWithCredentials,
    ] = mocks.sources;

    expect([...oneWithoutCredentials]).toEqual(["message", "update"]);
    expect([...oneWithCredentials]).toEqual(["message"]);
    expect([...twoWithoutCredentials]).toEqual([]);
    expect([...twoWithCredentials]).toEqual(["update"]);

    expect(manager.get("/one")).toEqual([
      oneWithoutCredentials,
      oneWithCredentials,
    ]);
    expect(manager.get("/two")).toEqual([
      twoWithoutCredentials,
      twoWithCredentials,
    ]);
  });

  it("reconciles existing sources when subscriptions change", () => {
    const manager = new SseManager();
    const left = { reconcileWith: vi.fn(), clear: vi.fn() } as any;
    const right = { reconcileWith: vi.fn(), clear: vi.fn() } as any;

    manager.set("/events", [left, right]);
    sseElements.add(element("/events", "update", "include"));

    manager.start();

    expect(left.reconcileWith).toHaveBeenCalledWith(new Set());
    expect(right.reconcileWith).toHaveBeenCalledWith(new Set(["update"]));
    expect(manager.size).toBe(1);
    expect(mocks.sources).toHaveLength(0);
  });

  it("clears and removes sources for URLs with no remaining subscribers", () => {
    const manager = new SseManager();
    const left = { clear: vi.fn() } as any;
    const right = { clear: vi.fn() } as any;

    manager.set("/events", [left, right]);

    manager.start();

    expect(left.clear).toHaveBeenCalledOnce();
    expect(right.clear).toHaveBeenCalledOnce();
    expect(manager.has("/events")).toBe(false);
  });

  it("clears all sources and entries when stopped", () => {
    const manager = new SseManager();
    const left = { clear: vi.fn() } as any;
    const right = { clear: vi.fn() } as any;

    manager.set("/one", [left, right]);
    manager.set("/two", [left, right]);

    manager.stop();

    expect(left.clear).toHaveBeenCalledTimes(2);
    expect(right.clear).toHaveBeenCalledTimes(2);
    expect(manager.size).toBe(0);
  });

  it("returns the same singleton instance", () => {
    expect(SseManager.instance).toBe(SseManager.instance);
    SseManager.instance.stop();
  });
});
