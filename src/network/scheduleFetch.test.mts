import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { mocks } = vi.hoisted(() => ({
  mocks: { attribute: vi.fn(), cancelDelay: vi.fn(), executeFetch: vi.fn() },
}));

vi.mock("../util/attribute.mts", () => ({ attribute: mocks.attribute }));

vi.mock("./cancelDelay.mts", () => ({ cancelDelay: mocks.cancelDelay }));

vi.mock("./executeFetch.mts", () => ({ executeFetch: mocks.executeFetch }));

import { scheduleFetch } from "./scheduleFetch.mts";

describe("scheduleFetch", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    mocks.attribute.mockReset();
    mocks.cancelDelay.mockReset();
    mocks.executeFetch.mockReset();
    mocks.attribute.mockReturnValue(undefined);
  });

  afterEach(() => {
    vi.clearAllTimers();
    vi.useRealTimers();
  });

  it("executes the fetch immediately when neither attribute exists", () => {
    const el = document.createElement("form");
    const submitter = document.createElement("button");

    scheduleFetch(el, submitter);

    expect(mocks.attribute).toHaveBeenNthCalledWith(1, el, "debounce");
    expect(mocks.attribute).toHaveBeenNthCalledWith(2, el, "throttle");
    expect(mocks.cancelDelay).not.toHaveBeenCalled();
    expect(mocks.executeFetch).toHaveBeenCalledOnce();
    expect(mocks.executeFetch).toHaveBeenCalledWith(el, submitter);
    expect(el.timeoutId).toBeUndefined();
    expect(vi.getTimerCount()).toBe(0);
  });

  it("schedules execution after the debounce delay", () => {
    const el = document.createElement("form");
    const submitter = document.createElement("button");
    mocks.attribute.mockImplementation((_el, name) =>
      name === "debounce" ? { value: "100" } : undefined,
    );

    scheduleFetch(el, submitter);

    expect(mocks.cancelDelay).toHaveBeenCalledOnce();
    expect(mocks.cancelDelay).toHaveBeenCalledWith(el);
    expect(mocks.executeFetch).not.toHaveBeenCalled();
    expect(el.timeoutId).toBeDefined();
    expect(vi.getTimerCount()).toBe(1);

    vi.advanceTimersByTime(99);
    expect(mocks.executeFetch).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);
    expect(mocks.executeFetch).toHaveBeenCalledOnce();
    expect(mocks.executeFetch).toHaveBeenCalledWith(el, submitter);
  });

  it("converts the debounce value to a number", () => {
    const el = document.createElement("form");
    mocks.attribute.mockImplementation((_el, name) =>
      name === "debounce" ? { value: "25" } : undefined,
    );

    scheduleFetch(el);

    vi.advanceTimersByTime(24);
    expect(mocks.executeFetch).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);
    expect(mocks.executeFetch).toHaveBeenCalledWith(el, undefined);
  });

  it("schedules throttled execution when no timeout is pending", () => {
    const el = document.createElement("form");
    const submitter = document.createElement("button");
    mocks.attribute.mockImplementation((_el, name) =>
      name === "throttle" ? { value: "100" } : undefined,
    );

    scheduleFetch(el, submitter);

    expect(mocks.cancelDelay).not.toHaveBeenCalled();
    expect(mocks.executeFetch).not.toHaveBeenCalled();
    expect(el.timeoutId).toBeDefined();
    expect(vi.getTimerCount()).toBe(1);

    vi.advanceTimersByTime(99);
    expect(mocks.executeFetch).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);
    expect(mocks.executeFetch).toHaveBeenCalledOnce();
    expect(mocks.executeFetch).toHaveBeenCalledWith(el, submitter);
  });

  it("does not schedule another throttled execution when a timeout is pending", () => {
    const el = document.createElement("form");
    const existingTimeout = setTimeout(() => {}, 500);
    el.timeoutId = existingTimeout;

    mocks.attribute.mockImplementation((_el, name) =>
      name === "throttle" ? { value: "100" } : undefined,
    );

    scheduleFetch(el);

    expect(el.timeoutId).toBe(existingTimeout);
    expect(mocks.cancelDelay).not.toHaveBeenCalled();
    expect(mocks.executeFetch).not.toHaveBeenCalled();
    expect(vi.getTimerCount()).toBe(1);
  });

  it("prefers debounce when both attributes exist", () => {
    const el = document.createElement("form");
    mocks.attribute.mockImplementation((_el, name) => {
      if (name === "debounce") return { value: "100" };
      if (name === "throttle") return { value: "200" };
      return undefined;
    });

    scheduleFetch(el);

    expect(mocks.attribute).toHaveBeenCalledTimes(1);
    expect(mocks.attribute).toHaveBeenCalledWith(el, "debounce");
    expect(mocks.cancelDelay).toHaveBeenCalledOnce();
    expect(mocks.executeFetch).not.toHaveBeenCalled();
    expect(vi.getTimerCount()).toBe(1);

    vi.advanceTimersByTime(100);
    expect(mocks.executeFetch).toHaveBeenCalledOnce();
  });

  it("passes null submitters through to scheduled execution", () => {
    const el = document.createElement("form");
    mocks.attribute.mockImplementation((_el, name) =>
      name === "throttle" ? { value: "10" } : undefined,
    );

    scheduleFetch(el, null);

    vi.advanceTimersByTime(10);

    expect(mocks.executeFetch).toHaveBeenCalledWith(el, null);
  });
});
