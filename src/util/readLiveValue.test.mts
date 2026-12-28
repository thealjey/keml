import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ attribute: vi.fn() }));

vi.mock("./attribute.mts", () => ({ attribute: mocks.attribute }));

import { readLiveValue } from "./readLiveValue.mts";

describe("readLiveValue", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.attribute.mockReturnValue(null);
  });

  it("reads width and height from borderBoxSize by default", () => {
    const el = document.createElement("div");
    el.sizeEntry = {
      borderBoxSize: [{ inlineSize: 120, blockSize: 80 }],
    } as any;

    expect(readLiveValue(el, "width")).toBe(120);
    expect(readLiveValue(el, "height")).toBe(80);
    expect(mocks.attribute).toHaveBeenCalledWith(el, "measure");
  });

  it("uses the requested box measurement", () => {
    const el = document.createElement("div");
    el.sizeEntry = {
      contentBoxSize: [{ inlineSize: 100, blockSize: 60 }],
    } as any;
    mocks.attribute.mockReturnValue({ value: "contentBoxSize" });

    expect(readLiveValue(el, "width")).toBe(100);
    expect(readLiveValue(el, "height")).toBe(60);
  });

  it("supports devicePixelContentBoxSize", () => {
    const el = document.createElement("div");
    el.sizeEntry = {
      devicePixelContentBoxSize: [{ inlineSize: 240, blockSize: 160 }],
    } as any;
    mocks.attribute.mockReturnValue({ value: "devicePixelContentBoxSize" });

    expect(readLiveValue(el, "width")).toBe(240);
    expect(readLiveValue(el, "height")).toBe(160);
  });

  it("uses contentRect dimensions when requested", () => {
    const el = document.createElement("div");
    el.sizeEntry = { contentRect: { width: 90, height: 50 } } as any;
    mocks.attribute.mockReturnValue({ value: "contentRect" });

    expect(readLiveValue(el, "width")).toBe(90);
    expect(readLiveValue(el, "height")).toBe(50);
  });

  it("defaults to borderBoxSize for an unrecognized measurement", () => {
    const el = document.createElement("div");
    el.sizeEntry = {
      borderBoxSize: [{ inlineSize: 120, blockSize: 80 }],
    } as any;
    mocks.attribute.mockReturnValue({ value: "unknown" });

    expect(readLiveValue(el, "width")).toBe(120);
  });

  it("reads a DOM property when it exists", () => {
    const el = document.createElement("input");
    el.value = "live value";

    expect(readLiveValue(el, "value")).toBe("live value");
    expect(mocks.attribute).not.toHaveBeenCalled();
  });

  it("falls back to the attribute value when no DOM property exists", () => {
    const el = document.createElement("div");
    mocks.attribute.mockReturnValue({ value: "custom value" });

    expect(readLiveValue(el, "custom")).toBe("custom value");
    expect(mocks.attribute).toHaveBeenCalledWith(el, "custom");
  });

  it("returns undefined when neither property nor attribute exists", () => {
    const el = document.createElement("div");

    expect(readLiveValue(el, "custom")).toBeUndefined();
    expect(mocks.attribute).toHaveBeenCalledWith(el, "custom");
  });
});
