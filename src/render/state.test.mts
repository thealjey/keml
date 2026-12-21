import { describe, expect, it } from "vitest";
import { disableState, enableState } from "./state.mts";

describe("state", () => {
  it("exchanges existing attribute values and restores them", () => {
    const el = document.createElement("div");
    el.setAttribute("x-value", "x");
    el.setAttribute("value", "normal");

    enableState(el);

    expect(el.getAttribute("x-value")).toBe("normal");
    expect(el.getAttribute("value")).toBe("x");

    disableState(el);

    expect(el.getAttribute("x-value")).toBe("x");
    expect(el.getAttribute("value")).toBe("normal");
  });

  it("restores a missing counterpart", () => {
    const el = document.createElement("div");
    el.setAttribute("x-value", "x");

    enableState(el);

    expect(el.hasAttribute("x-value")).toBe(false);
    expect(el.getAttribute("value")).toBe("x");

    disableState(el);

    expect(el.getAttribute("x-value")).toBe("x");
    expect(el.hasAttribute("value")).toBe(false);
  });

  it("switches multiple independent attribute pairs", () => {
    const el = document.createElement("div");
    el.setAttribute("x-first", "x1");
    el.setAttribute("first", "v1");
    el.setAttribute("x-second", "x2");
    el.setAttribute("second", "v2");

    enableState(el);

    expect(el.getAttribute("x-first")).toBe("v1");
    expect(el.getAttribute("first")).toBe("x1");
    expect(el.getAttribute("x-second")).toBe("v2");
    expect(el.getAttribute("second")).toBe("x2");

    disableState(el);

    expect(el.getAttribute("x-first")).toBe("x1");
    expect(el.getAttribute("first")).toBe("v1");
    expect(el.getAttribute("x-second")).toBe("x2");
    expect(el.getAttribute("second")).toBe("v2");
  });

  it("does not switch attributes when enabled repeatedly", () => {
    const el = document.createElement("div");
    el.setAttribute("x-value", "x");
    el.setAttribute("value", "normal");

    enableState(el);
    enableState(el);

    expect(el.getAttribute("x-value")).toBe("normal");
    expect(el.getAttribute("value")).toBe("x");
  });

  it("does not change attributes when disabled repeatedly", () => {
    const el = document.createElement("div");
    el.setAttribute("x-value", "x");
    el.setAttribute("value", "normal");

    enableState(el);
    disableState(el);
    disableState(el);

    expect(el.getAttribute("x-value")).toBe("x");
    expect(el.getAttribute("value")).toBe("normal");
  });

  it("leaves unrelated attributes unchanged", () => {
    const el = document.createElement("div");
    el.setAttribute("x-value", "x");
    el.setAttribute("value", "normal");
    el.setAttribute("class", "example");

    enableState(el);
    disableState(el);

    expect(el.getAttribute("class")).toBe("example");
  });

  it("does nothing when disabling an already disabled element", () => {
    const el = document.createElement("div");
    el.setAttribute("x-value", "x");

    disableState(el);

    expect(el.getAttribute("x-value")).toBe("x");
    expect(el.hasAttribute("state")).toBe(false);
  });

  it("removes a deletion marker without creating an x- attribute", () => {
    const el = document.createElement("div");
    el.setAttribute("d-value", "");

    enableState(el);

    expect(el.hasAttribute("d-value")).toBe(false);
    expect(el.hasAttribute("x-value")).toBe(false);

    disableState(el);

    expect(el.hasAttribute("d-value")).toBe(false);
    expect(el.hasAttribute("x-value")).toBe(false);
  });
});
