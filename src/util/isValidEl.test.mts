import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ attribute: vi.fn() }));

vi.mock("./attribute.mts", () => ({ attribute: mocks.attribute }));

import { isValidEl } from "./isValidEl.mts";

describe("isValidEl", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.attribute.mockReturnValue(null);
  });

  it("considers elements without checkValidity valid", () => {
    expect(isValidEl(document.createElement("div"))).toBe(true);
    expect(mocks.attribute).not.toHaveBeenCalled();
  });

  it("returns true when native validation is disabled", () => {
    const form = document.createElement("form");
    form.noValidate = true;

    expect(isValidEl(form)).toBe(true);
    expect(mocks.attribute).not.toHaveBeenCalled();
  });

  it("returns true when the submitter disables validation", () => {
    const form = document.createElement("form");
    const submitter = document.createElement("button");
    submitter.formNoValidate = true;

    expect(isValidEl(form, submitter)).toBe(true);
    expect(mocks.attribute).not.toHaveBeenCalled();
  });

  it("returns the novalidate attribute when present", () => {
    const form = document.createElement("form");
    const checkValidity = vi.spyOn(form, "checkValidity");
    const attr = { value: "" };
    mocks.attribute.mockReturnValue(attr);

    expect(isValidEl(form)).toBe(attr);
    expect(mocks.attribute).toHaveBeenCalledWith(form, "novalidate");
    expect(checkValidity).not.toHaveBeenCalled();
  });

  it("delegates to checkValidity when validation is enabled", () => {
    const form = document.createElement("form");
    const checkValidity = vi.spyOn(form, "checkValidity").mockReturnValue(true);

    expect(isValidEl(form)).toBe(true);
    expect(checkValidity).toHaveBeenCalledOnce();
    expect(mocks.attribute).toHaveBeenCalledWith(form, "novalidate");
  });

  it("returns false when checkValidity fails", () => {
    const form = document.createElement("form");
    const checkValidity = vi
      .spyOn(form, "checkValidity")
      .mockReturnValue(false);

    expect(isValidEl(form)).toBe(false);
    expect(checkValidity).toHaveBeenCalledOnce();
  });
});
