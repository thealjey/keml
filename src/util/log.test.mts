import { describe, expect, it, vi } from "vitest";
import { log } from "./log.mts";

describe("log", () => {
  it("logs the element and data when the log attribute exists", () => {
    const el = document.createElement("div");
    el.setAttribute("log", "");
    const spy = vi.spyOn(console, "log").mockImplementation(() => {});

    log(el, "hello", 42);

    expect(spy).toHaveBeenCalledExactlyOnceWith(el, "hello", 42);
  });

  it("doesn't log when the log attribute is missing", () => {
    const el = document.createElement("div");
    const spy = vi.spyOn(console, "log").mockImplementation(() => {});

    expect(log(el, "hello")).toBeNull();
    expect(spy).not.toHaveBeenCalled();
  });
});
