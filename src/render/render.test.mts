import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => {
  const resetQueue: Element[] = [];
  const renderQueue: unknown[] = [];
  const broadcastQueue: unknown[] = [];
  const scrollQueue: Element[] = [];
  const discoverQueue: Element[] = [];
  const attrEventQueue: [Element, string][] = [];
  const ifElements = new Set<Element>();

  let stateDirty = false;
  let refDirty = false;
  let needsSse = false;
  let focusElement: Element | undefined;

  return {
    resetQueue,
    renderQueue,
    broadcastQueue,
    scrollQueue,
    discoverQueue,
    attrEventQueue,
    ifElements,

    get stateDirty() {
      return stateDirty;
    },
    set stateDirty(value: boolean) {
      stateDirty = value;
    },
    get refDirty() {
      return refDirty;
    },
    set refDirty(value: boolean) {
      refDirty = value;
    },
    get needsSse() {
      return needsSse;
    },
    set needsSse(value: boolean) {
      needsSse = value;
    },
    get focusElement() {
      return focusElement;
    },
    set focusElement(value: Element | undefined) {
      focusElement = value;
    },

    discoverEvent: undefined as Event | undefined,

    fireResult: vi.fn(),
    start: vi.fn(),
    attribute: vi.fn(),
    hasToken: vi.fn(),
    attemptFocus: vi.fn(),
    getBroadcastChannel: vi.fn(),
    performScroll: vi.fn(),
    renderBatch: vi.fn(),
    resolveRenderBatch: vi.fn(),
    resolveResultActions: vi.fn(),
    resolveStateActions: vi.fn(),
    disableState: vi.fn(),
    enableState: vi.fn(),
    syncReferences: vi.fn(),
    startTransition: vi.fn(),
  };
});

vi.mock("../data.mts", () => ({
  attrEventQueue: mocks.attrEventQueue,
  broadcastQueue: mocks.broadcastQueue,
  clearFocusElement: vi.fn(() => {
    mocks.focusElement = undefined;
  }),
  clearNeedsSse: vi.fn(() => {
    mocks.needsSse = false;
  }),
  clearRefDirty: vi.fn(() => {
    mocks.refDirty = false;
  }),
  clearStateDirty: vi.fn(() => {
    mocks.stateDirty = false;
  }),
  get discoverEvent() {
    return mocks.discoverEvent;
  },
  discoverQueue: mocks.discoverQueue,
  getFocusElement: vi.fn(() => mocks.focusElement),
  getNeedsSse: vi.fn(() => mocks.needsSse),
  ifElements: mocks.ifElements,
  isRefDirty: vi.fn(() => mocks.refDirty),
  isStateDirty: vi.fn(() => mocks.stateDirty),
  renderQueue: mocks.renderQueue,
  resetQueue: mocks.resetQueue,
  scrollQueue: mocks.scrollQueue,
  getBroadcastChannel: mocks.getBroadcastChannel,
}));

vi.mock("../event/fireResult.mts", () => ({ fireResult: mocks.fireResult }));

vi.mock("../network/SseManager.mts", () => ({
  SseManager: { instance: { start: mocks.start } },
}));

vi.mock("../util/attribute.mts", () => ({ attribute: mocks.attribute }));

vi.mock("../util/hasToken.mts", () => ({ hasToken: mocks.hasToken }));

vi.mock("./attemptFocus.mts", () => ({ attemptFocus: mocks.attemptFocus }));

vi.mock("./performScroll.mts", () => ({ performScroll: mocks.performScroll }));

vi.mock("./renderBatch.mts", () => ({ renderBatch: mocks.renderBatch }));

vi.mock("./resolveRenderBatch.mts", () => ({
  resolveRenderBatch: mocks.resolveRenderBatch,
}));

