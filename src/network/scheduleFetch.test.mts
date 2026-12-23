import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  cancelDelay: vi.fn(),
  executeFetch: vi.fn(),
}));

vi.mock("./cancelDelay.mts", () => ({ cancelDelay: mocks.cancelDelay }));

vi.mock("./executeFetch.mts", () => ({ executeFetch: mocks.executeFetch }));

import { scheduleFetch } from "./scheduleFetch.mts";

describe("scheduleFetch", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.clearAllMocks();

    mocks.cancelDelay.mockImplementation(el => {
      clearTimeout(el.timeoutId);
    });
  });

  afterEach(() => {
    vi.clearAllTimers();
    vi.useRealTimers();
  });

  it("executes immediately without rate-limiting attributes", () => {
    const el = document.createElement("div");
    const submitter = document.createElement("button");

    scheduleFetch(el, submitter);

    expect(mocks.executeFetch).toHaveBeenCalledExactlyOnceWith(el, submitter);
    expect(mocks.cancelDelay).not.toHaveBeenCalled();
  });

  it("debounces execution", () => {
    const el = document.createElement("div");
    el.setAttribute("debounce", "100");

    scheduleFetch(el);

    expect(mocks.cancelDelay).toHaveBeenCalledExactlyOnceWith(el);
    expect(mocks.executeFetch).not.toHaveBeenCalled();

    vi.advanceTimersByTime(99);
    expect(mocks.executeFetch).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);
    expect(mocks.executeFetch).toHaveBeenCalledExactlyOnceWith(el, undefined);
  });

  it("replaces a pending debounced execution", () => {
    const el = document.createElement("div");
    const firstSubmitter = document.createElement("button");
    const secondSubmitter = document.createElement("button");

    el.setAttribute("debounce", "100");

    scheduleFetch(el, firstSubmitter);
    scheduleFetch(el, secondSubmitter);

    expect(mocks.cancelDelay).toHaveBeenCalledTimes(2);

    vi.advanceTimersByTime(100);

    expect(mocks.executeFetch).toHaveBeenCalledExactlyOnceWith(
      el,
      secondSubmitter,
    );
  });

  it("throttles execution", () => {
    const el = document.createElement("div");
    const submitter = document.createElement("button");

    el.setAttribute("throttle", "100");

    scheduleFetch(el, submitter);

    expect(mocks.executeFetch).not.toHaveBeenCalled();
    expect(el.timeoutId).toBeDefined();

    vi.advanceTimersByTime(100);

    expect(mocks.executeFetch).toHaveBeenCalledExactlyOnceWith(el, submitter);
  });

  it("does not replace a pending throttled execution", () => {
    const el = document.createElement("div");
    const firstSubmitter = document.createElement("button");
    const secondSubmitter = document.createElement("button");

    el.setAttribute("throttle", "100");

    scheduleFetch(el, firstSubmitter);
    const timeoutId = el.timeoutId;

    scheduleFetch(el, secondSubmitter);

    expect(el.timeoutId).toBe(timeoutId);

    vi.advanceTimersByTime(100);

    expect(mocks.executeFetch).toHaveBeenCalledExactlyOnceWith(
      el,
      firstSubmitter,
    );
  });

  it("prefers debounce when both attributes are present", () => {
    const el = document.createElement("div");

    el.setAttribute("debounce", "100");
    el.setAttribute("throttle", "200");

    scheduleFetch(el);

    expect(mocks.cancelDelay).toHaveBeenCalledExactlyOnceWith(el);

    vi.advanceTimersByTime(100);

    expect(mocks.executeFetch).toHaveBeenCalledExactlyOnceWith(el, undefined);
  });
});
