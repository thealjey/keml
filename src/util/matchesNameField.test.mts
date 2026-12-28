import { describe, expect, it } from "vitest";
import { matchesNameField } from "./matchesNameField.mts";

describe("matchesNameField", () => {
  it("returns true when the current value equals the object's name", () => {
    expect(matchesNameField.call("title", { name: "title" })).toBe(true);
  });

  it("returns false when the values differ", () => {
    expect(matchesNameField.call("title", { name: "value" })).toBe(false);
  });

  it("compares values without coercion", () => {
    expect(matchesNameField.call(1, { name: "1" })).toBe(false);
    expect(matchesNameField.call(1, { name: 1 })).toBe(true);
  });
});
