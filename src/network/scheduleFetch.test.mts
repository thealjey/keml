import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./executeFetch.mts", () => ({ executeFetch: vi.fn() }));

import { executeFetch } from "./executeFetch.mts";
import { scheduleFetch } from "./scheduleFetch.mts";

describe("scheduleFetch", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.mocked(executeFetch).mockClear();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("debounces execution by resetting the pending delay", () => {
    const el = document.createElement("div");
    el.setAttribute("debounce", "100");

    const previous = setTimeout(() => {}, 200);
    el.timeoutId = previous;

    scheduleFetch(el);

    const scheduled = el.timeoutId;

    expect(scheduled).not.toBe(previous);
    expect(vi.getTimerCount()).toBe(1);

    vi.advanceTimersByTime(99);
    expect(executeFetch).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);
    expect(executeFetch).toHaveBeenCalledOnce();
    expect(executeFetch).toHaveBeenCalledWith(el);
  });

  it("throttles execution when no delay is pending", () => {
    const el = document.createElement("div");
    el.setAttribute("throttle", "100");

    scheduleFetch(el);

    const scheduled = el.timeoutId;

    expect(scheduled).toBeDefined();

    vi.advanceTimersByTime(100);

    expect(executeFetch).toHaveBeenCalledOnce();
    expect(executeFetch).toHaveBeenCalledWith(el);
  });

  it("does not schedule another throttle while a delay is pending", () => {
    const el = document.createElement("div");
    el.setAttribute("throttle", "100");

    const previous = setTimeout(() => {}, 200);
    el.timeoutId = previous;

    scheduleFetch(el);

    expect(el.timeoutId).toBe(previous);
    expect(vi.getTimerCount()).toBe(1);
  });

  it("executes immediately when neither debounce nor throttle is configured", () => {
    const el = document.createElement("div");

    scheduleFetch(el);

    expect(executeFetch).toHaveBeenCalledOnce();
    expect(executeFetch).toHaveBeenCalledWith(el);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("prioritizes debounce when both attributes are present", () => {
    const el = document.createElement("div");
    el.setAttribute("debounce", "100");
    el.setAttribute("throttle", "200");

    scheduleFetch(el);

    expect(vi.getTimerCount()).toBe(1);

    vi.advanceTimersByTime(100);

    expect(executeFetch).toHaveBeenCalledOnce();
    expect(executeFetch).toHaveBeenCalledWith(el);
  });
});
