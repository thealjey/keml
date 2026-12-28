import { describe, expect, it } from "vitest";

import { hasToken } from "./hasToken.mts";

describe("hasToken", () => {
  it("matches an exact string", () => {
    expect(hasToken("click", "click")).toBe(true);
  });

  it("matches a token at the beginning", () => {
    expect(hasToken("click input change", "click")).toBe(true);
  });

  it("matches a token in the middle", () => {
    expect(hasToken("click input change", "input")).toBe(true);
  });

  it("matches a token at the end", () => {
    expect(hasToken("click input change", "change")).toBe(true);
  });

  it("does not match partial tokens", () => {
    expect(hasToken("click input change", "cli")).toBe(false);
    expect(hasToken("click input change", "put")).toBe(false);
    expect(hasToken("click input change", "change!")).toBe(false);
  });

  it("returns a falsy value for nullish or empty arguments", () => {
    expect(hasToken(null, "click")).toBeFalsy();
    expect(hasToken(undefined, "click")).toBeFalsy();
    expect(hasToken("", "click")).toBeFalsy();
    expect(hasToken("click", null)).toBeFalsy();
    expect(hasToken("click", undefined)).toBeFalsy();
    expect(hasToken("click", "")).toBeFalsy();
  });
});