vi.mock("./resolveResultActions.mts", () => ({
  resolveResultActions: mocks.resolveResultActions,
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
  clearFocusElement,
  clearNeedsSse,
  clearRefDirty,
  clearStateDirty,
  getFocusElement,
  getNeedsSse,
  isRefDirty,
  isStateDirty,
} from "../data.mts";
import { render } from "./render.mts";

const createElement = (name = "div") => document.createElement(name);

const runFrame = () => {
  const callback = scheduledFrames.shift();

  expect(callback).toBeDefined();
  // @ts-ignore
  callback!();
};

let scheduledFrames: FrameRequestCallback[];

beforeEach(() => {
  scheduledFrames = [];

  vi.stubGlobal(
    "requestAnimationFrame",
    vi.fn((callback: FrameRequestCallback) => {
      scheduledFrames.push(callback);
      return scheduledFrames.length;
    }),
  );

  for (const queue of [
    mocks.resetQueue,
    mocks.renderQueue,
    mocks.broadcastQueue,
    mocks.scrollQueue,
    mocks.discoverQueue,
    mocks.attrEventQueue,
  ]) {
    queue.length = 0;
  }

  mocks.ifElements.clear();
  mocks.stateDirty = false;
  mocks.refDirty = false;
  mocks.needsSse = false;
  mocks.focusElement = undefined;

  mocks.discoverEvent = new Event("discover");

  vi.clearAllMocks();

  mocks.attribute.mockImplementation(
    (el: Element, name: string, value?: string | null) => {
      if (value === null) {
        el.removeAttribute(name);
        return undefined;
      }

      if (value !== undefined) {
        el.setAttribute(name, value);
        return undefined;
      }

      return el.getAttributeNode(name);
    },
  );

  mocks.hasToken.mockImplementation(
    (tokens: string[], value?: string) => !!value && tokens.includes(value),
  );

  mocks.resolveResultActions.mockReturnValue([]);
  mocks.resolveStateActions.mockReturnValue([]);
  mocks.resolveRenderBatch.mockImplementation(message => message);
  mocks.getBroadcastChannel.mockReturnValue({ postMessage: vi.fn() });
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("render", () => {
  it("schedules processing on the next animation frame", () => {
    render();

    expect(requestAnimationFrame).toHaveBeenCalledOnce();
    expect(scheduledFrames).toHaveLength(1);
  });

  it("schedules another frame after processing", () => {
    render();
    runFrame();

    expect(requestAnimationFrame).toHaveBeenCalledTimes(2);
    expect(scheduledFrames).toHaveLength(1);
  });
});

describe("frame processing", () => {
  it("resets queued elements", () => {
    const first = createElement() as Element & { reset: () => void };
    const second = createElement() as Element & { reset: () => void };

    first.reset = vi.fn();
    second.reset = vi.fn();

    mocks.resetQueue.push(first, second);

    render();
    runFrame();

    expect(first.reset).toHaveBeenCalledOnce();
    expect(second.reset).toHaveBeenCalledOnce();
    expect(mocks.resetQueue).toHaveLength(0);
  });

  it("removes the fetch attribute from one-time elements", () => {
    const el = createElement();
    el.setAttribute("once", "");
    el.setAttribute("fetch", "/endpoint");

    mocks.renderQueue.push({ el, results: [] });

    render();
    runFrame();

    expect(el.hasAttribute("fetch")).toBe(false);
    expect(mocks.attribute).toHaveBeenCalledWith(el, "once");
    expect(mocks.attribute).toHaveBeenCalledWith(el, "fetch", null);
  });

  it("resolves and renders queued results before firing their result event", () => {
    const el = createElement();
    const payload = { el, results: ["result"] };
    const actions = ["action"];
    const batch = ["batch"];

    mocks.renderQueue.push(payload);
    mocks.resolveResultActions.mockReturnValue(actions);
    mocks.resolveRenderBatch.mockReturnValue(batch);

    render();
    runFrame();

    expect(mocks.resolveResultActions).toHaveBeenCalledWith(payload);
    expect(mocks.resolveRenderBatch).toHaveBeenCalledWith(
      { actions, results: payload.results },
      expect.any(Set),
    );
    expect(mocks.renderBatch).toHaveBeenCalledWith(batch);
    expect(mocks.fireResult).toHaveBeenCalledWith(payload);

    expect(mocks.renderBatch.mock.invocationCallOrder[0]).toBeLessThan(
      mocks.fireResult.mock.invocationCallOrder[0]!,
    );
  });

  it("broadcasts the resolved message when the element has the broadcast attribute", () => {
    const el = createElement();
    el.setAttribute("broadcast", "");

    const payload = { el, results: ["result"] };
    const channel = { postMessage: vi.fn() };
    const actions = ["action"];
    const batch = ["batch"];

    mocks.renderQueue.push(payload);
    mocks.resolveResultActions.mockReturnValue(actions);
    mocks.resolveRenderBatch.mockReturnValue(batch);
    mocks.getBroadcastChannel.mockReturnValue(channel);

    render();
    runFrame();

    expect(channel.postMessage).toHaveBeenCalledWith({
      actions,
      results: payload.results,
    });
  });

  it("does not broadcast results when the element lacks the broadcast attribute", () => {
    mocks.renderQueue.push({ el: createElement(), results: [] });

    render();
    runFrame();

    expect(mocks.getBroadcastChannel).not.toHaveBeenCalled();
  });

  it("renders queued broadcast messages", () => {
    const message = { actions: ["action"], results: ["result"] };
    const batch = ["batch"];

    mocks.broadcastQueue.push(message);
    mocks.resolveRenderBatch.mockReturnValue(batch);

    render();
    runFrame();

    expect(mocks.resolveRenderBatch).toHaveBeenCalledWith(
      message,
      expect.any(Set),
    );
    expect(mocks.renderBatch).toHaveBeenCalledWith(batch);
    expect(mocks.broadcastQueue).toHaveLength(0);
  });

  it("uses the same node cache for result and broadcast batches in one frame", () => {
    mocks.renderQueue.push({ el: createElement(), results: [] });

    mocks.broadcastQueue.push({ actions: [], results: [] });

    render();
    runFrame();

    const firstCache = mocks.resolveRenderBatch.mock.calls[0]![1];
    const secondCache = mocks.resolveRenderBatch.mock.calls[1]![1];

    expect(firstCache).toBeInstanceOf(Set);
    expect(secondCache).toBe(firstCache);
  });

  it("starts the transition after processing queued render work", () => {
    mocks.renderQueue.push({ el: createElement(), results: [] });

    render();
    runFrame();

    expect(mocks.startTransition).toHaveBeenCalledOnce();
    expect(mocks.startTransition.mock.invocationCallOrder[0]).toBeGreaterThan(
      mocks.renderBatch.mock.invocationCallOrder[0]!,
    );
  });

  it("resolves dirty state and enables elements whose if token matches", () => {
    const matching = createElement();
    matching.setAttribute("if", "visible");

    const nonMatching = createElement();
    nonMatching.setAttribute("if", "hidden");

    mocks.ifElements.add(matching);
    mocks.ifElements.add(nonMatching);
    mocks.stateDirty = true;
    mocks.resolveStateActions.mockReturnValue(["visible"]);

    render();
    runFrame();

    expect(isStateDirty()).toBe(false);
    expect(clearStateDirty).toHaveBeenCalledOnce();
    expect(mocks.resolveStateActions).toHaveBeenCalledOnce();
    expect(mocks.hasToken).toHaveBeenCalledWith(["visible"], "visible");
    expect(mocks.enableState).toHaveBeenCalledWith(matching);
    expect(mocks.disableState).toHaveBeenCalledWith(nonMatching);
  });

  it("does not resolve state when state is not dirty", () => {
    render();
    runFrame();

    expect(clearStateDirty).not.toHaveBeenCalled();
    expect(mocks.resolveStateActions).not.toHaveBeenCalled();
    expect(mocks.enableState).not.toHaveBeenCalled();
    expect(mocks.disableState).not.toHaveBeenCalled();
  });

  it("synchronizes references when references are dirty", () => {
    mocks.refDirty = true;

    render();
    runFrame();

    expect(isRefDirty()).toBe(false);
    expect(clearRefDirty).toHaveBeenCalledOnce();
    expect(mocks.syncReferences).toHaveBeenCalledOnce();
  });

  it("does not synchronize references when they are not dirty", () => {
    render();
    runFrame();

    expect(clearRefDirty).not.toHaveBeenCalled();
    expect(mocks.syncReferences).not.toHaveBeenCalled();
  });

  it("performs queued scroll operations", () => {
    const first = createElement();
    const second = createElement();

    mocks.scrollQueue.push(first, second);

    render();
    runFrame();

    expect(mocks.performScroll).toHaveBeenNthCalledWith(1, second);
    expect(mocks.performScroll).toHaveBeenNthCalledWith(2, first);
    expect(mocks.scrollQueue).toHaveLength(0);
  });

  it("dispatches discovery events on queued elements", () => {
    const el = createElement();
    const listener = vi.fn();

    el.addEventListener("discover", listener);
    mocks.discoverQueue.push(el);

    render();
    runFrame();

    expect(listener).toHaveBeenCalledOnce();
    expect(listener.mock.calls[0]![0].type).toBe("discover");
    expect(mocks.discoverQueue).toHaveLength(0);
  });

  it("dispatches attribute events using the queued attribute name", () => {
    const el = createElement();
    const listener = vi.fn();

    el.addEventListener("attr:checked", listener);
    mocks.attrEventQueue.push([el, "checked"]);

    render();
    runFrame();

    expect(listener).toHaveBeenCalledOnce();
    expect(listener.mock.calls[0]![0].type).toBe("attr:checked");
    expect(mocks.attrEventQueue).toHaveLength(0);
  });

  it("reuses the same event object for repeated attribute names", () => {
    const first = createElement();
    const second = createElement();
    const events: Event[] = [];

    first.addEventListener("attr:value", event => events.push(event));
    second.addEventListener("attr:value", event => events.push(event));

    mocks.attrEventQueue.push([first, "value"], [second, "value"]);

    render();
    runFrame();

    expect(events).toHaveLength(2);
    expect(events[0]).toBe(events[1]);
  });

  it("creates separate cached events for different attribute names", () => {
    const el = createElement();
    const events: Event[] = [];

    el.addEventListener("attr:value", event => events.push(event));
    el.addEventListener("attr:checked", event => events.push(event));

    mocks.attrEventQueue.push([el, "value"], [el, "checked"]);

    render();
    runFrame();

    expect(events).toHaveLength(2);
    expect(events[0]).not.toBe(events[1]);
  });

  it("starts SSE when SSE work is pending", () => {
    mocks.needsSse = true;

    render();
    runFrame();

    expect(getNeedsSse()).toBe(false);
    expect(clearNeedsSse).toHaveBeenCalledOnce();
    expect(mocks.start).toHaveBeenCalledOnce();
  });

  it("does not start SSE when no SSE work is pending", () => {
    render();
    runFrame();

    expect(clearNeedsSse).not.toHaveBeenCalled();
    expect(mocks.start).not.toHaveBeenCalled();
  });

  it("restores focus when a focus element is pending", () => {
    const el = createElement();
    mocks.focusElement = el;

    render();
    runFrame();

    expect(getFocusElement()).toBeUndefined();
    expect(clearFocusElement).toHaveBeenCalledOnce();
    expect(mocks.attemptFocus).toHaveBeenCalledWith(el);
  });

  it("does not attempt focus when no focus element is pending", () => {
    render();
    runFrame();

    expect(clearFocusElement).not.toHaveBeenCalled();
    expect(mocks.attemptFocus).not.toHaveBeenCalled();
  });

  it("processes queues in the expected order", () => {
    const reset = createElement() as Element & { reset: () => void };
    reset.reset = vi.fn();

    const scroll = createElement();
    const discover = createElement();

    mocks.resetQueue.push(reset);
    mocks.renderQueue.push({ el: createElement(), results: [] });
    mocks.broadcastQueue.push({ actions: [], results: [] });
    mocks.stateDirty = true;
    mocks.refDirty = true;
    mocks.scrollQueue.push(scroll);
    mocks.discoverQueue.push(discover);
    mocks.needsSse = true;
    mocks.focusElement = createElement();

    render();
    runFrame();

    // @ts-ignore
    expect(reset.reset.mock.invocationCallOrder[0]).toBeLessThan(
      mocks.renderBatch.mock.invocationCallOrder[0]!,
    );
    expect(mocks.startTransition.mock.invocationCallOrder[0]).toBeLessThan(
      mocks.resolveStateActions.mock.invocationCallOrder[0]!,
    );
    expect(mocks.syncReferences.mock.invocationCallOrder[0]).toBeLessThan(
      mocks.performScroll.mock.invocationCallOrder[0]!,
    );
    expect(mocks.performScroll.mock.invocationCallOrder[0]).toBeLessThan(
      mocks.start.mock.invocationCallOrder[0]!,
    );
    expect(mocks.start.mock.invocationCallOrder[0]).toBeLessThan(
      mocks.attemptFocus.mock.invocationCallOrder[0]!,
    );
  });
});
