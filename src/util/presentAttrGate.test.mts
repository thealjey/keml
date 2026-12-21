import { describe, expect, it } from "vitest";
import { presentAttrGate } from "./presentAttrGate.mts";

describe("presentAttrGate", () => {
  it("returns false when an attribute matches", () => {
    const el = document.createElement("div");
    el.setAttribute("hidden", "");

    expect(presentAttrGate.call({ match: "hidden" } as AttrRule, el)).toBe(
      false,
    );
  });

  it("returns true when no attribute matches", () => {
    const el = document.createElement("div");
    el.setAttribute("title", "hello");

    expect(presentAttrGate.call({ match: "hidden" } as AttrRule, el)).toBe(
      true,
    );
  });

  it("returns true when no matcher is specified", () => {
    const el = document.createElement("div");
    el.setAttribute("title", "hello");

    expect(presentAttrGate.call({} as AttrRule, el)).toBe(false);
  });

  it("returns true when the element has no attributes", () => {
    expect(
      presentAttrGate.call(
        { match: "hidden" } as AttrRule,
        document.createElement("div"),
      ),
    ).toBe(true);
  });
});
