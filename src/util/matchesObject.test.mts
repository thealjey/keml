import { describe, expect, it } from "vitest";
import { matchesObject } from "./matchesObject.mts";

describe("matchesObject", () => {
  it("evaluates expressions", () => {
    expect(matchesObject("a + b", { a: 1, b: 2 })).toBe(3);
  });

  it("accesses properties through scope", () => {
    expect(matchesObject("user.name", { user: { name: "John" } })).toBe("John");
  });

  it("reuses compiled matchers", () => {
    expect(matchesObject("a + 1", { a: 1 })).toBe(2);
    expect(matchesObject("a + 1", { a: 2 })).toBe(3);
  });

  it("rejects function calls", () => {
    expect(matchesObject("fn()", { fn: () => true })).toBeUndefined();
  });

  it("rejects assignments", () => {
    expect(matchesObject("a = 1", { a: 0 })).toBeUndefined();
  });

  it("handles invalid expressions", () => {
    expect(matchesObject("a +", { a: 1 })).toBeUndefined();
  });

  it("handles runtime exceptions", () => {
    expect(matchesObject("a.b", { a: null })).toBeUndefined();
  });
});
