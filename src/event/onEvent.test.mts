import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  abortElements: new Set<Element>(),
  cancelElements: new Set<Element>(),
  fetchElements: new Set<Element>(),
  navigateElements: new Set<Element>(),
  resetElements: new Set<Element>(),
  scrollElements: new Set<Element>(),
  resetQueue: [] as Element[],
  scrollQueue: [] as Element[],
  abortQueue: vi.fn(),
  cancelDelay: vi.fn(),
  executeNavigate: vi.fn(),
  scheduleFetch: vi.fn(),
}));

vi.mock("../data.mts", async importOriginal => ({
  ...(await importOriginal<typeof import("../data.mts")>()),
  abortElements: mocks.abortElements,
  cancelElements: mocks.cancelElements,
  fetchElements: mocks.fetchElements,
  navigateElements: mocks.navigateElements,
  resetElements: mocks.resetElements,
  scrollElements: mocks.scrollElements,
  resetQueue: mocks.resetQueue,
  scrollQueue: mocks.scrollQueue,
}));

vi.mock("../network/abortQueue.mts", () => ({ abortQueue: mocks.abortQueue }));

vi.mock("../network/cancelDelay.mts", () => ({
  cancelDelay: mocks.cancelDelay,
}));

vi.mock("../network/executeNavigate.mts", () => ({
  executeNavigate: mocks.executeNavigate,
}));

vi.mock("../network/scheduleFetch.mts", () => ({
  scheduleFetch: mocks.scheduleFetch,
}));

import { onEvent } from "./onEvent.mts";

const element = (attributes: Record<string, string> = {}) => {
  const el = document.createElement("div");

  for (const [name, value] of Object.entries(attributes)) {
    el.setAttribute(name, value);
  }

  return el;
};

const fire = (
  target: EventTarget | null,
  type = "click",
  preventDefault = vi.fn(),
) => {
  onEvent({ target, type, preventDefault } as unknown as Event);
  return preventDefault;
};

describe("onEvent", () => {
  beforeEach(() => {
    for (const set of [
      mocks.abortElements,
      mocks.cancelElements,
      mocks.fetchElements,
      mocks.navigateElements,
      mocks.resetElements,
      mocks.scrollElements,
    ]) {
      set.clear();
    }

    mocks.resetQueue.length = 0;
    mocks.scrollQueue.length = 0;

    mocks.abortQueue.mockClear();
    mocks.cancelDelay.mockClear();
    mocks.executeNavigate.mockClear();
    mocks.scheduleFetch.mockClear();
  });

  it("does nothing when no ancestor declares the event action", () => {
    expect(fire(element())).not.toHaveBeenCalled();
  });

  it("finds the nearest ancestor declaring the event action", () => {
    const parent = element({ "on:click": "fetch" });
    const child = element();
    parent.append(child);

    const action = element({ fetch: "fetch" });
    mocks.fetchElements.add(action);

    fire(child);

    expect(mocks.scheduleFetch).toHaveBeenCalledWith(action);
  });

  it("stops when the event modifier does not match", () => {
    const el = element({
      "on:click": "fetch",
      "event:click": 'type === "submit"',
    });
    const action = element({ fetch: "fetch" });
    mocks.fetchElements.add(action);

    const preventDefault = fire(el);

    expect(preventDefault).not.toHaveBeenCalled();
    expect(mocks.scheduleFetch).not.toHaveBeenCalled();
  });

  it("prevents the default action when allow is absent", () => {
    const preventDefault = fire(element({ "on:click": "fetch" }));

    expect(preventDefault).toHaveBeenCalledOnce();
  });

  it("allows the default action when allow is present", () => {
    const preventDefault = fire(
      element({ "on:click": "fetch", "allow:click": "" }),
    );

    expect(preventDefault).not.toHaveBeenCalled();
  });

  it("dispatches every matching behavior", () => {
    const el = element({
      "on:click": "abort cancel fetch navigate reset scroll",
    });

    const abort = element({ abort: "abort" });
    const cancel = element({ cancel: "cancel" });
    const fetch = element({ fetch: "fetch" });
    const navigate = element({ navigate: "navigate" });
    const reset = element({ reset: "reset" });
    const scroll = element({ scroll: "scroll" });

    mocks.abortElements.add(abort);
    mocks.cancelElements.add(cancel);
    mocks.fetchElements.add(fetch);
    mocks.navigateElements.add(navigate);
    mocks.resetElements.add(reset);
    mocks.scrollElements.add(scroll);

    fire(el);

    expect(mocks.abortQueue).toHaveBeenCalledWith(abort);
    expect(mocks.cancelDelay).toHaveBeenCalledWith(cancel);
    expect(mocks.scheduleFetch).toHaveBeenCalledWith(fetch);
    expect(mocks.executeNavigate).toHaveBeenCalledWith(navigate);
    expect(mocks.resetQueue).toEqual([reset]);
    expect(mocks.scrollQueue).toEqual([scroll]);
  });

  it("does not dispatch actions whose tokens are absent", () => {
    const el = element({ "on:click": "fetching" });
    mocks.fetchElements.add(element({ fetch: "fetch" }));

    fire(el);

    expect(mocks.scheduleFetch).not.toHaveBeenCalled();
  });

  it("dispatches actions when the event modifier matches", () => {
    const el = element({
      "on:click": "fetch",
      "event:click": 'type === "click"',
    });
    const action = element({ fetch: "fetch" });
    mocks.fetchElements.add(action);

    fire(el);

    expect(mocks.scheduleFetch).toHaveBeenCalledWith(action);
  });
});
