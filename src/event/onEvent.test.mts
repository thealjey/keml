import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  abortElements: new Set<Element>(),
  cancelElements: new Set<Element>(),
  fetchElements: new Set<Element>(),
  navigateElements: new Set<Element>(),
  resetElements: new Set<Element>(),
  scrollElements: new Set<Element>(),

  resetQueue: {},
  scrollQueue: {},

  abortQueue: vi.fn(),
  cancelDelay: vi.fn(),
  scheduleFetch: vi.fn(),
  executeNavigate: vi.fn(),
  resetHandler: vi.fn(),
  scrollHandler: vi.fn(),

  log: vi.fn(),
  matchesObject: vi.fn(),
}));

vi.mock("../data.mts", () => ({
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

vi.mock("../network/scheduleFetch.mts", () => ({
  scheduleFetch: mocks.scheduleFetch,
}));

vi.mock("../network/executeNavigate.mts", () => ({
  executeNavigate: mocks.executeNavigate,
}));

vi.mock("../util/bind.mts", () => ({
  push: (queue: object) =>
    queue === mocks.resetQueue ? mocks.resetHandler : mocks.scrollHandler,
}));

vi.mock("../util/log.mts", () => ({ log: mocks.log }));

vi.mock("../util/matchesObject.mts", () => ({
  matchesObject: mocks.matchesObject,
}));

import { onEvent } from "./onEvent.mts";

const createEvent = (target: Element, submitter?: Element | null) =>
  ({
    target,
    type: "click",
    submitter,
    preventDefault: vi.fn(),
  }) as unknown as Event & {
    preventDefault: ReturnType<typeof vi.fn>;
    submitter?: Element | null;
  };

const createElement = (attributes: Record<string, string> = {}) => {
  const el = document.createElement("div");

  for (const [name, value] of Object.entries(attributes)) {
    el.setAttribute(name, value);
  }

  return el;
};

describe("onEvent", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    for (const elements of [
      mocks.abortElements,
      mocks.cancelElements,
      mocks.fetchElements,
      mocks.navigateElements,
      mocks.resetElements,
      mocks.scrollElements,
    ]) {
      elements.clear();
    }

    mocks.matchesObject.mockReturnValue(true);
  });

  it("ignores events without a matching on attribute", () => {
    const event = createEvent(createElement());

    onEvent(event);

    expect(event.preventDefault).not.toHaveBeenCalled();
    expect(mocks.abortQueue).not.toHaveBeenCalled();
    expect(mocks.cancelDelay).not.toHaveBeenCalled();
    expect(mocks.scheduleFetch).not.toHaveBeenCalled();
    expect(mocks.executeNavigate).not.toHaveBeenCalled();
    expect(mocks.resetHandler).not.toHaveBeenCalled();
    expect(mocks.scrollHandler).not.toHaveBeenCalled();
  });

  it("finds the nearest ancestor with a matching on attribute", () => {
    const parent = createElement({ "on:click": "fetch" });
    const child = createElement();

    parent.append(child);

    const fetchEl = createElement({ fetch: "fetch" });
    mocks.fetchElements.add(fetchEl);

    const event = createEvent(child);

    onEvent(event);

    expect(event.preventDefault).toHaveBeenCalledOnce();
    expect(mocks.scheduleFetch).toHaveBeenCalledOnce();
    expect(mocks.scheduleFetch).toHaveBeenCalledWith(fetchEl, undefined);
  });

  it("prevents the default behavior unless allow is present", () => {
    const event = createEvent(createElement({ "on:click": "" }));

    onEvent(event);

    expect(event.preventDefault).toHaveBeenCalledOnce();
  });

  it("does not prevent the default behavior when allow is present", () => {
    const event = createEvent(
      createElement({ "on:click": "", "allow:click": "" }),
    );

    onEvent(event);

    expect(event.preventDefault).not.toHaveBeenCalled();
  });

  it("executes actions even when allow is present", () => {
    const el = createElement({ "on:click": "fetch", "allow:click": "" });
    const fetchEl = createElement({ fetch: "fetch" });
    mocks.fetchElements.add(fetchEl);

    const event = createEvent(el);

    onEvent(event);

    expect(event.preventDefault).not.toHaveBeenCalled();
    expect(mocks.scheduleFetch).toHaveBeenCalledOnce();
    expect(mocks.scheduleFetch).toHaveBeenCalledWith(fetchEl, undefined);
  });

  it("stops processing when the event modifier does not match", () => {
    const el = createElement({ "on:click": "fetch", "event:click": "button" });
    const fetchEl = createElement({ fetch: "fetch" });
    mocks.fetchElements.add(fetchEl);
    mocks.matchesObject.mockReturnValue(false);

    const event = createEvent(el);

    onEvent(event);

    expect(mocks.matchesObject).toHaveBeenCalledOnce();
    expect(mocks.log).toHaveBeenCalledOnce();
    expect(event.preventDefault).not.toHaveBeenCalled();
    expect(mocks.scheduleFetch).not.toHaveBeenCalled();
  });

  it("processes actions when the event modifier matches", () => {
    const el = createElement({ "on:click": "fetch", "event:click": "button" });
    const fetchEl = createElement({ fetch: "fetch" });
    mocks.fetchElements.add(fetchEl);

    const event = createEvent(el);

    onEvent(event);

    expect(mocks.matchesObject).toHaveBeenCalledOnce();
    expect(event.preventDefault).toHaveBeenCalledOnce();
    expect(mocks.scheduleFetch).toHaveBeenCalledOnce();
    expect(mocks.scheduleFetch).toHaveBeenCalledWith(fetchEl, undefined);
  });

  it("dispatches all matching actions", () => {
    const el = createElement({
      "on:click": "abort cancel fetch navigate reset scroll",
    });

    const abortEl = createElement({ abort: "abort" });
    const cancelEl = createElement({ cancel: "cancel" });
    const fetchEl = createElement({ fetch: "fetch" });
    const navigateEl = createElement({ navigate: "navigate" });
    const resetEl = createElement({ reset: "reset" });
    const scrollEl = createElement({ scroll: "scroll" });

    mocks.abortElements.add(abortEl);
    mocks.cancelElements.add(cancelEl);
    mocks.fetchElements.add(fetchEl);
    mocks.navigateElements.add(navigateEl);
    mocks.resetElements.add(resetEl);
    mocks.scrollElements.add(scrollEl);

    onEvent(createEvent(el));

    expect(mocks.abortQueue).toHaveBeenCalledOnce();
    expect(mocks.abortQueue).toHaveBeenCalledWith(abortEl, undefined);

    expect(mocks.cancelDelay).toHaveBeenCalledOnce();
    expect(mocks.cancelDelay).toHaveBeenCalledWith(cancelEl, undefined);

    expect(mocks.scheduleFetch).toHaveBeenCalledOnce();
    expect(mocks.scheduleFetch).toHaveBeenCalledWith(fetchEl, undefined);

    expect(mocks.executeNavigate).toHaveBeenCalledOnce();
    expect(mocks.executeNavigate).toHaveBeenCalledWith(navigateEl, undefined);

    expect(mocks.resetHandler).toHaveBeenCalledOnce();
    expect(mocks.resetHandler).toHaveBeenCalledWith(resetEl);

    expect(mocks.scrollHandler).toHaveBeenCalledOnce();
    expect(mocks.scrollHandler).toHaveBeenCalledWith(scrollEl);
  });

  it("passes the submitter to behavior handlers", () => {
    const el = createElement({ "on:click": "abort cancel fetch navigate" });
    const submitter = createElement();

    const abortEl = createElement({ abort: "abort" });
    const cancelEl = createElement({ cancel: "cancel" });
    const fetchEl = createElement({ fetch: "fetch" });
    const navigateEl = createElement({ navigate: "navigate" });

    mocks.abortElements.add(abortEl);
    mocks.cancelElements.add(cancelEl);
    mocks.fetchElements.add(fetchEl);
    mocks.navigateElements.add(navigateEl);

    onEvent(createEvent(el, submitter));

    expect(mocks.abortQueue).toHaveBeenCalledOnce();
    expect(mocks.abortQueue).toHaveBeenCalledWith(abortEl, submitter);

    expect(mocks.cancelDelay).toHaveBeenCalledOnce();
    expect(mocks.cancelDelay).toHaveBeenCalledWith(cancelEl, submitter);

    expect(mocks.scheduleFetch).toHaveBeenCalledOnce();
    expect(mocks.scheduleFetch).toHaveBeenCalledWith(fetchEl, submitter);

    expect(mocks.executeNavigate).toHaveBeenCalledOnce();
    expect(mocks.executeNavigate).toHaveBeenCalledWith(navigateEl, submitter);
  });

  it("ignores actions not declared by the event attribute", () => {
    const el = createElement({ "on:click": "fetch" });

    const abortEl = createElement({ abort: "abort" });
    const fetchEl = createElement({ fetch: "fetch" });

    mocks.abortElements.add(abortEl);
    mocks.fetchElements.add(fetchEl);

    onEvent(createEvent(el));

    expect(mocks.abortQueue).not.toHaveBeenCalled();
    expect(mocks.scheduleFetch).toHaveBeenCalledOnce();
    expect(mocks.scheduleFetch).toHaveBeenCalledWith(fetchEl, undefined);
  });
});
