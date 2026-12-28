import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ attribute: vi.fn() }));

vi.mock("../util/attribute.mts", () => ({ attribute: mocks.attribute }));

import { writeScrollAxis } from "./writeScrollAxis.mts";

describe("writeScrollAxis", () => {
  let el: HTMLElement;
  let options: ScrollToOptions;

  beforeEach(() => {
    mocks.attribute.mockReset();
    mocks.attribute.mockReturnValue(null);

    el = document.createElement("div");
    options = {};
  });

  it("does nothing when the attribute is absent", () => {
    writeScrollAxis(el, options, "top");

    expect(mocks.attribute).toHaveBeenCalledWith(el, "top");
    expect(options).toEqual({});
  });

  it("does nothing when the attribute is empty", () => {
    mocks.attribute.mockReturnValue({ value: "" });

    writeScrollAxis(el, options, "top");

    expect(options).toEqual({});
  });

  it("writes a numeric top position", () => {
    mocks.attribute.mockReturnValue({ value: "120" });

    writeScrollAxis(el, options, "top");

    expect(options).toEqual({ top: 120 });
  });

  it("writes a numeric left position", () => {
    mocks.attribute.mockReturnValue({ value: "45.5" });

    writeScrollAxis(el, options, "left");

    expect(options).toEqual({ left: 45.5 });
  });

  it("writes zero for the start position", () => {
    mocks.attribute.mockReturnValue({ value: "start" });

    writeScrollAxis(el, options, "top");

    expect(options).toEqual({ top: 0 });
  });

  it("writes the midpoint of the vertical scroll range", () => {
    Object.defineProperties(el, {
      scrollHeight: { configurable: true, value: 500 },
      clientHeight: { configurable: true, value: 100 },
    });
    mocks.attribute.mockReturnValue({ value: "center" });

    writeScrollAxis(el, options, "top");

    expect(options).toEqual({ top: 200 });
  });

  it("truncates the midpoint of an odd vertical scroll range", () => {
    Object.defineProperties(el, {
      scrollHeight: { configurable: true, value: 501 },
      clientHeight: { configurable: true, value: 100 },
    });
    mocks.attribute.mockReturnValue({ value: "center" });

    writeScrollAxis(el, options, "top");

    expect(options).toEqual({ top: 200 });
  });

  it("writes the end of the vertical scroll range", () => {
    Object.defineProperties(el, {
      scrollHeight: { configurable: true, value: 500 },
      clientHeight: { configurable: true, value: 100 },
    });
    mocks.attribute.mockReturnValue({ value: "end" });

    writeScrollAxis(el, options, "top");

    expect(options).toEqual({ top: 400 });
  });

  it("writes the midpoint of the horizontal scroll range", () => {
    Object.defineProperties(el, {
      scrollWidth: { configurable: true, value: 700 },
      clientWidth: { configurable: true, value: 200 },
    });
    mocks.attribute.mockReturnValue({ value: "center" });

    writeScrollAxis(el, options, "left");

    expect(options).toEqual({ left: 250 });
  });

  it("writes the end of the horizontal scroll range", () => {
    Object.defineProperties(el, {
      scrollWidth: { configurable: true, value: 700 },
      clientWidth: { configurable: true, value: 200 },
    });
    mocks.attribute.mockReturnValue({ value: "end" });

    writeScrollAxis(el, options, "left");

    expect(options).toEqual({ left: 500 });
  });

  it("leaves options unchanged for an unrecognized named position", () => {
    mocks.attribute.mockReturnValue({ value: "middle" });

    writeScrollAxis(el, options, "top");

    expect(options).toEqual({});
  });

  it("preserves an existing axis value for an unrecognized position", () => {
    options.top = 25;
    mocks.attribute.mockReturnValue({ value: "middle" });

    writeScrollAxis(el, options, "top");

    expect(options).toEqual({ top: 25 });
  });

  it("preserves the other axis when writing a position", () => {
    options.left = 30;
    mocks.attribute.mockReturnValue({ value: "end" });
    Object.defineProperties(el, {
      scrollHeight: { configurable: true, value: 300 },
      clientHeight: { configurable: true, value: 100 },
    });

    writeScrollAxis(el, options, "top");

    expect(options).toEqual({ top: 200, left: 30 });
  });
});
