import { describe, expect, it, vi } from "vitest";
import { noop } from "./noop.mts";

describe("noop", () => {
  it("returns undefined", () => {
    expect(noop()).toBeUndefined();
  });

  it("does not invoke or modify anything", () => {
    const callback = vi.fn();

    // @ts-ignore
    noop(callback);

    expect(callback).not.toHaveBeenCalled();
  });
});
