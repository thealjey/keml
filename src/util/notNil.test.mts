import { describe, expect, it } from "vitest";
import { notNil } from "./notNil.mts";

describe("notNil", () => {
  it("returns false for null", () => {
    expect(notNil(null)).toBe(false);
  });

  it("returns false for undefined", () => {
    expect(notNil(undefined)).toBe(false);
  });

  it("returns true for non-nullish values", () => {
    expect(notNil(0)).toBe(true);
  });
});
