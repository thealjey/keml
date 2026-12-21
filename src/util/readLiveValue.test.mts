import { describe, expect, it } from "vitest";
import { readLiveValue } from "./readLiveValue.mts";

describe("readLiveValue", () => {
  it("reads width and height from the default borderBoxSize", () => {
    const el = document.createElement("div");
    Object.assign(el, {
      sizeEntry: { borderBoxSize: [{ inlineSize: 100, blockSize: 50 }] },
    });

    expect(readLiveValue(el, "width")).toBe(100);
    expect(readLiveValue(el, "height")).toBe(50);
  });

  it("reads dimensions from the selected measure", () => {
    const el = document.createElement("div");
    el.setAttribute("measure", "contentBoxSize");
    Object.assign(el, {
      sizeEntry: { contentBoxSize: [{ inlineSize: 80, blockSize: 40 }] },
    });

    expect(readLiveValue(el, "width")).toBe(80);
    expect(readLiveValue(el, "height")).toBe(40);
  });

  it("falls back to borderBoxSize for an invalid measure", () => {
    const el = document.createElement("div");
    el.setAttribute("measure", "invalid");
    Object.assign(el, {
      sizeEntry: { borderBoxSize: [{ inlineSize: 100, blockSize: 50 }] },
    });

    expect(readLiveValue(el, "width")).toBe(100);
  });

  it("reads dimensions from contentRect", () => {
    const el = document.createElement("div");
    el.setAttribute("measure", "contentRect");
    Object.assign(el, {
      sizeEntry: { contentRect: { width: 70, height: 30 } },
    });

    expect(readLiveValue(el, "width")).toBe(70);
    expect(readLiveValue(el, "height")).toBe(30);
  });

  it("returns an element property when it exists", () => {
    const el = document.createElement("input");
    el.value = "hello";

    expect(readLiveValue(el, "value")).toBe("hello");
  });

  it("returns the attribute value when no element property exists", () => {
    const el = document.createElement("div");
    el.setAttribute("custom", "hello");

    expect(readLiveValue(el, "custom")).toBe("hello");
  });

  it("returns null when neither property nor attribute exists", () => {
    expect(
      readLiveValue(document.createElement("div"), "custom"),
    ).toBeUndefined();
  });
});
