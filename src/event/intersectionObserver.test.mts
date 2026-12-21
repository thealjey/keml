import { describe, expect, it, vi } from "vitest";
import {
  clearStateDirty,
  concealEvent,
  isStateDirty,
  revealEvent,
} from "../data.mts";
import { onIntersection } from "./intersectionObserver.mts";

describe("onIntersection", () => {
  it("marks an intersecting target and dispatches reveal", () => {
    const target = document.createElement("div");
    const listener = vi.fn();
    target.addEventListener("reveal", listener);
    clearStateDirty();

    onIntersection({
      target,
      isIntersecting: true,
    } as any as IntersectionObserverEntry);

    expect(target.isIntersecting).toBe(true);
    expect(target.observedIntersection).toBe(true);
    expect(listener).toHaveBeenCalledExactlyOnceWith(revealEvent);
    expect(isStateDirty()).toBe(true);
  });

  it("dispatches conceal when a previously observed target stops intersecting", () => {
    const target = document.createElement("div");
    target.observedIntersection = true;
    const listener = vi.fn();
    target.addEventListener("conceal", listener);
    clearStateDirty();

    onIntersection({
      target,
      isIntersecting: false,
    } as any as IntersectionObserverEntry);

    expect(target.isIntersecting).toBe(false);
    expect(listener).toHaveBeenCalledExactlyOnceWith(concealEvent);
    expect(isStateDirty()).toBe(true);
  });

  it("doesn't dispatch conceal when the target was never observed", () => {
    const target = document.createElement("div");
    const listener = vi.fn();
    target.addEventListener("conceal", listener);
    clearStateDirty();

    onIntersection({
      target,
      isIntersecting: false,
    } as any as IntersectionObserverEntry);

    expect(target.isIntersecting).toBe(false);
    expect(listener).not.toHaveBeenCalled();
    expect(isStateDirty()).toBe(true);
  });
});
