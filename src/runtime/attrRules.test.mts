import { describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  attribute: vi.fn(),
  delegateEvent: vi.fn(),
  getOnDragEnter: vi.fn(),
  getOnDragStart: vi.fn(),
  getOnEvent: vi.fn(),
  onDragEnd: vi.fn(),
  onDragLeave: vi.fn(),
  onDragOver: vi.fn(),
  onDrop: vi.fn(),
  intersectionObserver: {},
  resizeObserver: {},
  presentAttrGate: vi.fn(),
  pushAttrEvent: vi.fn(),
  setFocusElement: vi.fn(),
  markStateDirty: vi.fn(),
  markRefDirty: vi.fn(),
  setNeedsSse: vi.fn(),
  methodAttrs: ["action", "data", "get", "href", "src"],
  add: vi.fn(() => vi.fn()),
  del: vi.fn(() => vi.fn()),
  observe: vi.fn(() => vi.fn()),
  unobserve: vi.fn(() => vi.fn()),
  push: vi.fn(() => vi.fn()),
  unary: vi.fn(() => vi.fn()),
}));

vi.mock("../data.mts", () => ({
  abortElements: new Set(),
  cancelElements: new Set(),
  discoverQueue: [],
  fetchElements: new Set(),
  getOnDragEnter: mocks.getOnDragEnter,
  getOnDragStart: mocks.getOnDragStart,
  getOnEvent: mocks.getOnEvent,
  ifColonElements: new Set(),
  ifElements: new Set(),
  linkElements: new Set(),
  markRefDirty: mocks.markRefDirty,
  markStateDirty: mocks.markStateDirty,
  navigateElements: new Set(),
  onNavigateElements: new Set(),
  pushAttrEvent: mocks.pushAttrEvent,
  refElements: new Set(),
  renderElements: new Set(),
  resetElements: new Set(),
  scrollElements: new Set(),
  setFocusElement: mocks.setFocusElement,
  setNeedsSse: mocks.setNeedsSse,
  sseElements: new Set(),
}));

vi.mock("../event/intersectionObserver.mts", () => ({
  intersectionObserver: mocks.intersectionObserver,
}));

vi.mock("../event/onDragEnd.mts", () => ({ onDragEnd: mocks.onDragEnd }));

vi.mock("../event/onDragLeave.mts", () => ({ onDragLeave: mocks.onDragLeave }));

vi.mock("../event/onDragOver.mts", () => ({ onDragOver: mocks.onDragOver }));

vi.mock("../event/onDrop.mts", () => ({ onDrop: mocks.onDrop }));

vi.mock("../event/resizeObserver.mts", () => ({
  resizeObserver: mocks.resizeObserver,
}));

vi.mock("../network/K_URL.mts", () => ({ methodAttrs: mocks.methodAttrs }));

vi.mock("../util/attribute.mts", () => ({ attribute: mocks.attribute }));

vi.mock("../util/bind.mts", () => ({
  add: mocks.add,
  del: mocks.del,
  observe: mocks.observe,
  push: mocks.push,
  unobserve: mocks.unobserve,
}));

vi.mock("../util/delegateEvent.mts", () => ({
  delegateEvent: mocks.delegateEvent,
}));

vi.mock("../util/presentAttrGate.mts", () => ({
  presentAttrGate: mocks.presentAttrGate,
}));

vi.mock("../util/unary.mts", () => ({ unary: mocks.unary }));

import { attrRules } from "./attrRules.mts";

const findRule = (predicate: (rule: AttrRule) => boolean): any => {
  const rule = attrRules.find(predicate);
  if (!rule) throw new Error("Rule not found");
  return rule;
};

