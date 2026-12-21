import { describe, expect, it, vi } from "vitest";

import { attemptFocus } from "./attemptFocus.mts";

describe("attemptFocus", () => {
  it("focuses the element and moves the selection to the end", () => {
    const el = document.createElement("input");
    el.value = "hello";
    const focus = vi.spyOn(el, "focus");
    const setSelectionRange = vi.spyOn(el, "setSelectionRange");

    attemptFocus(el);

    expect(focus).toHaveBeenCalledOnce();
    expect(setSelectionRange).toHaveBeenCalledWith(5, 5);
  });

  it("silently ignores unsupported elements", () => {
    expect(() => attemptFocus(document.createElement("div"))).not.toThrow();
  });

  it("silently ignores errors thrown by focus", () => {
    const el = document.createElement("input");
    vi.spyOn(el, "focus").mockImplementation(() => {
      throw new Error("focus failed");
    });

    expect(() => attemptFocus(el)).not.toThrow();
  });

  it("silently ignores errors thrown by setSelectionRange", () => {
    const el = document.createElement("input");
    vi.spyOn(el, "setSelectionRange").mockImplementation(() => {
      throw new Error("selection failed");
    });

    expect(() => attemptFocus(el)).not.toThrow();
  });
});
