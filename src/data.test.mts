import { describe, expect, it } from "vitest";
import {
  attrEventQueue,
  clearFocusElement,
  clearNeedsSse,
  clearRefDirty,
  clearStateDirty,
  clearTransitioning,
  getFocusElement,
  getNeedsSse,
  getOnEvent,
  getTransitioning,
  isRefDirty,
  isStateDirty,
  markRefDirty,
  markStateDirty,
  markStateRefDirty,
  pushAttrEvent,
  setFocusElement,
  setNeedsSse,
  setOnEvent,
  setTransitioning,
} from "./data.mts";

describe("data", () => {
  it("tracks state dirtiness", () => {
    clearStateDirty();
    expect(isStateDirty()).toBe(false);

    markStateDirty();
    expect(isStateDirty()).toBe(true);

    clearStateDirty();
    expect(isStateDirty()).toBe(false);
  });

  it("tracks reference dirtiness", () => {
    clearRefDirty();
    expect(isRefDirty()).toBe(false);

    markRefDirty();
    expect(isRefDirty()).toBe(true);

    clearRefDirty();
    expect(isRefDirty()).toBe(false);
  });

  it("marks state and reference dirty together", () => {
    clearStateDirty();
    clearRefDirty();

    markStateRefDirty();

    expect(isStateDirty()).toBe(true);
    expect(isRefDirty()).toBe(true);
  });

  it("stores and clears the focused element", () => {
    clearFocusElement();
    const el = document.createElement("div");

    setFocusElement(el);
    expect(getFocusElement()).toBe(el);

    clearFocusElement();
    expect(getFocusElement()).toBeUndefined();
  });

  it("tracks whether SSE is needed", () => {
    clearNeedsSse();
    expect(getNeedsSse()).toBe(false);

    setNeedsSse();
    expect(getNeedsSse()).toBe(true);

    clearNeedsSse();
    expect(getNeedsSse()).toBe(false);
  });

  it("tracks transitioning state", () => {
    clearTransitioning();
    expect(getTransitioning()).toBe(false);

    setTransitioning();
    expect(getTransitioning()).toBe(true);

    clearTransitioning();
    expect(getTransitioning()).toBe(false);
  });

  it("stores the event listener", () => {
    const listener = () => {};

    setOnEvent(listener);
    expect(getOnEvent()).toBe(listener);
  });

  it("queues attribute events", () => {
    attrEventQueue.length = 0;
    const el = document.createElement("div");

    pushAttrEvent(el, "hidden");

    expect(attrEventQueue).toEqual([[el, "hidden"]]);
  });
});
