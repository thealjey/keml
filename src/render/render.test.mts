import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  attrEventQueue: [] as [Element, string][],
  clearFocusElement: vi.fn(),
  clearNeedsSse: vi.fn(),
  clearRefDirty: vi.fn(),
  clearStateDirty: vi.fn(),
  discoverEvent: new Event("discover"),
  discoverQueue: [] as Element[],
  focusElement: undefined as Element | undefined,
  getFocusElement: vi.fn(),
  getNeedsSse: vi.fn(),
  ifElements: [] as Element[],
  isRefDirty: vi.fn(),
  isStateDirty: vi.fn(),
  renderQueue: [] as RenderPayload[],
  resetQueue: [] as Element[],
  scrollQueue: [] as Element[],
  fireResult: vi.fn(),
  sseStart: vi.fn(),
  attribute: vi.fn(),
  hasToken: vi.fn(),
  attemptFocus: vi.fn(),
  performScroll: vi.fn(),
  renderBatch: vi.fn(),
  resolveRenderBatch: vi.fn(),
  resolveStateActions: vi.fn(),
  disableState: vi.fn(),
  enableState: vi.fn(),
  syncReferences: vi.fn(),
  startTransition: vi.fn(),
  requestAnimationFrame: vi.fn(),
}));

vi.mock("../data.mts", () => ({
  attrEventQueue: mocks.attrEventQueue,
  clearFocusElement: mocks.clearFocusElement,
  clearNeedsSse: mocks.clearNeedsSse,
  clearRefDirty: mocks.clearRefDirty,
  clearStateDirty: mocks.clearStateDirty,
  discoverEvent: mocks.discoverEvent,
  discoverQueue: mocks.discoverQueue,
  getFocusElement: mocks.getFocusElement,
  getNeedsSse: mocks.getNeedsSse,
  ifElements: mocks.ifElements,
  isRefDirty: mocks.isRefDirty,
  isStateDirty: mocks.isStateDirty,
  renderQueue: mocks.renderQueue,
  resetQueue: mocks.resetQueue,
  scrollQueue: mocks.scrollQueue,
}));

vi.mock("../event/fireResult.mts", () => ({ fireResult: mocks.fireResult }));

vi.mock("../network/SseManager.mts", () => ({
  SseManager: class {
    static instance = { start: mocks.sseStart };
  },
}));

vi.mock("../util/attribute.mts", () => ({ attribute: mocks.attribute }));

vi.mock("../util/hasToken.mts", () => ({ hasToken: mocks.hasToken }));

vi.mock("./attemptFocus.mts", () => ({ attemptFocus: mocks.attemptFocus }));

vi.mock("./performScroll.mts", () => ({ performScroll: mocks.performScroll }));

vi.mock("./renderBatch.mts", () => ({ renderBatch: mocks.renderBatch }));

vi.mock("./resolveRenderBatch.mts", () => ({
  resolveRenderBatch: mocks.resolveRenderBatch,
}));

vi.mock("./resolveStateActions.mts", () => ({
  resolveStateActions: mocks.resolveStateActions,
}));

vi.mock("./state.mts", () => ({
  disableState: mocks.disableState,
  enableState: mocks.enableState,
}));

vi.mock("./syncReferences.mts", () => ({
  syncReferences: mocks.syncReferences,
}));

vi.mock("./transition.mts", () => ({ startTransition: mocks.startTransition }));

import { render } from "./render.mts";

const frames: FrameRequestCallback[] = [];

const runFrame = () => {
  const callback = frames.shift();
  expect(callback).toBeDefined();
  callback!(0);
};

const createPayload = (el: Element): RenderPayload => ({
  el,
  isFailure: false,
  isTimeout: false,
  docs: [],
});

