import { describe, expect, it, vi } from "vitest";
import { matchesObject } from "./matchesObject.mts";

describe("matchesObject", () => {
  it("evaluates an expression against the supplied scope", () => {
    expect(matchesObject("value === 42", { value: 42 })).toBe(true);
    expect(matchesObject("value === 42", { value: 10 })).toBe(false);
  });

  it("supports accessing nested scope properties", () => {
    expect(
      matchesObject("user.name === 'Ada'", { user: { name: "Ada" } }),
    ).toBe(true);
  });

  it("rejects function calls", () => {
    expect(matchesObject("value.toString()", { value: 42 })).toBeUndefined();
  });

  it("rejects assignments", () => {
    const scope = { value: 1 };

    expect(matchesObject("value = 2", scope)).toBeUndefined();
    expect(scope.value).toBe(1);
  });

  it("allows equality and comparison operators", () => {
    expect(matchesObject("value == 42", { value: 42 })).toBe(true);
    expect(matchesObject("value === 42", { value: 42 })).toBe(true);
    expect(matchesObject("value >= 40", { value: 42 })).toBe(true);
    expect(matchesObject("value !== 10", { value: 42 })).toBe(true);
  });

  it("returns undefined when the expression cannot be evaluated", () => {
    expect(matchesObject("missing.value", {})).toBeUndefined();
    expect(matchesObject("(", {})).toBeUndefined();
  });

  it("caches compiled matchers by expression", () => {
    const construct = vi.spyOn(globalThis, "Function");
    const pattern = `value === ${Math.random()}`;

    matchesObject(pattern, { value: 1 });
    matchesObject(pattern, { value: 2 });

    expect(construct).toHaveBeenCalledTimes(1);
    construct.mockRestore();
  });
});
