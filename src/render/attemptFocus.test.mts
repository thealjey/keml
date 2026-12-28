import { afterEach, describe, expect, it, vi } from "vitest";
import { attemptFocus } from "./attemptFocus.mts";

describe("attemptFocus", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("focuses the element and moves the cursor to the end of its value", () => {
    const el = document.createElement("input");
    el.value = "hello";
    const focus = vi.spyOn(el, "focus");
    const setSelectionRange = vi.spyOn(el, "setSelectionRange");

    attemptFocus(el);

    expect(focus).toHaveBeenCalledOnce();
    expect(setSelectionRange).toHaveBeenCalledOnce();
    expect(setSelectionRange).toHaveBeenCalledWith(5, 5);
  });

  it("moves the cursor to zero for an empty value", () => {
    const el = document.createElement("input");
    const setSelectionRange = vi.spyOn(el, "setSelectionRange");

    attemptFocus(el);

    expect(setSelectionRange).toHaveBeenCalledWith(0, 0);
  });

  it("uses the current value length", () => {
    const el = document.createElement("textarea");
    el.value = "hello world";
    const setSelectionRange = vi.spyOn(el, "setSelectionRange");

    attemptFocus(el);

    expect(setSelectionRange).toHaveBeenCalledWith(11, 11);
  });

  it("silently ignores focus failures", () => {
    const el = document.createElement("input");
    const focus = vi.spyOn(el, "focus").mockImplementation(() => {
      throw new Error("focus failed");
    });
    const setSelectionRange = vi.spyOn(el, "setSelectionRange");

    expect(() => attemptFocus(el)).not.toThrow();
    expect(focus).toHaveBeenCalledOnce();
    expect(setSelectionRange).not.toHaveBeenCalled();
  });

  it("silently ignores unsupported selection operations", () => {
    const el = document.createElement("div") as HTMLInputElement;
    const focus = vi.spyOn(el, "focus");
    const setSelectionRange = vi.fn(() => {
      throw new Error("unsupported");
    });

    Object.defineProperty(el, "value", { configurable: true, value: "text" });
    el.setSelectionRange = setSelectionRange;

    expect(() => attemptFocus(el)).not.toThrow();
    expect(focus).toHaveBeenCalledOnce();
    expect(setSelectionRange).toHaveBeenCalledWith(4, 4);
  });

  it("silently ignores elements without a value", () => {
    const el = document.createElement("div");
    const focus = vi.spyOn(el, "focus");

    expect(() => attemptFocus(el)).not.toThrow();
    expect(focus).toHaveBeenCalledOnce();
  });
});