describe("attrRules", () => {
  describe("initial size measurement", () => {
    const rule = findRule(
      rule =>
        Array.isArray(rule.match) &&
        rule.match.includes("if:intersects") &&
        typeof rule.gate === "function" &&
        typeof rule.added === "function",
    );

    it("skips initialization when a size entry already exists", () => {
      expect(rule.gate!({ sizeEntry: {} } as Element)).toBe(false);
    });

    it("stores the element's initial dimensions and content rectangle", () => {
      const el = document.createElement("div");
      const contentRect = el.getBoundingClientRect();
      const getBoundingClientRect = vi
        .spyOn(el, "getBoundingClientRect")
        .mockReturnValue(contentRect);

      rule.added!(el);

      expect(getBoundingClientRect).toHaveBeenCalledOnce();
      expect(el.sizeEntry).toEqual({
        borderBoxSize: [
          { blockSize: contentRect.height, inlineSize: contentRect.width },
        ],
        contentBoxSize: [
          { blockSize: contentRect.height, inlineSize: contentRect.width },
        ],
        devicePixelContentBoxSize: [
          { blockSize: contentRect.height, inlineSize: contentRect.width },
        ],
        contentRect,
        target: el,
      });
    });
  });

  describe("initial intersection state", () => {
    const rule = findRule(
      rule =>
        rule.match === "if:intersects" &&
        typeof rule.gate === "function" &&
        typeof rule.added === "function",
    );

    it("permits initialization when intersection state is absent", () => {
      expect(rule.gate!({ isIntersecting: undefined } as any)).toBe(true);
      expect(rule.gate!({ isIntersecting: null } as any)).toBe(true);
    });

    it("skips initialization when intersection state is already set", () => {
      expect(rule.gate!({ isIntersecting: false } as Element)).toBe(false);
      expect(rule.gate!({ isIntersecting: true } as Element)).toBe(false);
    });

    it("sets intersection state when the element overlaps the viewport", () => {
      const el = {
        sizeEntry: {
          contentRect: { top: 10, right: 100, bottom: 100, left: 10 },
        },
      } as Element;

      rule.added!(el);

      expect(el.isIntersecting).toBe(true);
    });

    it("sets intersection state to false when the element is outside the viewport", () => {
      const el = {
        sizeEntry: {
          contentRect: {
            top: innerHeight,
            right: 100,
            bottom: innerHeight + 10,
            left: 10,
          },
        },
      } as Element;

      rule.added!(el);

      expect(el.isIntersecting).toBe(false);
    });

    it("treats an element touching the viewport boundary as non-intersecting", () => {
      const el = {
        sizeEntry: { contentRect: { top: 0, right: 0, bottom: 10, left: 0 } },
      } as Element;

      rule.added!(el);

      expect(el.isIntersecting).toBe(false);
    });
  });

  describe("form transfer collection", () => {
    const rule = findRule(
      rule =>
        rule.match === "accept" &&
        typeof rule.collectFormTransferItems === "function",
    );

    it("pushes the element into the transfer item list", () => {
      const el = document.createElement("input");
      const push = vi.fn();

      rule.collectFormTransferItems!(el, "accept", {
        formTransferItems: { push },
      } as never);

      expect(push).toHaveBeenCalledOnce();
      expect(push).toHaveBeenCalledWith(el);
    });

    it("does nothing when the transfer list is absent", () => {
      const el = document.createElement("input");

      expect(() =>
        rule.collectFormTransferItems!(el, "accept", undefined),
      ).not.toThrow();
    });

    it("does nothing when the context is absent", () => {
      const el = document.createElement("input");

      expect(() =>
        rule.collectFormTransferItems!(el, "accept", undefined),
      ).not.toThrow();
    });
  });

  describe("draggable elements", () => {
    const rule = findRule(
      rule =>
        !rule.match &&
        typeof rule.gate === "function" &&
        typeof rule.added === "function",
    );

    it("uses the draggable property as its gate", () => {
      const el = document.createElement("div");

      expect(rule.gate!(el)).toBeUndefined();
      el.draggable = true;

      expect(rule.gate!(el)).toBe(true);
    });

    it("delegates dragstart and dragend handlers", () => {
      const dragStart = vi.fn();
      mocks.getOnDragStart.mockReturnValue(dragStart);

      rule.added!({} as Element);

      expect(mocks.getOnDragStart).toHaveBeenCalledOnce();
      expect(mocks.delegateEvent).toHaveBeenNthCalledWith(
        1,
        "dragstart",
        dragStart,
      );
      expect(mocks.delegateEvent).toHaveBeenNthCalledWith(
        2,
        "dragend",
        mocks.onDragEnd,
      );
    });
  });

  describe("dropzone registration", () => {
    const rule = findRule(
      rule =>
        Array.isArray(rule.match) &&
        rule.match.includes("dropzone") &&
        typeof rule.added === "function",
    );

    it("delegates all dropzone events to their handlers", () => {
      const dragEnter = vi.fn();
      mocks.getOnDragEnter.mockReturnValue(dragEnter);

      rule.added!({} as Element);

      expect(mocks.getOnDragEnter).toHaveBeenCalledOnce();
      expect(mocks.delegateEvent).toHaveBeenNthCalledWith(
        1,
        "dragenter",
        dragEnter,
      );
      expect(mocks.delegateEvent).toHaveBeenNthCalledWith(
        2,
        "dragleave",
        mocks.onDragLeave,
      );
      expect(mocks.delegateEvent).toHaveBeenNthCalledWith(
        3,
        "dragover",
        mocks.onDragOver,
      );
      expect(mocks.delegateEvent).toHaveBeenNthCalledWith(
        4,
        "drop",
        mocks.onDrop,
      );
    });
  });

  describe("fetch cleanup", () => {
    const rule = findRule(
      rule =>
        rule.match === "fetch" &&
        typeof rule.removed === "function" &&
        rule.removed.length === 1,
    );

    it("aborts the element's resolver queue when present", () => {
      const abort = vi.fn();
      const el = { resolverQueue: { abort } } as unknown as Element;

      rule.removed!(el);

      expect(abort).toHaveBeenCalledOnce();
    });

    it("does nothing when the element has no resolver queue", () => {
      const el = {} as Element;

      expect(() => rule.removed!(el)).not.toThrow();
    });
  });

  describe("event delegation", () => {
    const rule = findRule(
      rule =>
        rule.match instanceof RegExp &&
        rule.match.source === "^on:" &&
        typeof rule.added === "function",
    );

    it("delegates the event name without the on: prefix", () => {
      const handler = vi.fn();
      mocks.getOnEvent.mockReturnValue(handler);

      rule.added!({} as Element, "on:click");

      expect(mocks.getOnEvent).toHaveBeenCalledOnce();
      expect(mocks.delegateEvent).toHaveBeenCalledWith("click", handler);
    });
  });

  describe("attribute event handling", () => {
    const rule = findRule(
      rule =>
        !rule.match &&
        typeof rule.gate === "function" &&
        rule.addedAttr === mocks.pushAttrEvent,
    );

    it("checks for the corresponding on:attr attribute", () => {
      const el = document.createElement("div");
      const attr = document.createAttribute("on:attr:title");
      mocks.attribute.mockReturnValue(attr);

      expect(rule.gate!(el, "title")).toBe(attr);
      expect(mocks.attribute).toHaveBeenCalledWith(el, "on:attr:title");
    });

    it("returns the attribute lookup result when absent", () => {
      const el = document.createElement("div");
      mocks.attribute.mockReturnValue(null);

      expect(rule.gate!(el, "title")).toBeNull();
    });
  });

  describe("SSE attribute gate", () => {
    const rule = findRule(
      rule =>
        Array.isArray(rule.match) &&
        rule.match.includes("credentials") &&
        rule.match.includes("action") &&
        typeof rule.gate === "function",
    );

    it("permits the rule when the element has an sse attribute", () => {
      const el = document.createElement("div");
      const attr = document.createAttribute("sse");
      mocks.attribute.mockReturnValue(attr);

      expect(rule.gate!(el)).toBe(attr);
      expect(mocks.attribute).toHaveBeenCalledWith(el, "sse");
    });

    it("does not permit the rule when the element has no sse attribute", () => {
      const el = document.createElement("div");
      mocks.attribute.mockReturnValue(null);

      expect(rule.gate!(el)).toBeNull();
    });
  });

  describe("value serialization", () => {
    const rule = findRule(
      rule =>
        rule.match === "value" &&
        typeof rule.gate === "function" &&
        typeof rule.serialize === "function",
    );

    it.each(["INPUT", "SELECT", "TEXTAREA"])(
      "excludes %s elements from generic value serialization",
      tagName => {
        const el = document.createElement(tagName);
        mocks.attribute.mockReturnValue(document.createAttribute("name"));

        expect(rule.gate!(el)).toBe(false);
      },
    );

    it("permits non-form elements when they have a name attribute", () => {
      const el = document.createElement("div");
      const name = document.createAttribute("name");
      mocks.attribute.mockReturnValue(name);

      expect(rule.gate!(el)).toBe(name);
      expect(mocks.attribute).toHaveBeenCalledWith(el, "name");
    });

    it("rejects non-form elements without a name attribute", () => {
      const el = document.createElement("div");
      mocks.attribute.mockReturnValue(null);

      expect(rule.gate!(el)).toBeNull();
    });

    it("appends the named value to form data", () => {
      const el = document.createElement("div");
      const name = document.createAttribute("name");
      name.value = "title";
      const value = document.createAttribute("value");
      value.value = "Example";

      mocks.attribute.mockImplementation((_el, attrName) => {
        if (attrName === "name") return name;
        if (attrName === "value") return value;
        return null;
      });

      const formData = new FormData();

      rule.serialize!(el, "value", { formData } as never);

      expect(Array.from(formData.entries())).toEqual([["title", "Example"]]);
    });

    it("does nothing when form data is absent", () => {
      const el = document.createElement("div");

      expect(() => rule.serialize!(el, "value", undefined)).not.toThrow();
    });
  });

  it("checks for the corresponding ref: attribute", () => {
    const rule = findRule(
      rule =>
        !rule.match &&
        typeof rule.gate === "function" &&
        rule.added === mocks.markRefDirty,
    );
    const el = document.createElement("div");
    const attr = document.createAttribute("ref:title");

    mocks.attribute.mockReturnValue(attr);

    expect(rule.gate!(el, "title")).toBe(attr);
    expect(mocks.attribute).toHaveBeenCalledWith(el, "ref:title");

    mocks.attribute.mockReturnValue(null);

    expect(rule.gate!(el, "title")).toBeNull();
  });
});
