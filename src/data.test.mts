import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  MutationType,
  abortElements,
  attrEventQueue,
  broadcastQueue,
  cancelElements,
  clearFocusElement,
  clearNeedsSse,
  clearRefDirty,
  clearStateDirty,
  clearTransitioning,
  concealEvent,
  createBroadcastChannel,
  discoverEvent,
  discoverQueue,
  dropCompleteEvent,
  failureEvent,
  fetchElements,
  getBroadcastChannel,
  getFocusElement,
  getNeedsSse,
  getOnDragEnter,
  getOnDragStart,
  getOnEvent,
  getTransitioning,
  ifColonElements,
  ifElements,
  isRefDirty,
  isStateDirty,
  linkElements,
  markRefDirty,
  markStateDirty,
  markStateRefDirty,
  navigateElements,
  navigateEvent,
  onNavigateElements,
  pushAttrEvent,
  refElements,
  renderElements,
  renderQueue,
  resetElements,
  resetQueue,
  resultEvent,
  revealEvent,
  scrollElements,
  scrollQueue,
  setFocusElement,
  setNeedsSse,
  setOnDragEnter,
  setOnDragStart,
  setOnEvent,
  setTransitioning,
  sseElements,
  successEvent,
  timeoutEvent,
} from "./data.mts";

const sets = [
  abortElements,
  cancelElements,
  fetchElements,
  ifColonElements,
  ifElements,
  linkElements,
  navigateElements,
  onNavigateElements,
  refElements,
  renderElements,
  resetElements,
  scrollElements,
  sseElements,
];

const queues = [
  attrEventQueue,
  discoverQueue,
  renderQueue,
  resetQueue,
  scrollQueue,
];

describe("data", () => {
  beforeEach(() => {
    for (const collection of sets) collection.clear();
    for (const queue of queues) queue.length = 0;

    clearStateDirty();
    clearRefDirty();
    clearFocusElement();
    clearNeedsSse();
    clearTransitioning();
  });

  it("exports the mutation type flags", () => {
    expect([
      MutationType.ADDED,
      MutationType.ADDED_ATTR,
      MutationType.ADDED_NODE,
      MutationType.REMOVED,
      MutationType.REMOVED_ATTR,
      MutationType.REMOVED_NODE,
      MutationType.CHANGED,
      MutationType.SERIALIZE,
      MutationType.FORM_TRANSFER_ITEMS,
    ]).toEqual([1, 2, 4, 8, 16, 32, 64, 128, 256]);
  });

  it("provides independent element sets", () => {
    const el = document.createElement("div");

    abortElements.add(el);

    expect(abortElements.has(el)).toBe(true);
    expect(sets.slice(1).every(set => !set.has(el))).toBe(true);
  });

  it("provides independent queues", () => {
    const el = document.createElement("div");

    discoverQueue.push(el);

    expect(discoverQueue).toEqual([el]);
    expect(
      queues
        .filter(queue => queue !== discoverQueue)
        .every(queue => queue.length === 0),
    ).toBe(true);
  });

  it("exports events with their corresponding names", () => {
    expect([
      concealEvent.type,
      discoverEvent.type,
      failureEvent.type,
      navigateEvent.type,
      resultEvent.type,
      revealEvent.type,
      successEvent.type,
      timeoutEvent.type,
      dropCompleteEvent.type,
    ]).toEqual([
      "conceal",
      "discover",
      "failure",
      "navigate",
      "result",
      "reveal",
      "success",
      "timeout",
      "dropcomplete",
    ]);
  });

  it("marks and clears state and reference dirtiness independently", () => {
    markStateDirty();

    expect(isStateDirty()).toBe(true);
    expect(isRefDirty()).toBe(false);

    clearStateDirty();
    markRefDirty();

    expect(isStateDirty()).toBe(false);
    expect(isRefDirty()).toBe(true);

    clearRefDirty();

    expect(isRefDirty()).toBe(false);
  });

  it("marks state and references dirty together", () => {
    markStateRefDirty();

    expect(isStateDirty()).toBe(true);
    expect(isRefDirty()).toBe(true);
  });

  it("sets, gets, and clears the focus element", () => {
    const el = document.createElement("input");

    setFocusElement(el);

    expect(getFocusElement()).toBe(el);

    clearFocusElement();

    expect(getFocusElement()).toBeUndefined();
  });

  it("sets, gets, and clears the SSE reconciliation flag", () => {
    setNeedsSse();

    expect(getNeedsSse()).toBe(true);

    clearNeedsSse();

    expect(getNeedsSse()).toBe(false);
  });

  it("sets, gets, and clears the transition flag", () => {
    setTransitioning();

    expect(getTransitioning()).toBe(true);

    clearTransitioning();

    expect(getTransitioning()).toBe(false);
  });

  it("sets and gets the event listener", () => {
    const listener = vi.fn();

    setOnEvent(listener);

    expect(getOnEvent()).toBe(listener);
  });

  it("sets and gets the dragstart listener", () => {
    const listener = vi.fn();

    setOnDragStart(listener);

    expect(getOnDragStart()).toBe(listener);
  });

  it("sets and gets the dragenter listener", () => {
    const listener = vi.fn();

    setOnDragEnter(listener);

    expect(getOnDragEnter()).toBe(listener);
  });

  it("queues attribute events and returns the new queue length", () => {
    const el = document.createElement("div");

    expect(pushAttrEvent(el, "title")).toBe(1);
    expect(pushAttrEvent(el, "class")).toBe(2);
    expect(attrEventQueue).toEqual([
      [el, "title"],
      [el, "class"],
    ]);
  });

  it("creates the shared broadcast channel", () => {
    const channel = new EventTarget();
    const constructor = vi.fn(function (this: EventTarget, name: string) {
      expect(name).toBe("KEML");
      return channel;
    });

    vi.stubGlobal("BroadcastChannel", constructor);

    createBroadcastChannel();

    expect(constructor).toHaveBeenCalledExactlyOnceWith("KEML");
    expect(getBroadcastChannel()).toBe(channel);
  });

  it("queues incoming broadcast messages", () => {
    const channel = new EventTarget();

    vi.stubGlobal(
      "BroadcastChannel",
      vi.fn(function (this: EventTarget) {
        return channel;
      }),
    );

    createBroadcastChannel();

    const data = { actions: "update", results: ["<div>Updated</div>"] };

    channel.dispatchEvent(new MessageEvent("message", { data }));

    expect(broadcastQueue).toEqual([data]);
  });
});
