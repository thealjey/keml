import { afterEach, describe, expect, it, vi } from "vitest";

import { cancelDelay } from "./cancelDelay.mts";

describe("cancelDelay", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("clears the element's scheduled timeout and resets timeoutId", () => {
    vi.useFakeTimers();

    const callback = vi.fn();
    const timeoutId = setTimeout(callback, 1000);
    const el = { timeoutId } as unknown as Element;

    cancelDelay(el);

    expect(el.timeoutId).toBeUndefined();
    expect(vi.getTimerCount()).toBe(0);

    vi.advanceTimersByTime(1000);

    expect(callback).not.toHaveBeenCalled();
  });

  it("resets timeoutId when no timeout is scheduled", () => {
    const el = { timeoutId: undefined } as unknown as Element;

    expect(() => cancelDelay(el)).not.toThrow();
    expect(el.timeoutId).toBeUndefined();
  });
});
