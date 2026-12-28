import { describe, expect, it } from "vitest";
import { notNil } from "./notNil.mts";

describe("notNil", () => {
  it("returns false for null and undefined", () => {
    expect(notNil(null)).toBe(false);
    expect(notNil(undefined)).toBe(false);
  });

  it("returns true for other falsy values", () => {
    expect(notNil(false)).toBe(true);
    expect(notNil(0)).toBe(true);
    expect(notNil("")).toBe(true);
  });

  it("returns true for other values", () => {
    expect(notNil("value")).toBe(true);
    expect(notNil({})).toBe(true);
    expect(notNil([])).toBe(true);
  });
});
