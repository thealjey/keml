import { describe, expect, it } from "vitest";
import { hasToken } from "./hasToken.mts";

describe("hasToken", () => {
  it("matches an exact string", () => {
    expect(hasToken("foo", "foo")).toBe(true);
  });

  it("matches a token at the beginning", () => {
    expect(hasToken("foo bar", "foo")).toBe(true);
  });

  it("matches a token at the end", () => {
    expect(hasToken("bar foo", "foo")).toBe(true);
  });

  it("matches a token in the middle", () => {
    expect(hasToken("bar foo baz", "foo")).toBe(true);
  });

  it("rejects partial matches", () => {
    expect(hasToken("foobar", "foo")).toBe(false);
  });

  it("rejects matches without token boundaries", () => {
    expect(hasToken("foobar baz", "bar")).toBe(false);
  });

  it("returns null for a null haystack", () => {
    expect(hasToken(null, "foo")).toBeNull();
  });

  it("returns undefined for an undefined haystack", () => {
    expect(hasToken(undefined, "foo")).toBeUndefined();
  });

  it("returns null for a null needle", () => {
    expect(hasToken("foo", null)).toBeNull();
  });

  it("returns undefined for an undefined needle", () => {
    expect(hasToken("foo", undefined)).toBeUndefined();
  });

  it("returns an empty string for an empty haystack", () => {
    expect(hasToken("", "foo")).toBe("");
  });

  it("returns an empty string for an empty needle", () => {
    expect(hasToken("foo", "")).toBe("");
  });
});
