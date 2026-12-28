import { describe, expect, it } from "vitest";
import { presentAttrGate } from "./presentAttrGate.mts";

describe("presentAttrGate", () => {
  it("returns true when no attributes are present", () => {
    const el = document.createElement("div");

    expect(presentAttrGate.call({ match: "title" } as AttrRule, el)).toBe(true);
  });

  it("returns true when no attribute matches the rule", () => {
    const el = document.createElement("div");
    el.setAttribute("id", "item");
    el.setAttribute("class", "active");

    expect(presentAttrGate.call({ match: "title" } as AttrRule, el)).toBe(true);
  });

  it("returns false when an attribute matches the rule", () => {
    const el = document.createElement("div");
    el.setAttribute("id", "item");
    el.setAttribute("title", "example");

    expect(presentAttrGate.call({ match: "title" } as AttrRule, el)).toBe(
      false,
    );
  });

  it("supports regular expression matchers", () => {
    const el = document.createElement("div");
    el.setAttribute("data-id", "1");

    expect(presentAttrGate.call({ match: /^data-/ } as AttrRule, el)).toBe(
      false,
    );
    expect(presentAttrGate.call({ match: /^aria-/ } as AttrRule, el)).toBe(
      true,
    );
  });

  it("stops checking after the first matching attribute", () => {
    const el = document.createElement("div");
    el.setAttribute("title", "example");
    el.setAttribute("id", "item");

    expect(presentAttrGate.call({ match: "title" } as AttrRule, el)).toBe(
      false,
    );
  });
});
