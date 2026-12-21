import { describe, expect, it } from "vitest";

import { writeScrollAxis } from "./writeScrollAxis.mts";

describe("writeScrollAxis", () => {
  it("does nothing when the attribute is missing", () => {
    const el = document.createElement("div");
    const options: ScrollToOptions = {};

    writeScrollAxis(el, options, "top");

    expect(options).toEqual({});
  });

  it("does nothing when the attribute is empty", () => {
    const el = document.createElement("div");
    el.setAttribute("top", "");
    const options: ScrollToOptions = {};

    writeScrollAxis(el, options, "top");

    expect(options).toEqual({});
  });

  it("converts numeric values", () => {
    const el = document.createElement("div");
    el.setAttribute("top", "42");
    const options: ScrollToOptions = {};

    writeScrollAxis(el, options, "top");

    expect(options).toEqual({ top: 42 });
  });

  it("sets the axis to zero for start", () => {
    const el = document.createElement("div");
    el.setAttribute("left", "start");
    const options: ScrollToOptions = {};

    writeScrollAxis(el, options, "left");

    expect(options).toEqual({ left: 0 });
  });

  it("sets the axis to the truncated midpoint for center", () => {
    const el = document.createElement("div");
    el.setAttribute("top", "center");
    Object.defineProperties(el, {
      scrollHeight: { value: 101 },
      clientHeight: { value: 20 },
    });
    const options: ScrollToOptions = {};

    writeScrollAxis(el, options, "top");

    expect(options).toEqual({ top: 40 });
  });

  it("sets the axis to the full scroll range for end", () => {
    const el = document.createElement("div");
    el.setAttribute("left", "end");
    Object.defineProperties(el, {
      scrollWidth: { value: 300 },
      clientWidth: { value: 100 },
    });
    const options: ScrollToOptions = {};

    writeScrollAxis(el, options, "left");

    expect(options).toEqual({ left: 200 });
  });

  it("leaves options unchanged for an unrecognized value", () => {
    const el = document.createElement("div");
    el.setAttribute("top", "nearest");
    const options: ScrollToOptions = { top: 12 };

    writeScrollAxis(el, options, "top");

    expect(options).toEqual({ top: 12 });
  });
});
