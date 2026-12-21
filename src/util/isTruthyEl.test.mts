import { describe, expect, it } from "vitest";
import { isTruthyEl } from "./isTruthyEl.mts";

describe("isTruthyEl", () => {
  it("uses checked for checkboxes", () => {
    expect(isTruthyEl({ type: "checkbox", checked: false })).toBe(false);
  });

  it("uses checked for radio buttons", () => {
    expect(isTruthyEl({ type: "radio", checked: true })).toBe(true);
  });

  it("uses files.length for file inputs", () => {
    expect(isTruthyEl({ type: "file", files: [1, 2] })).toBe(2);
  });

  it("returns undefined when file inputs have no files", () => {
    expect(isTruthyEl({ type: "file" })).toBeUndefined();
  });

  it("uses src for image inputs", () => {
    expect(isTruthyEl({ type: "image", src: "image.png" })).toBe("image.png");
  });

  it("uses value for other typed elements", () => {
    expect(isTruthyEl({ type: "text", checked: true, value: "" })).toBe("");
  });

  it("uses checked when available", () => {
    expect(isTruthyEl({ checked: false, files: [1], src: "image.png" })).toBe(
      false,
    );
  });

  it("uses files.length when checked is absent", () => {
    expect(isTruthyEl({ files: [1, 2], src: "image.png" })).toBe(2);
  });

  it("returns undefined when files are absent", () => {
    expect(isTruthyEl({ files: undefined })).toBeUndefined();
  });

  it("uses src when checked and files are absent", () => {
    expect(isTruthyEl({ src: "image.png" })).toBe("image.png");
  });

  it("falls back to value", () => {
    expect(isTruthyEl({ value: "" })).toBe("");
  });
});
