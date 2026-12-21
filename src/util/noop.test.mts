import { describe, expect, it } from "vitest";
import { noop } from "./noop.mts";

describe("noop", () => {
  it("returns undefined", () => {
    expect(noop()).toBeUndefined();
  });
});
