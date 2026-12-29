import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ matchesName: vi.fn() }));

vi.mock("./matchesName.mts", () => ({ matchesName: mocks.matchesName }));

import { presentAttrGate } from "./presentAttrGate.mts";

describe("presentAttrGate", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.matchesName.mockImplementation(function (
      this: string,
      match: string | RegExp,
    ) {
      return typeof match === "string" ? this === match : match.test(this);
    });
  });

  it("returns true when no attributes are present", () => {
    const el = document.createElement("div");

    expect(
      presentAttrGate.call({ match: "title" } as AttrRule, el, "title"),
    ).toBe(true);

    expect(mocks.matchesName).not.toHaveBeenCalled();
  });

  it("returns true when no attribute matches the rule", () => {
    const el = document.createElement("div");
    el.setAttribute("id", "item");
    el.setAttribute("class", "active");

    expect(
      presentAttrGate.call({ match: "title" } as AttrRule, el, "title"),
    ).toBe(true);

    expect(mocks.matchesName).toHaveBeenCalledTimes(2);
  });

  it("returns false when an attribute matches the rule", () => {
    const el = document.createElement("div");
    el.setAttribute("id", "item");
    el.setAttribute("title", "example");

    expect(presentAttrGate.call({ match: "title" } as AttrRule, el, "id")).toBe(
      false,
    );
  });

  it("ignores the attribute currently being processed", () => {
    const el = document.createElement("div");
    el.setAttribute("title", "example");

    expect(
      presentAttrGate.call({ match: "title" } as AttrRule, el, "title"),
    ).toBe(true);

    expect(mocks.matchesName).not.toHaveBeenCalled();
  });

  it("supports regular expression matchers", () => {
    const el = document.createElement("div");
    el.setAttribute("data-id", "1");

    expect(
      presentAttrGate.call({ match: /^data-/ } as AttrRule, el, "title"),
    ).toBe(false);

    expect(
      presentAttrGate.call({ match: /^aria-/ } as AttrRule, el, "title"),
    ).toBe(true);
  });

  it("stops checking after the first matching attribute", () => {
    const el = document.createElement("div");
    el.setAttribute("data-first", "1");
    el.setAttribute("data-second", "2");

    expect(
      presentAttrGate.call({ match: /^data-/ } as AttrRule, el, "title"),
    ).toBe(false);

    expect(mocks.matchesName).toHaveBeenCalledOnce();
  });

  it("does not match the current attribute even when it matches the rule", () => {
    const el = document.createElement("div");
    el.setAttribute("data-id", "1");
    el.setAttribute("data-other", "2");

    expect(
      presentAttrGate.call({ match: /^data-/ } as AttrRule, el, "data-id"),
    ).toBe(false);

    expect(mocks.matchesName).toHaveBeenCalledOnce();
    expect(mocks.matchesName.mock.instances[0]).toBe("data-other");
  });
});
