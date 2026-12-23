import { describe, expect, it, vi } from "vitest";
import { isValidEl } from "./isValidEl.mts";

describe("isValidEl", () => {
  it("considers elements without checkValidity valid", () => {
    expect(isValidEl(document.createElement("div"))).toBe(true);
  });

  it("respects checkValidity()", () => {
    const el = document.createElement("form");
    el.checkValidity = vi.fn(() => true);

    expect(isValidEl(el)).toBe(true);

    el.checkValidity = vi.fn(() => false);

    expect(isValidEl(el)).toBe(false);
  });

  it("respects the native noValidate property", () => {
    const el = document.createElement("form");
    el.noValidate = true;
    el.checkValidity = vi.fn(() => false);

    expect(isValidEl(el)).toBe(true);
    expect(el.checkValidity).not.toHaveBeenCalled();
  });

  it("respects the submitter's formNoValidate property", () => {
    const el = document.createElement("form");
    const submitter = document.createElement("button");

    submitter.formNoValidate = true;
    el.checkValidity = vi.fn(() => false);

    expect(isValidEl(el, submitter)).toBe(true);
    expect(el.checkValidity).not.toHaveBeenCalled();
  });

  it("respects the novalidate attribute", () => {
    const el = document.createElement("form");
    el.setAttribute("novalidate", "");
    el.checkValidity = vi.fn(() => false);

    expect(isValidEl(el)).toBe(true);
    expect(el.checkValidity).not.toHaveBeenCalled();
  });

  it("does not bypass validation for a null submitter", () => {
    const el = document.createElement("form");
    el.checkValidity = vi.fn(() => false);

    expect(isValidEl(el, null)).toBe(false);
  });

  it("does not bypass validation for a submitter without formNoValidate", () => {
    const el = document.createElement("form");
    const submitter = document.createElement("button");

    el.checkValidity = vi.fn(() => false);

    expect(isValidEl(el, submitter)).toBe(false);
  });
});
