import { describe, expect, it } from "vitest";
import { splitMatch } from "./splitMatch.mts";

describe("splitMatch", () => {
  it("splits the string correctly", () => {
    const value = "hello;world";
    const match = /;/.exec(value)!;
    const [left, right] = splitMatch(match, value);

    expect(left).toBe("hello");
    expect(right).toBe("world");
  });
});
