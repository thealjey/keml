import { describe, expect, it } from "vitest";
import { matchesNameField } from "./matchesNameField.mts";

describe("matchesNameField", () => {
  it("matches equal values", () => {
    expect(matchesNameField.call("foo", { name: "foo" })).toBe(true);
  });

  it("does not match different values", () => {
    expect(matchesNameField.call("foo", { name: "bar" })).toBe(false);
  });

  it("uses strict equality", () => {
    expect(matchesNameField.call(1, { name: "1" })).toBe(false);
  });
});
