import { describe, expect, it } from "vitest";

import { isTruthyEl } from "./isTruthyEl.mts";

describe("isTruthyEl", () => {
  it("checks checkbox and radio controls using checked", () => {
    expect(isTruthyEl({ type: "checkbox", checked: true })).toBe(true);
    expect(isTruthyEl({ type: "radio", checked: false })).toBe(false);
  });

  it("checks file inputs using the selected file count", () => {
    expect(isTruthyEl({ type: "file", files: [new File([], "a")] })).toBe(1);
    expect(isTruthyEl({ type: "file", files: [] })).toBe(0);
    expect(isTruthyEl({ type: "file", files: null })).toBeUndefined();
  });

  it("checks image inputs using src", () => {
    expect(isTruthyEl({ type: "image", src: "image.png" })).toBe("image.png");
    expect(isTruthyEl({ type: "image", src: "" })).toBe("");
  });

  it("checks other typed controls using value", () => {
    expect(isTruthyEl({ type: "text", value: "hello" })).toBe("hello");
    expect(isTruthyEl({ type: "text", value: "" })).toBe("");
  });

  it("checks untyped elements using checked, files, or src when present", () => {
    expect(isTruthyEl({ checked: true })).toBe(true);
    expect(isTruthyEl({ files: [new File([], "a")] })).toBe(1);
    expect(isTruthyEl({ src: "image.png" })).toBe("image.png");
  });

  it("falls back to value when no other property is present", () => {
    expect(isTruthyEl({ value: "hello" })).toBe("hello");
    expect(isTruthyEl({ value: "" })).toBe("");
  });
});
