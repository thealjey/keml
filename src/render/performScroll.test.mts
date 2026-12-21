import { describe, expect, it, vi } from "vitest";

import { performScroll } from "./performScroll.mts";

describe("performScroll", () => {
  it.each(["auto", "instant", "smooth"] as const)(
    "uses the %s behavior",
    behavior => {
      const el = document.createElement("div");
      el.setAttribute("behavior", behavior);
      el.setAttribute("top", "10");
      el.scroll = vi.fn();

      performScroll(el);

      expect(el.scroll).toHaveBeenCalledWith({ behavior, top: 10 });
    },
  );

  it("defaults to auto when behavior is missing", () => {
    const el = document.createElement("div");
    el.setAttribute("top", "10");
    el.scroll = vi.fn();

    performScroll(el);

    expect(el.scroll).toHaveBeenCalledWith({ behavior: "auto", top: 10 });
  });

  it("defaults to auto when behavior is invalid", () => {
    const el = document.createElement("div");
    el.setAttribute("behavior", "invalid");
    el.setAttribute("left", "20");
    el.scroll = vi.fn();

    performScroll(el);

    expect(el.scroll).toHaveBeenCalledWith({ behavior: "auto", left: 20 });
  });

  it("scrolls to both axes", () => {
    const el = document.createElement("div");
    el.setAttribute("top", "10");
    el.setAttribute("left", "20");
    el.scroll = vi.fn();

    performScroll(el);

    expect(el.scroll).toHaveBeenCalledWith({
      behavior: "auto",
      top: 10,
      left: 20,
    });
  });

  it("uses scrollBy when relative is present", () => {
    const el = document.createElement("div");
    el.setAttribute("top", "10");
    el.setAttribute("relative", "");
    el.scrollBy = vi.fn();

    performScroll(el);

    expect(el.scrollBy).toHaveBeenCalledWith({ behavior: "auto", top: 10 });
  });

  it("does not scroll when neither axis is specified", () => {
    const el = document.createElement("div");
    el.scroll = vi.fn();
    el.scrollBy = vi.fn();

    performScroll(el);

    expect(el.scroll).not.toHaveBeenCalled();
    expect(el.scrollBy).not.toHaveBeenCalled();
  });
});
