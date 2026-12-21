import { describe, expect, it } from "vitest";
import { clearRefDirty, isRefDirty } from "../data.mts";
import { onResize } from "./resizeObserver.mts";

describe("onResize", () => {
  it("stores entries with a nonzero width", () => {
    const target = document.createElement("div");
    const entry = {
      target,
      contentRect: { width: 100, height: 0 },
    } as any as ResizeObserverEntry;
    clearRefDirty();

    onResize([entry]);

    expect(target.sizeEntry).toBe(entry);
    expect(isRefDirty()).toBe(true);
  });

  it("stores entries with a nonzero height", () => {
    const target = document.createElement("div");
    const entry = {
      target,
      contentRect: { width: 0, height: 50 },
    } as any as ResizeObserverEntry;
    clearRefDirty();

    onResize([entry]);

    expect(target.sizeEntry).toBe(entry);
    expect(isRefDirty()).toBe(true);
  });

  it("stores zero-sized entries when the target has an offset parent", () => {
    const target = document.createElement("div");
    Object.defineProperty(target, "offsetParent", {
      value: document.createElement("div"),
    });
    const entry = {
      target,
      contentRect: { width: 0, height: 0 },
    } as any as ResizeObserverEntry;
    clearRefDirty();

    onResize([entry]);

    expect(target.sizeEntry).toBe(entry);
    expect(isRefDirty()).toBe(true);
  });

  it("ignores zero-sized entries without an offset parent", () => {
    const target = document.createElement("div");
    const entry = {
      target,
      contentRect: { width: 0, height: 0 },
    } as any as ResizeObserverEntry;
    clearRefDirty();

    onResize([entry]);

    expect(target.sizeEntry).toBeUndefined();
    expect(isRefDirty()).toBe(false);
  });
});
