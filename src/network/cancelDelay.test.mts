import { afterEach, describe, expect, it, vi } from "vitest";

import { cancelDelay } from "./cancelDelay.mts";

describe("cancelDelay", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("clears the timeout and resets timeoutId", () => {
    vi.useFakeTimers();

    const el = { timeoutId: setTimeout(() => {}, 1000) } as unknown as Element;

    cancelDelay(el);

    expect(vi.getTimerCount()).toBe(0);
    expect(el.timeoutId).toBeUndefined();
  });

  it("resets timeoutId when no timeout exists", () => {
    const el = { timeoutId: undefined } as unknown as Element;

    cancelDelay(el);

    expect(el.timeoutId).toBeUndefined();
  });
});
