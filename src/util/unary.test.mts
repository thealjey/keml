import { describe, expect, it, vi } from "vitest";
import { unary } from "./unary.mts";

describe("unary", () => {
  it("forwards one argument and returns the function result", () => {
    const fn = vi.fn((value: number) => value * 2);
    const wrapped = unary(fn);

    expect(wrapped(21)).toBe(42);
    expect(fn).toHaveBeenCalledOnce();
    expect(fn).toHaveBeenCalledWith(21);
  });

  it("forwards undefined when called without an argument", () => {
    const fn = vi.fn((value: undefined) => value);
    const wrapped = unary(fn);

    // @ts-ignore
    expect(wrapped()).toBeUndefined();
    expect(fn).toHaveBeenCalledWith(undefined);
  });

  it("preserves the original function's return value", () => {
    const result = { value: 42 };
    const wrapped = unary(() => result);

    expect(wrapped(undefined)).toBe(result);
  });
});
