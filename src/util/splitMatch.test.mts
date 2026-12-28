import { describe, expect, it } from "vitest";
import { splitMatch } from "./splitMatch.mts";

describe("splitMatch", () => {
  it("returns the text before and after the match", () => {
    const match = /: /.exec("Content-Type: text/html")!;

    expect(splitMatch(match, "Content-Type: text/html")).toEqual([
      "Content-Type",
      "text/html",
    ]);
  });

  it("handles a match at the beginning", () => {
    const value = ": text";
    const match = /: /.exec(value)!;

    expect(splitMatch(match, value)).toEqual(["", "text"]);
  });

  it("handles a match at the end", () => {
    const value = "text: ";
    const match = /: /.exec(value)!;

    expect(splitMatch(match, value)).toEqual(["text", ""]);
  });

  it("handles a match spanning the entire string", () => {
    const value = "whole";
    const match = /whole/.exec(value)!;

    expect(splitMatch(match, value)).toEqual(["", ""]);
  });

  it("handles an empty matched portion", () => {
    const value = "abc";
    const match = /(?=b)/.exec(value)!;

    expect(splitMatch(match, value)).toEqual(["a", "bc"]);
  });
});
