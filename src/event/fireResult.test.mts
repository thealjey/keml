import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  failureEvent: {} as Event,
  resultEvent: {} as Event,
  successEvent: {} as Event,
  timeoutEvent: {} as Event,
}));

vi.mock("../data.mts", () => mocks);

import { fireResult } from "./fireResult.mts";

describe("fireResult", () => {
  const el = { dispatchEvent: vi.fn() };

  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("dispatches success followed by result when the operation succeeds", () => {
    fireResult({ el, isFailure: false, isTimeout: false } as any);

    expect(el.dispatchEvent.mock.calls).toEqual([
      [mocks.successEvent],
      [mocks.resultEvent],
    ]);
  });

  it("dispatches failure followed by result when the operation fails", () => {
    fireResult({ el, isFailure: true, isTimeout: false } as any);

    expect(el.dispatchEvent.mock.calls).toEqual([
      [mocks.failureEvent],
      [mocks.resultEvent],
    ]);
  });

  it("dispatches failure, timeout and result when the operation times out", () => {
    fireResult({ el, isFailure: true, isTimeout: true } as any);

    expect(el.dispatchEvent.mock.calls).toEqual([
      [mocks.failureEvent],
      [mocks.timeoutEvent],
      [mocks.resultEvent],
    ]);
  });

  it("does not dispatch timeout when the operation succeeds", () => {
    fireResult({ el, isFailure: false, isTimeout: true } as any);

    expect(el.dispatchEvent.mock.calls).toEqual([
      [mocks.successEvent],
      [mocks.resultEvent],
    ]);
  });
});
