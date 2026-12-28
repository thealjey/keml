import { afterEach, describe, expect, it, vi } from "vitest";

import { delegateEvent } from "./delegateEvent.mts";

describe("delegateEvent", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("registers the listener on document in capture mode", () => {
    const listener = vi.fn();
    const addEventListener = vi.spyOn(document, "addEventListener");

    delegateEvent("click", listener);

    expect(addEventListener).toHaveBeenCalledWith("click", listener, true);
  });

  it("does not register the same listener twice for the same event", () => {
    const listener = vi.fn();
    const addEventListener = vi.spyOn(document, "addEventListener");

    delegateEvent("input", listener);
    delegateEvent("input", listener);

    expect(addEventListener).toHaveBeenCalledTimes(1);
  });

  it("registers one listener for each distinct event type", () => {
    const listener = vi.fn();
    const addEventListener = vi.spyOn(document, "addEventListener");

    delegateEvent("change", listener);
    delegateEvent("input", listener);

    expect(addEventListener).toHaveBeenCalledTimes(2);
    expect(addEventListener).toHaveBeenNthCalledWith(
      1,
      "change",
      listener,
      true,
    );
    expect(addEventListener).toHaveBeenNthCalledWith(
      2,
      "input",
      listener,
      true,
    );
  });

  it("registers different listeners independently for the same event", () => {
    const first = vi.fn();
    const second = vi.fn();
    const addEventListener = vi.spyOn(document, "addEventListener");

    delegateEvent("click", first);
    delegateEvent("click", second);

    expect(addEventListener).toHaveBeenCalledTimes(2);
    expect(addEventListener).toHaveBeenCalledWith("click", first, true);
    expect(addEventListener).toHaveBeenCalledWith("click", second, true);
  });
});
