import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  concealEvent: {} as Event,
  revealEvent: {} as Event,
  markStateDirty: vi.fn(),
}));

vi.mock("../data.mts", () => ({
  concealEvent: mocks.concealEvent,
  revealEvent: mocks.revealEvent,
  markStateDirty: mocks.markStateDirty,
}));

vi.mock("../util/call.mts", () => ({ forEach: vi.fn() }));

import { onIntersection } from "./intersectionObserver.mts";

describe("onIntersection", () => {
  let el: {
    isIntersecting: boolean;
    observedIntersection: boolean;
    dispatchEvent: ReturnType<typeof vi.fn>;
  };

  beforeEach(() => {
    el = {
      isIntersecting: false,
      observedIntersection: false,
      dispatchEvent: vi.fn(),
    };

    mocks.markStateDirty.mockClear();
  });

  it("dispatches reveal and records the intersection", () => {
    onIntersection({
      target: el as unknown as Element,
      isIntersecting: true,
    } as IntersectionObserverEntry);

    expect(el.isIntersecting).toBe(true);
    expect(el.observedIntersection).toBe(true);
    expect(el.dispatchEvent).toHaveBeenCalledExactlyOnceWith(mocks.revealEvent);
    expect(mocks.markStateDirty).toHaveBeenCalledExactlyOnceWith();
  });

  it("dispatches conceal when leaving a previously observed intersection", () => {
    el.observedIntersection = true;

    onIntersection({
      target: el as unknown as Element,
      isIntersecting: false,
    } as IntersectionObserverEntry);

    expect(el.isIntersecting).toBe(false);
    expect(el.observedIntersection).toBe(true);
    expect(el.dispatchEvent).toHaveBeenCalledExactlyOnceWith(
      mocks.concealEvent,
    );
    expect(mocks.markStateDirty).toHaveBeenCalledExactlyOnceWith();
  });

  it("does not dispatch conceal when leaving an unobserved intersection", () => {
    onIntersection({
      target: el as unknown as Element,
      isIntersecting: false,
    } as IntersectionObserverEntry);

    expect(el.isIntersecting).toBe(false);
    expect(el.observedIntersection).toBe(false);
    expect(el.dispatchEvent).not.toHaveBeenCalled();
    expect(mocks.markStateDirty).toHaveBeenCalledExactlyOnceWith();
  });
});