describe("render", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    mocks.attrEventQueue.length = 0;
    mocks.discoverQueue.length = 0;
    mocks.ifElements.length = 0;
    mocks.renderQueue.length = 0;
    mocks.resetQueue.length = 0;
    mocks.scrollQueue.length = 0;

    mocks.focusElement = undefined;
    mocks.getFocusElement.mockReturnValue(undefined);
    mocks.getNeedsSse.mockReturnValue(false);
    mocks.isRefDirty.mockReturnValue(false);
    mocks.isStateDirty.mockReturnValue(false);
    mocks.resolveStateActions.mockReturnValue("");
    mocks.attribute.mockReturnValue(null);
    mocks.hasToken.mockReturnValue(false);
    mocks.resolveRenderBatch.mockImplementation(payload => payload);

    frames.length = 0;
    mocks.requestAnimationFrame.mockImplementation(
      (callback: FrameRequestCallback) => {
        frames.push(callback);
        return frames.length;
      },
    );

    vi.stubGlobal("requestAnimationFrame", mocks.requestAnimationFrame);
  });

  it("schedules a frame with requestAnimationFrame", () => {
    render();

    expect(mocks.requestAnimationFrame).toHaveBeenCalledTimes(1);
    expect(frames).toHaveLength(1);
  });

  it("resets every queued element before processing render payloads", () => {
    const first = document.createElement("div");
    const second = document.createElement("div");
    const payloadElement = document.createElement("div");

    first.reset = vi.fn();
    second.reset = vi.fn();

    mocks.resetQueue.push(first, second);
    mocks.renderQueue.push(createPayload(payloadElement));

    mocks.resolveRenderBatch.mockImplementation(() => {
      expect(first.reset).toHaveBeenCalledOnce();
      expect(second.reset).toHaveBeenCalledOnce();
      return {};
    });

    render();
    runFrame();

    expect(first.reset).toHaveBeenCalledOnce();
    expect(second.reset).toHaveBeenCalledOnce();
    expect(mocks.resolveRenderBatch).toHaveBeenCalledOnce();
  });

  it("processes every render payload, removes fetch from once elements, and fires results", () => {
    const first = document.createElement("div");
    const second = document.createElement("div");
    const firstPayload = createPayload(first);
    const secondPayload = createPayload(second);
    const onceAttr = { name: "once", value: "" };
    const fetchAttr = { name: "fetch", value: "/resource" };

    mocks.renderQueue.push(firstPayload, secondPayload);
    mocks.attribute.mockImplementation((el, name, value) => {
      if (el === first && name === "once") return onceAttr;
      if (el === first && name === "fetch" && value === null) return fetchAttr;
      return null;
    });

    render();
    runFrame();

    expect(mocks.attribute).toHaveBeenCalledWith(first, "once");
    expect(mocks.attribute).toHaveBeenCalledWith(first, "fetch", null);
    expect(mocks.renderBatch).toHaveBeenCalledTimes(2);
    expect(mocks.fireResult).toHaveBeenNthCalledWith(1, firstPayload);
    expect(mocks.fireResult).toHaveBeenNthCalledWith(2, secondPayload);
  });

  it("passes one shared node cache to resolveRenderBatch for all payloads in a frame", () => {
    const first = createPayload(document.createElement("div"));
    const second = createPayload(document.createElement("div"));

    mocks.renderQueue.push(first, second);

    render();
    runFrame();

    const firstCache = mocks.resolveRenderBatch.mock.calls[0]![1];
    const secondCache = mocks.resolveRenderBatch.mock.calls[1]![1];

    expect(firstCache).toBeInstanceOf(Set);
    expect(secondCache).toBe(firstCache);
  });

  it("starts a transition after processing render payloads", () => {
    const payload = createPayload(document.createElement("div"));
    mocks.renderQueue.push(payload);

    render();
    runFrame();

    expect(mocks.renderBatch).toHaveBeenCalledOnce();
    expect(mocks.startTransition).toHaveBeenCalledOnce();
  });

  it("does not resolve state actions when state is clean", () => {
    render();
    runFrame();

    expect(mocks.isStateDirty).toHaveBeenCalledOnce();
    expect(mocks.clearStateDirty).not.toHaveBeenCalled();
    expect(mocks.resolveStateActions).not.toHaveBeenCalled();
    expect(mocks.enableState).not.toHaveBeenCalled();
    expect(mocks.disableState).not.toHaveBeenCalled();
  });

  it("resolves state actions and enables elements whose if token matches", () => {
    const first = document.createElement("div");
    const second = document.createElement("div");

    mocks.ifElements.push(first, second);
    mocks.isStateDirty.mockReturnValue(true);
    mocks.resolveStateActions.mockReturnValue("visible");
    mocks.attribute.mockImplementation((el, name) =>
      name === "if" ?
        { name: "if", value: el === first ? "visible" : "hidden" }
      : null,
    );
    mocks.hasToken.mockImplementation((actions, token) => actions === token);

    render();
    runFrame();

    expect(mocks.clearStateDirty).toHaveBeenCalledOnce();
    expect(mocks.resolveStateActions).toHaveBeenCalledOnce();
    expect(mocks.hasToken).toHaveBeenNthCalledWith(1, "visible", "visible");
    expect(mocks.hasToken).toHaveBeenNthCalledWith(2, "visible", "hidden");
    expect(mocks.enableState).toHaveBeenCalledExactlyOnceWith(first);
    expect(mocks.disableState).toHaveBeenCalledExactlyOnceWith(second);
  });

  it("resolves state actions and disables elements without a matching if token", () => {
    const el = document.createElement("div");

    mocks.ifElements.push(el);
    mocks.isStateDirty.mockReturnValue(true);
    mocks.resolveStateActions.mockReturnValue("visible");
    mocks.attribute.mockReturnValue(null);
    mocks.hasToken.mockReturnValue(false);

    render();
    runFrame();

    expect(mocks.disableState).toHaveBeenCalledExactlyOnceWith(el);
    expect(mocks.enableState).not.toHaveBeenCalled();
  });

  it("does not synchronize references when references are clean", () => {
    render();
    runFrame();

    expect(mocks.isRefDirty).toHaveBeenCalledOnce();
    expect(mocks.clearRefDirty).not.toHaveBeenCalled();
    expect(mocks.syncReferences).not.toHaveBeenCalled();
  });

  it("clears and synchronizes dirty references", () => {
    mocks.isRefDirty.mockReturnValue(true);

    render();
    runFrame();

    expect(mocks.clearRefDirty).toHaveBeenCalledOnce();
    expect(mocks.syncReferences).toHaveBeenCalledOnce();
  });

  it("performs every queued scroll", () => {
    const first = document.createElement("div");
    const second = document.createElement("div");

    mocks.scrollQueue.push(first, second);

    render();
    runFrame();

    expect(mocks.performScroll).toHaveBeenNthCalledWith(1, second);
    expect(mocks.performScroll).toHaveBeenNthCalledWith(2, first);
  });

  it("dispatches the discovery event to every queued element", () => {
    const first = document.createElement("div");
    const second = document.createElement("div");
    const firstListener = vi.fn();
    const secondListener = vi.fn();

    first.addEventListener("discover", firstListener);
    second.addEventListener("discover", secondListener);
    mocks.discoverQueue.push(first, second);

    render();
    runFrame();

    expect(firstListener).toHaveBeenCalledOnce();
    expect(secondListener).toHaveBeenCalledOnce();
  });

  it("dispatches an attribute event for every queued entry", () => {
    const first = document.createElement("div");
    const second = document.createElement("div");
    const firstListener = vi.fn();
    const secondListener = vi.fn();

    first.addEventListener("attr:class", firstListener);
    second.addEventListener("attr:class", secondListener);
    mocks.attrEventQueue.push([first, "class"], [second, "class"]);

    render();
    runFrame();

    expect(firstListener).toHaveBeenCalledOnce();
    expect(secondListener).toHaveBeenCalledOnce();
    expect(firstListener.mock.calls[0]![0]).toBeInstanceOf(Event);
    expect(secondListener.mock.calls[0]![0]).toBe(
      firstListener.mock.calls[0]![0],
    );
  });

  it("caches attribute events by event name", () => {
    const first = document.createElement("div");
    const second = document.createElement("div");
    const third = document.createElement("div");
    const events: Event[] = [];

    for (const el of [first, second, third]) {
      el.addEventListener("attr:class", event => events.push(event));
    }

    mocks.attrEventQueue.push(
      [first, "class"],
      [second, "class"],
      [third, "class"],
    );

    render();
    runFrame();

    expect(events).toHaveLength(3);
    expect(events[0]).toBe(events[1]);
    expect(events[1]).toBe(events[2]);
  });

  it("uses separate cached events for different attribute names", () => {
    const el = document.createElement("div");
    const classListener = vi.fn();
    const styleListener = vi.fn();

    el.addEventListener("attr:class", classListener);
    el.addEventListener("attr:style", styleListener);
    mocks.attrEventQueue.push([el, "class"], [el, "style"]);

    render();
    runFrame();

    expect(classListener).toHaveBeenCalledOnce();
    expect(styleListener).toHaveBeenCalledOnce();
    expect(classListener.mock.calls[0]![0]).not.toBe(
      styleListener.mock.calls[0]![0],
    );
  });

  it("starts the SSE manager when SSE work is pending", () => {
    mocks.getNeedsSse.mockReturnValue(true);

    render();
    runFrame();

    expect(mocks.getNeedsSse).toHaveBeenCalledOnce();
    expect(mocks.clearNeedsSse).toHaveBeenCalledOnce();
    expect(mocks.sseStart).toHaveBeenCalledOnce();
  });

  it("does not start the SSE manager when no SSE work is pending", () => {
    render();
    runFrame();

    expect(mocks.getNeedsSse).toHaveBeenCalledOnce();
    expect(mocks.clearNeedsSse).not.toHaveBeenCalled();
    expect(mocks.sseStart).not.toHaveBeenCalled();
  });

  it("clears and restores focus when a focus element is pending", () => {
    const el = document.createElement("input");
    mocks.getFocusElement.mockReturnValue(el);

    render();
    runFrame();

    expect(mocks.clearFocusElement).toHaveBeenCalledOnce();
    expect(mocks.attemptFocus).toHaveBeenCalledExactlyOnceWith(el);
  });

  it("does not clear or restore focus when no focus element is pending", () => {
    mocks.getFocusElement.mockReturnValue(undefined);

    render();
    runFrame();

    expect(mocks.clearFocusElement).not.toHaveBeenCalled();
    expect(mocks.attemptFocus).not.toHaveBeenCalled();
  });

  it("schedules the next animation frame after processing", () => {
    render();

    expect(frames).toHaveLength(1);
    runFrame();

    expect(mocks.requestAnimationFrame).toHaveBeenCalledTimes(2);
    expect(frames).toHaveLength(1);
  });
});
