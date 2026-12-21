import { describe, expect, it, vi } from "vitest";
import {
  failureEvent,
  resultEvent,
  successEvent,
  timeoutEvent,
} from "../data.mts";
import { fireResult } from "./fireResult.mts";

describe("fireResult", () => {
  it("dispatches success and result events", () => {
    const el = document.createElement("div");
    const listener = vi.fn();

    el.addEventListener("success", listener);
    el.addEventListener("result", listener);

    fireResult({
      el,
      isFailure: false,
      isTimeout: false,
    } as any as RenderPayload);

    expect(listener.mock.calls).toEqual([[successEvent], [resultEvent]]);
  });

  it("dispatches failure and result events", () => {
    const el = document.createElement("div");
    const listener = vi.fn();

    el.addEventListener("failure", listener);
    el.addEventListener("result", listener);

    fireResult({
      el,
      isFailure: true,
      isTimeout: false,
    } as any as RenderPayload);

    expect(listener.mock.calls).toEqual([[failureEvent], [resultEvent]]);
  });

  it("dispatches timeout after failure when timed out", () => {
    const el = document.createElement("div");
    const listener = vi.fn();

    el.addEventListener("failure", listener);
    el.addEventListener("timeout", listener);
    el.addEventListener("result", listener);

    fireResult({
      el,
      isFailure: true,
      isTimeout: true,
    } as any as RenderPayload);

    expect(listener.mock.calls).toEqual([
      [failureEvent],
      [timeoutEvent],
      [resultEvent],
    ]);
  });
});
