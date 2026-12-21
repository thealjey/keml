import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  attemptFocus: vi.fn(),
  performScroll: vi.fn(),
  renderBatch: vi.fn(),
  resolveRenderBatch: vi.fn((payload: unknown) => payload),
  resolveStateActions: vi.fn(() => ""),
  disableState: vi.fn(),
  enableState: vi.fn(),
  syncReferences: vi.fn(),
  startTransition: vi.fn(),
  fireResult: vi.fn(),
  startSse: vi.fn(),
}));

vi.mock("../event/fireResult.mts", () => ({ fireResult: mocks.fireResult }));
vi.mock("../network/SseManager.mts", () => ({
  SseManager: class {
    static instance = { start: mocks.startSse };
  },
}));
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

import {
  attrEventQueue,
  clearFocusElement,
  clearNeedsSse,
  clearRefDirty,
  clearStateDirty,
  discoverEvent,
  discoverQueue,
  getNeedsSse,
  ifElements,
  isRefDirty,
  isStateDirty,
  markRefDirty,
  markStateDirty,
  onceQueue,
  pushAttrEvent,
  renderQueue,
  resetQueue,
  scrollQueue,
  setFocusElement,
  setNeedsSse,
} from "../data.mts";
import { attribute } from "../util/attribute.mts";
import { render } from "./render.mts";

const frames: FrameRequestCallback[] = [];

const runFrame = () => {
  render();
  frames.shift()!(0);
};

const element = (attrs: Record<string, string> = {}) => {
  const el = document.createElement("div");
  for (const [name, value] of Object.entries(attrs)) {
    el.setAttribute(name, value);
  }
  return el;
};

describe("render", () => {
  beforeEach(() => {
    frames.length = 0;

    for (const queue of [
      attrEventQueue,
      discoverQueue,
      onceQueue,
      renderQueue,
      resetQueue,
      scrollQueue,
    ]) {
      queue.length = 0;
    }

    ifElements.clear();
    clearStateDirty();
    clearRefDirty();
    clearFocusElement();
    clearNeedsSse();

    for (const mock of Object.values(mocks)) {
      mock.mockClear();
    }

    mocks.resolveRenderBatch.mockImplementation(payload => payload);

    vi.stubGlobal(
      "requestAnimationFrame",
      vi.fn((callback: FrameRequestCallback) => {
        frames.push(callback);
        return frames.length;
      }),
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("resets queued elements", () => {
    const reset = vi.fn();
    const el = element() as HTMLElement;
    el.reset = reset;
    resetQueue.push(el);

    runFrame();

    expect(reset).toHaveBeenCalledOnce();
  });

  it("removes the fetch attribute from once elements", () => {
    const el = element({ fetch: "request", once: "" });
    onceQueue.push(el);

    runFrame();

    expect(attribute(el, "fetch")).toBeNull();
  });

  it("resolves and renders each queued payload before firing its result", () => {
    const first = { el: element() };
    const second = { el: element() };
    renderQueue.push(first as any, second as any);

    runFrame();

    expect(mocks.resolveRenderBatch).toHaveBeenCalledTimes(2);
    expect(mocks.renderBatch).toHaveBeenNthCalledWith(1, first);
    expect(mocks.renderBatch).toHaveBeenNthCalledWith(2, second);
    expect(mocks.fireResult).toHaveBeenNthCalledWith(1, first);
    expect(mocks.fireResult).toHaveBeenNthCalledWith(2, second);

    const firstCache = mocks.resolveRenderBatch.mock.calls[0]![1 as any];
    const secondCache = mocks.resolveRenderBatch.mock.calls[1]![1 as any];
    expect(firstCache).toBeInstanceOf(Set);
    expect(secondCache).toBe(firstCache);
  });

  it("starts transitions on every frame", () => {
    runFrame();

    expect(mocks.startTransition).toHaveBeenCalledOnce();
  });

  it("resolves and applies state actions when state is dirty", () => {
    const enabled = element({ if: "active" });
    const disabled = element({ if: "inactive" });
    ifElements.add(enabled);
    ifElements.add(disabled);
    mocks.resolveStateActions.mockReturnValue("active");
    markStateDirty();

    runFrame();

    expect(mocks.resolveStateActions).toHaveBeenCalledOnce();
    expect(mocks.enableState).toHaveBeenCalledExactlyOnceWith(enabled);
    expect(mocks.disableState).toHaveBeenCalledExactlyOnceWith(disabled);
    expect(isStateDirty()).toBe(false);
  });

  it("skips state updates when state is clean", () => {
    runFrame();

    expect(mocks.resolveStateActions).not.toHaveBeenCalled();
    expect(mocks.enableState).not.toHaveBeenCalled();
    expect(mocks.disableState).not.toHaveBeenCalled();
  });

  it("synchronizes references when references are dirty", () => {
    markRefDirty();

    runFrame();

    expect(mocks.syncReferences).toHaveBeenCalledOnce();
    expect(isRefDirty()).toBe(false);
  });

  it("skips reference synchronization when references are clean", () => {
    runFrame();

    expect(mocks.syncReferences).not.toHaveBeenCalled();
  });

  it("processes queued scroll elements", () => {
    const el = element();
    scrollQueue.push(el);

    runFrame();

    expect(mocks.performScroll).toHaveBeenCalledExactlyOnceWith(el);
  });

  it("dispatches discover events to queued elements", () => {
    const el = element();
    const listener = vi.fn();
    el.addEventListener("discover", listener);
    discoverQueue.push(el);

    runFrame();

    expect(listener).toHaveBeenCalledOnce();
    expect(listener.mock.calls[0]![0]).toBe(discoverEvent);
  });

  it("dispatches queued attribute events", () => {
    const el = element();
    const listener = vi.fn();
    el.addEventListener("attr:class", listener);
    pushAttrEvent(el, "class");

    runFrame();

    expect(listener).toHaveBeenCalledOnce();
    expect(listener.mock.calls[0]![0]).toBeInstanceOf(Event);
    expect(listener.mock.calls[0]![0].type).toBe("attr:class");
  });

  it("reuses attribute event instances for the same event name", () => {
    const first = element();
    const second = element();
    const firstListener = vi.fn();
    const secondListener = vi.fn();
    first.addEventListener("attr:class", firstListener);
    second.addEventListener("attr:class", secondListener);
    pushAttrEvent(first, "class");
    pushAttrEvent(second, "class");

    runFrame();

    expect(firstListener.mock.calls[0]![0]).toBe(
      secondListener.mock.calls[0]![0],
    );
  });

  it("starts SSE when SSE is needed", () => {
    setNeedsSse();

    runFrame();

    expect(mocks.startSse).toHaveBeenCalledOnce();
    expect(getNeedsSse()).toBe(false);
  });

  it("does not start SSE when it is not needed", () => {
    runFrame();

    expect(mocks.startSse).not.toHaveBeenCalled();
  });

  it("attempts focus on the requested element", () => {
    const el = element();
    setFocusElement(el);

    runFrame();

    expect(mocks.attemptFocus).toHaveBeenCalledExactlyOnceWith(el);
  });

  it("does not attempt focus when no element is requested", () => {
    runFrame();

    expect(mocks.attemptFocus).not.toHaveBeenCalled();
  });

  it("schedules a frame when render is called", () => {
    render();

    expect(requestAnimationFrame).toHaveBeenCalledOnce();
    expect(frames).toHaveLength(1);
  });

  it("schedules the next frame after processing a frame", () => {
    runFrame();

    expect(requestAnimationFrame).toHaveBeenCalledTimes(2);
    expect(frames).toHaveLength(1);
  });
});
