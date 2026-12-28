import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  attribute: vi.fn(),
  matchesNameField: vi.fn(),
}));

vi.mock("../util/attribute.mts", () => ({ attribute: mocks.attribute }));

vi.mock("../util/matchesNameField.mts", () => ({
  matchesNameField: mocks.matchesNameField,
}));

import { disableState, enableState } from "./state.mts";

describe("state", () => {
  let el: Element;

  const names = () => Array.from(el.attributes, attr => attr.name);

  const configureAttribute = () => {
    mocks.attribute.mockImplementation(function (
      element: Element,
      nameOrAttr: string | Attr,
      value?: string | null,
    ) {
      if (element !== el) return null;

      if (arguments.length < 3) {
        return typeof nameOrAttr === "string" ?
            element.getAttributeNode(nameOrAttr)
          : nameOrAttr;
      }

      if (typeof nameOrAttr === "string") {
        if (value === null) {
          element.removeAttribute(nameOrAttr);
          return null;
        }

        element.setAttribute(nameOrAttr, value ?? "");
        return element.getAttributeNode(nameOrAttr);
      }

      if (value === null) {
        nameOrAttr.ownerElement?.removeAttributeNode(nameOrAttr);
        return null;
      }

      nameOrAttr.value = value as any;
      return nameOrAttr;
    });
  };

  const configureMatches = () => {
    mocks.matchesNameField.mockImplementation(function (
      this: string,
      attr: Attr,
    ) {
      return this === attr.name;
    });
  };

  beforeEach(() => {
    el = document.createElement("div");

    mocks.attribute.mockReset();
    mocks.matchesNameField.mockReset();

    configureAttribute();
    configureMatches();
  });

  describe("enableState", () => {
    it("does nothing when state is already enabled", () => {
      el.setAttribute("state", "");
      el.setAttribute("x-title", "deferred");
      el.setAttribute("title", "original");

      enableState(el);

      expect(names()).toEqual(["state", "x-title", "title"]);
      expect(el.getAttribute("x-title")).toBe("deferred");
      expect(el.getAttribute("title")).toBe("original");
      expect(mocks.matchesNameField).not.toHaveBeenCalled();
    });

    it("swaps x-prefixed attributes with existing counterparts", () => {
      el.setAttribute("x-title", "deferred");
      el.setAttribute("title", "original");
      el.setAttribute("x-hidden", "");

      enableState(el);

      expect(el.getAttribute("title")).toBe("deferred");
      expect(el.getAttribute("x-title")).toBe("original");
      expect(el.getAttribute("hidden")).toBe("");
      expect(el.hasAttribute("x-hidden")).toBe(false);
      expect(el.getAttribute("state")).toBe("");
    });

    it("preserves the absence of an original counterpart", () => {
      el.setAttribute("x-title", "deferred");

      enableState(el);

      expect(el.getAttribute("title")).toBe("deferred");
      expect(el.hasAttribute("x-title")).toBe(false);
      expect(el.getAttribute("state")).toBe("");
    });

    it("handles multiple attributes independently", () => {
      el.setAttribute("x-title", "new title");
      el.setAttribute("title", "old title");
      el.setAttribute("x-class", "new class");
      el.setAttribute("class", "old class");
      el.setAttribute("x-hidden", "");

      enableState(el);

      expect(el.getAttribute("title")).toBe("new title");
      expect(el.getAttribute("x-title")).toBe("old title");
      expect(el.getAttribute("class")).toBe("new class");
      expect(el.getAttribute("x-class")).toBe("old class");
      expect(el.getAttribute("hidden")).toBe("");
      expect(el.hasAttribute("x-hidden")).toBe(false);
      expect(el.getAttribute("state")).toBe("");
    });
  });

  describe("disableState", () => {
    it("does nothing when state is absent", () => {
      el.setAttribute("x-title", "deferred");
      el.setAttribute("title", "original");

      disableState(el);

      expect(names()).toEqual(["x-title", "title"]);
      expect(mocks.matchesNameField).not.toHaveBeenCalled();
    });

    it("restores the original attributes", () => {
      el.setAttribute("state", "");
      el.setAttribute("title", "deferred");
      el.setAttribute("x-title", "original");

      disableState(el);

      expect(el.getAttribute("title")).toBe("original");
      expect(el.getAttribute("x-title")).toBe("deferred");
      expect(el.hasAttribute("state")).toBe(false);
    });

    it("restores the absence of an original counterpart", () => {
      el.setAttribute("state", "");
      el.setAttribute("title", "deferred");
      el.setAttribute("d-title", "");

      disableState(el);

      expect(el.hasAttribute("title")).toBe(false);
      expect(el.getAttribute("x-title")).toBe("deferred");
      expect(el.hasAttribute("state")).toBe(false);
    });

    it("restores multiple attributes and their original presence", () => {
      el.setAttribute("state", "");
      el.setAttribute("title", "new title");
      el.setAttribute("x-title", "old title");
      el.setAttribute("class", "new class");
      el.setAttribute("x-class", "old class");
      el.setAttribute("hidden", "");
      el.setAttribute("d-hidden", "");

      disableState(el);

      expect(el.getAttribute("title")).toBe("old title");
      expect(el.getAttribute("x-title")).toBe("new title");
      expect(el.getAttribute("class")).toBe("old class");
      expect(el.getAttribute("x-class")).toBe("new class");
      expect(el.hasAttribute("hidden")).toBe(false);
      expect(el.getAttribute("x-hidden")).toBe("");
      expect(el.hasAttribute("state")).toBe(false);
    });
  });

  it("removes d-prefixed attributes without creating x-prefixed counterparts when none exists", () => {
    el.setAttribute("state", "");
    el.setAttribute("d-title", "");

    disableState(el);

    expect(el.hasAttribute("d-title")).toBe(false);
    expect(el.hasAttribute("x-title")).toBe(false);
    expect(el.hasAttribute("title")).toBe(false);
    expect(el.hasAttribute("state")).toBe(false);
  });
});
