import { describe, expect, it, vi } from "vitest";
import { unary } from "./unary.mts";

describe("unary", () => {
  it("keeps only the first parameter", () => {
    const fn = vi.fn();
    // @ts-expect-error
    unary(fn)(1, "a", true);
    expect(fn).toHaveBeenCalledWith(1);
  });
});
