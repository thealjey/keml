import { describe, expect, it } from "vitest";
import { matchesName } from "./matchesName.mts";

describe("matchesName", () => {
  it("matches when no matcher is provided", () => {
    expect(matchesName.call("foo")).toBe(true);
  });

  it("matches identical strings", () => {
    expect(matchesName.call("foo", "foo")).toBe(true);
  });

  it("rejects different strings", () => {
    expect(matchesName.call("foo", "bar")).toBe(false);
  });

  it("matches regular expressions", () => {
    expect(matchesName.call("foobar", /^foo/)).toBe(true);
  });

  it("rejects non-matching regular expressions", () => {
    expect(matchesName.call("bar", /^foo/)).toBe(false);
  });

  it("matches when an array contains a matching entry", () => {
    expect(matchesName.call("foo", ["bar", "foo"])).toBe(true);
  });

  it("rejects arrays without a matching entry", () => {
    expect(matchesName.call("foo", ["bar", "baz"])).toBe(false);
  });

  it("rejects empty arrays", () => {
    expect(matchesName.call("foo", [])).toBe(false);
  });

  it("supports nested matcher arrays", () => {
    expect(matchesName.call("foo", [["bar"], ["foo"]])).toBe(true);
  });

  it("matches empty strings", () => {
    expect(matchesName.call("", "")).toBe(true);
  });
});
