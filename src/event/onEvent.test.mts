import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => {
  const abortElements: Element[] = [];
  const cancelElements: Element[] = [];
  const fetchElements: Element[] = [];
  const navigateElements: Element[] = [];
  const resetElements: Element[] = [];
  const scrollElements: Element[] = [];
  const resetQueue: Element[] = [];
  const scrollQueue: Element[] = [];

  const resetHandler = vi.fn();
  const scrollHandler = vi.fn();

  return {
    abortElements,
    cancelElements,
    fetchElements,
    navigateElements,
    resetElements,
    scrollElements,
    resetQueue,
    scrollQueue,
    resetHandler,
    scrollHandler,

    abortQueue: vi.fn(),
    cancelDelay: vi.fn(),
    scheduleFetch: vi.fn(),
    executeNavigate: vi.fn(),

    attribute: vi.fn(),
    hasToken: vi.fn(),
    log: vi.fn(),
    matchesObject: vi.fn(),

    push: vi.fn((queue: Element[]) =>
      queue === resetQueue ? resetHandler : scrollHandler,
    ),
    unary: vi.fn((fn: (...args: any[]) => any) => fn),
  };
});

vi.mock("../data.mts", () => ({
  abortElements: mocks.abortElements,
  cancelElements: mocks.cancelElements,
  fetchElements: mocks.fetchElements,
  navigateElements: mocks.navigateElements,
  resetElements: mocks.resetElements,
  resetQueue: mocks.resetQueue,
  scrollElements: mocks.scrollElements,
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

vi.mock("../util/attribute.mts", () => ({ attribute: mocks.attribute }));

vi.mock("../util/bind.mts", () => ({ push: mocks.push }));

vi.mock("../util/hasToken.mts", () => ({ hasToken: mocks.hasToken }));

vi.mock("../util/log.mts", () => ({ log: mocks.log }));

vi.mock("../util/matchesObject.mts", () => ({
  matchesObject: mocks.matchesObject,
}));

vi.mock("../util/unary.mts", () => ({ unary: mocks.unary }));

import { onEvent } from "./onEvent.mts";

describe("onEvent", () => {
  let target: HTMLDivElement;
  let parent: HTMLDivElement;
  let submitter: HTMLButtonElement;
  let preventDefault: ReturnType<typeof vi.fn>;
  let attributes: WeakMap<Element, Map<string, { value: string }>>;

  const setAttribute = (el: Element, name: string, value: string) => {
    let map = attributes.get(el);

    if (!map) {
      map = new Map();
      attributes.set(el, map);
    }

    map.set(name, { value });
  };

  const createEvent = (
    options: {
      target?: EventTarget | null;
      type?: string;
      submitter?: HTMLElement | null;
    } = {},
  ) =>
    ({
      target: options.target === undefined ? target : options.target,
      type: options.type ?? "click",
      submitter: options.submitter ?? null,
      preventDefault,
    }) as unknown as SubmitEvent;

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
      elements.length = 0;
    }

    mocks.resetQueue.length = 0;
    mocks.scrollQueue.length = 0;

    target = document.createElement("div");
    parent = document.createElement("div");
    parent.append(target);

    submitter = document.createElement("button");
    preventDefault = vi.fn();
    attributes = new WeakMap();

    mocks.attribute.mockImplementation(
      (el: Element, name: string) => attributes.get(el)?.get(name) ?? null,
    );

    mocks.hasToken.mockImplementation(
      (actions: string, token: string | undefined) =>
        Boolean(token && actions.split(/\s+/).includes(token)),
    );

    mocks.matchesObject.mockReturnValue(true);
  });

  it("does nothing when no matching event attribute exists", () => {
    onEvent(createEvent());

    expect(mocks.attribute).toHaveBeenCalledWith(target, "on:click");
    expect(mocks.attribute).toHaveBeenCalledWith(parent, "on:click");
    expect(preventDefault).not.toHaveBeenCalled();
    expect(mocks.hasToken).not.toHaveBeenCalled();
    expect(mocks.abortQueue).not.toHaveBeenCalled();
    expect(mocks.cancelDelay).not.toHaveBeenCalled();
    expect(mocks.scheduleFetch).not.toHaveBeenCalled();
    expect(mocks.executeNavigate).not.toHaveBeenCalled();
  });

  it("does nothing when the event target is null", () => {
    onEvent(createEvent({ target: null }));

    expect(mocks.attribute).not.toHaveBeenCalled();
    expect(preventDefault).not.toHaveBeenCalled();
  });

  it("finds the nearest ancestor with a matching event attribute", () => {
    setAttribute(parent, "on:click", "fetch");

    const el = document.createElement("div");
    mocks.fetchElements.push(el);

    setAttribute(el, "fetch", "fetch");

    onEvent(createEvent());

    expect(mocks.attribute).toHaveBeenCalledWith(target, "on:click");
    expect(mocks.attribute).toHaveBeenCalledWith(parent, "on:click");
    expect(preventDefault).toHaveBeenCalledOnce();
    expect(mocks.scheduleFetch).toHaveBeenCalledWith(el, null);
  });

  it("does not search ancestors after finding the nearest matching attribute", () => {
    setAttribute(target, "on:click", "fetch");
    setAttribute(parent, "on:click", "navigate");

    const el = document.createElement("div");
    mocks.fetchElements.push(el);
    setAttribute(el, "fetch", "fetch");

    onEvent(createEvent());

    expect(mocks.attribute).toHaveBeenCalledWith(target, "on:click");
    expect(mocks.attribute).not.toHaveBeenCalledWith(parent, "on:click");
    expect(mocks.scheduleFetch).toHaveBeenCalledWith(el, null);
    expect(mocks.executeNavigate).not.toHaveBeenCalled();
  });

  it("returns without preventing default when the event modifier does not match", () => {
    setAttribute(target, "on:click", "fetch");
    setAttribute(target, "event:click", "some-expression");
    mocks.matchesObject.mockReturnValue(false);

    onEvent(createEvent());

    expect(mocks.matchesObject).toHaveBeenCalledWith(
      "some-expression",
      expect.objectContaining({ type: "click" }),
    );
    expect(mocks.log).toHaveBeenCalledWith(
      target,
      "event modifier",
      "some-expression",
      expect.objectContaining({ type: "click" }),
      false,
    );
    expect(preventDefault).not.toHaveBeenCalled();
    expect(mocks.hasToken).not.toHaveBeenCalled();
    expect(mocks.scheduleFetch).not.toHaveBeenCalled();
  });

  it("continues processing when the event modifier matches", () => {
    setAttribute(target, "on:click", "fetch");
    setAttribute(target, "event:click", "some-expression");

    const el = document.createElement("div");
    mocks.fetchElements.push(el);
    setAttribute(el, "fetch", "fetch");

    onEvent(createEvent());

    expect(mocks.matchesObject).toHaveBeenCalledOnce();
    expect(mocks.log).toHaveBeenCalledWith(
      target,
      "event modifier",
      "some-expression",
      expect.objectContaining({ type: "click" }),
      true,
    );
    expect(preventDefault).toHaveBeenCalledOnce();
    expect(mocks.scheduleFetch).toHaveBeenCalledWith(el, null);
  });

  it("does not prevent default when allow:event exists", () => {
    setAttribute(target, "on:click", "");
    setAttribute(target, "allow:click", "");

    onEvent(createEvent());

    expect(preventDefault).not.toHaveBeenCalled();
  });

  it("prevents default when allow:event is absent", () => {
    setAttribute(target, "on:click", "");

    onEvent(createEvent());

    expect(preventDefault).toHaveBeenCalledOnce();
  });

  it("executes every matching behavior handler with the element and submitter", () => {
    setAttribute(
      target,
      "on:click",
      "abort cancel fetch navigate reset scroll",
    );

    const abortEl = document.createElement("div");
    const cancelEl = document.createElement("div");
    const fetchEl = document.createElement("div");
    const navigateEl = document.createElement("div");
    const resetEl = document.createElement("div");
    const scrollEl = document.createElement("div");

    mocks.abortElements.push(abortEl);
    mocks.cancelElements.push(cancelEl);
    mocks.fetchElements.push(fetchEl);
    mocks.navigateElements.push(navigateEl);
    mocks.resetElements.push(resetEl);
    mocks.scrollElements.push(scrollEl);

    setAttribute(abortEl, "abort", "abort");
    setAttribute(cancelEl, "cancel", "cancel");
    setAttribute(fetchEl, "fetch", "fetch");
    setAttribute(navigateEl, "navigate", "navigate");
    setAttribute(resetEl, "reset", "reset");
    setAttribute(scrollEl, "scroll", "scroll");

    onEvent(createEvent({ submitter }));

    expect(mocks.abortQueue).toHaveBeenCalledWith(abortEl, submitter);
    expect(mocks.cancelDelay).toHaveBeenCalledWith(cancelEl, submitter);
    expect(mocks.scheduleFetch).toHaveBeenCalledWith(fetchEl, submitter);
    expect(mocks.executeNavigate).toHaveBeenCalledWith(navigateEl, submitter);
    expect(mocks.resetHandler).toHaveBeenCalledWith(resetEl, submitter);
    expect(mocks.scrollHandler).toHaveBeenCalledWith(scrollEl, submitter);
  });

  it("does not execute handlers when their action token is absent", () => {
    setAttribute(target, "on:click", "unrelated");

    const elements = [
      document.createElement("div"),
      document.createElement("div"),
      document.createElement("div"),
      document.createElement("div"),
      document.createElement("div"),
      document.createElement("div"),
    ] as any;

    mocks.abortElements.push(elements[0]);
    mocks.cancelElements.push(elements[1]);
    mocks.fetchElements.push(elements[2]);
    mocks.navigateElements.push(elements[3]);
    mocks.resetElements.push(elements[4]);
    mocks.scrollElements.push(elements[5]);

    setAttribute(elements[0], "abort", "abort");
    setAttribute(elements[1], "cancel", "cancel");
    setAttribute(elements[2], "fetch", "fetch");
    setAttribute(elements[3], "navigate", "navigate");
    setAttribute(elements[4], "reset", "reset");
    setAttribute(elements[5], "scroll", "scroll");

    onEvent(createEvent());

    expect(mocks.abortQueue).not.toHaveBeenCalled();
    expect(mocks.cancelDelay).not.toHaveBeenCalled();
    expect(mocks.scheduleFetch).not.toHaveBeenCalled();
    expect(mocks.executeNavigate).not.toHaveBeenCalled();
    expect(mocks.resetHandler).not.toHaveBeenCalled();
    expect(mocks.scrollHandler).not.toHaveBeenCalled();
  });

  it("does not execute a handler when its element lacks the corresponding action attribute", () => {
    setAttribute(target, "on:click", "fetch");

    const el = document.createElement("div");
    mocks.fetchElements.push(el);

    onEvent(createEvent());

    expect(mocks.hasToken).toHaveBeenCalledWith("fetch", undefined);
    expect(mocks.scheduleFetch).not.toHaveBeenCalled();
  });

  it("executes handlers for multiple matching elements", () => {
    setAttribute(target, "on:click", "fetch");

    const first = document.createElement("div");
    const second = document.createElement("div");

    mocks.fetchElements.push(first, second);

    setAttribute(first, "fetch", "fetch");
    setAttribute(second, "fetch", "fetch");

    onEvent(createEvent());

    expect(mocks.scheduleFetch).toHaveBeenCalledTimes(2);
    expect(mocks.scheduleFetch).toHaveBeenNthCalledWith(1, first, null);
    expect(mocks.scheduleFetch).toHaveBeenNthCalledWith(2, second, null);
  });

  it("passes the event submitter to action handlers", () => {
    setAttribute(target, "on:click", "fetch");

    const el = document.createElement("div");
    mocks.fetchElements.push(el);
    setAttribute(el, "fetch", "fetch");

    onEvent(createEvent({ submitter }));

    expect(mocks.scheduleFetch).toHaveBeenCalledWith(el, submitter);
  });
});
