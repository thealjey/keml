import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("../event/intersectionObserver.mts", () => ({
  intersectionObserver: { observe: vi.fn(), unobserve: vi.fn() },
}));

vi.mock("../event/resizeObserver.mts", () => ({
  resizeObserver: { observe: vi.fn(), unobserve: vi.fn() },
}));

import {
  attrEventQueue,
  clearNeedsSse,
  clearRefDirty,
  clearStateDirty,
  discoverQueue,
  getNeedsSse,
  isRefDirty,
  isStateDirty,
  setOnEvent,
} from "../data.mts";
import { intersectionObserver } from "../event/intersectionObserver.mts";
import { resizeObserver } from "../event/resizeObserver.mts";
import { attrRules } from "./attrRules.mts";

const sizeRule = attrRules[0]!;
const intersectRule = attrRules[1]!;
const fetchRemovalRule = attrRules[6]!;
const stateDirtyRule = attrRules[8]!;
const observeIntersectionRule = attrRules[11]!;
const unobserveIntersectionRule = attrRules[12]!;
const refDirtyRule = attrRules[15]!;
const onEventRule = attrRules[17]!;
const onAttrRule = attrRules[18]!;
const discoverRule = attrRules[19]!;
const observeResizeRule = attrRules[23]!;
const unobserveResizeRule = attrRules[24]!;
const namedRefRule = attrRules[25]!;
const sseDirtyRule = attrRules[30]!;
const methodSseRule = attrRules[31]!;
const valueRule = attrRules[32]!;

describe("attrRules", () => {
  beforeEach(() => {
    clearNeedsSse();
    clearRefDirty();
    clearStateDirty();
    attrEventQueue.length = 0;
    discoverQueue.length = 0;
    vi.clearAllMocks();
  });

  describe("intersection state", () => {
    it("initializes sizeEntry when it is missing", () => {
      const el = document.createElement("div");
      const contentRect = el.getBoundingClientRect();
      const gate = sizeRule.gate!;

      expect(gate(el, "ref:height")).toBe(true);
      expect(
        gate({ ...el, sizeEntry: {} } as any as Element, "ref:height"),
      ).toBe(false);

      sizeRule.added!(el, "ref:height");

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

    it("initializes intersection state when it is missing", () => {
      const el = document.createElement("div");
      el.sizeEntry = {
        contentRect: { top: 1, right: 1, bottom: 1, left: 1 },
      } as ResizeObserverEntry;

      expect(intersectRule.gate!(el, "if:intersects")).toBe(true);
      intersectRule.added!(el, "if:intersects");
      expect(el.isIntersecting).toBe(true);

      el.isIntersecting = false;
      expect(intersectRule.gate!(el, "if:intersects")).toBe(false);
    });

    it.each([
      [{ top: 1, right: 1, bottom: 0, left: 1 }, false],
      [{ top: 1, right: 0, bottom: 1, left: 1 }, false],
      [{ top: 1, right: 1, bottom: 1, left: innerWidth }, false],
      [{ top: innerHeight, right: 1, bottom: 1, left: 1 }, false],
    ])("detects an element outside the viewport", (rect, expected) => {
      const el = document.createElement("div");
      el.sizeEntry = { contentRect: rect } as ResizeObserverEntry;

      intersectRule.added!(el, "if:intersects");

      expect(el.isIntersecting).toBe(expected);
    });
  });

  it("aborts a resolver queue when fetch is removed", () => {
    const abort = vi.fn();

    fetchRemovalRule.removed!(
      { resolverQueue: { abort } } as unknown as Element,
      "fetch",
    );

    expect(abort).toHaveBeenCalledOnce();
  });

  it("does nothing when fetch is removed without a resolver queue", () => {
    expect(() =>
      fetchRemovalRule.removed!(document.createElement("div"), "fetch"),
    ).not.toThrow();
  });

  it("marks state dirty when an if rule changes", () => {
    stateDirtyRule.added!(document.createElement("div"), "if");
    expect(isStateDirty()).toBe(true);

    clearStateDirty();
    stateDirtyRule.removed!(document.createElement("div"), "if");
    expect(isStateDirty()).toBe(true);

    clearStateDirty();
    stateDirtyRule.changed!(document.createElement("div"), "if");
    expect(isStateDirty()).toBe(true);
  });

  describe("intersection observer", () => {
    it("observes intersection-related attributes", () => {
      const el = document.createElement("div");

      observeIntersectionRule.added!(el, "on:reveal");

      expect(intersectionObserver.observe).toHaveBeenCalledWith(
        el,
        "on:reveal",
      );
    });

    it("unobserves only when no matching attribute remains", () => {
      const el = document.createElement("div");
      const gate = unobserveIntersectionRule.gate!;

      el.setAttribute("on:reveal", "");
      expect(gate.call(unobserveIntersectionRule, el, "on:reveal")).toBe(false);

      el.removeAttribute("on:reveal");
      expect(gate.call(unobserveIntersectionRule, el, "on:reveal")).toBe(true);

      unobserveIntersectionRule.removed!(el, "on:reveal");
      expect(intersectionObserver.unobserve).toHaveBeenCalledWith(
        el,
        "on:reveal",
      );
    });
  });

  it("marks refs dirty when link or ref attributes change", () => {
    const el = document.createElement("div");

    refDirtyRule.added!(el, "link:target");
    expect(isRefDirty()).toBe(true);

    clearRefDirty();
    refDirtyRule.removed!(el, "ref:value");
    expect(isRefDirty()).toBe(true);

    clearRefDirty();
    refDirtyRule.changed!(el, "ref:value");
    expect(isRefDirty()).toBe(true);
  });

  it("registers each on:event listener only once", () => {
    const eventName = `on:test-${Math.random().toString(36).slice(2)}`;
    const listener = vi.fn();
    const el = document.createElement("div");
    const addEventListener = vi.spyOn(document, "addEventListener");

    setOnEvent(listener);

    expect(onEventRule.gate!(el, eventName)).toBe(true);
    onEventRule.added!(el, eventName);

    expect(onEventRule.gate!(el, eventName)).toBe(false);

    expect(addEventListener).toHaveBeenCalledWith(
      eventName.slice(3),
      listener,
      true,
    );

    expect(
      addEventListener.mock.calls.filter(
        ([name]) => name === eventName.slice(3),
      ),
    ).toHaveLength(1);

    addEventListener.mockRestore();
  });

  it("queues attribute events when the corresponding handler attribute exists", () => {
    const el = document.createElement("div");

    expect(onAttrRule.gate!(el, "value")).toBeFalsy();

    el.setAttribute("on:attr:value", "");

    expect(onAttrRule.gate!(el, "value")).toBeTruthy();

    onAttrRule.addedAttr!(el, "value");
    onAttrRule.removedAttr!(el, "value");
    onAttrRule.changed!(el, "value");

    expect(attrEventQueue).toEqual([
      [el, "value"],
      [el, "value"],
      [el, "value"],
    ]);
  });

  it("queues elements with on:discover", () => {
    const el = document.createElement("div");

    discoverRule.added!(el, "on:discover");

    expect(discoverQueue).toEqual([el]);
  });

  describe("resize observer", () => {
    it("observes ref dimensions", () => {
      const el = document.createElement("div");

      observeResizeRule.added!(el, "ref:height");

      expect(resizeObserver.observe).toHaveBeenCalledWith(el);
    });

    it("unobserves dimensions only when no matching attribute remains", () => {
      const el = document.createElement("div");
      const gate = unobserveResizeRule.gate!;

      el.setAttribute("ref:width", "");

      expect(gate.call(unobserveResizeRule, el, "ref:height")).toBe(false);

      el.removeAttribute("ref:width");

      expect(gate.call(unobserveResizeRule, el, "ref:height")).toBe(true);

      unobserveResizeRule.removed!(el, "ref:height");

      expect(resizeObserver.unobserve).toHaveBeenCalledWith(el, "ref:height");
    });
  });

  it("marks refs dirty when a named ref attribute changes", () => {
    const el = document.createElement("div");

    expect(namedRefRule.gate!(el, "value")).toBeFalsy();

    el.setAttribute("ref:value", "");

    expect(namedRefRule.gate!(el, "value")).toBeTruthy();

    namedRefRule.added!(el, "value");
    expect(isRefDirty()).toBe(true);

    clearRefDirty();
    namedRefRule.removed!(el, "value");
    expect(isRefDirty()).toBe(true);

    clearRefDirty();
    namedRefRule.changed!(el, "value");
    expect(isRefDirty()).toBe(true);
  });

  it("marks SSE state dirty when the sse attribute changes", () => {
    const el = document.createElement("div");

    sseDirtyRule.added!(el, "sse");
    expect(getNeedsSse()).toBe(true);

    clearNeedsSse();
    sseDirtyRule.removed!(el, "sse");
    expect(getNeedsSse()).toBe(true);

    clearNeedsSse();
    sseDirtyRule.changed!(el, "sse");
    expect(getNeedsSse()).toBe(true);
  });

  it("marks SSE state dirty for method attributes only when sse is present", () => {
    const el = document.createElement("div");
    const gate = methodSseRule.gate!;

    expect(gate(el, "post")).toBeFalsy();

    el.setAttribute("sse", "");

    expect(gate(el, "post")).toBeTruthy();
    expect(gate(el, "credentials")).toBeTruthy();

    methodSseRule.added!(el, "post");
    expect(getNeedsSse()).toBe(true);

    clearNeedsSse();
    methodSseRule.removed!(el, "credentials");
    expect(getNeedsSse()).toBe(true);

    clearNeedsSse();
    methodSseRule.changed!(el, "post");
    expect(getNeedsSse()).toBe(true);
  });

  describe("value serialization", () => {
    it("serializes named non-form elements", () => {
      const el = document.createElement("div");
      el.setAttribute("name", "field");
      el.setAttribute("value", "hello");

      expect(valueRule.gate!(el, "value")).toBeTruthy();

      const append = vi.fn();
      valueRule.serialize!(el, "value", {
        formData: { append },
      } as unknown as AttrContext);

      expect(append).toHaveBeenCalledWith("field", "hello");
    });

    it("does not serialize form fields or elements without a name", () => {
      const input = document.createElement("input");
      input.setAttribute("name", "field");

      const unnamed = document.createElement("div");

      expect(valueRule.gate!(input, "value")).toBe(false);
      expect(valueRule.gate!(unnamed, "value")).toBeFalsy();
    });

    it("does nothing when serialization has no form data context", () => {
      const el = document.createElement("div");

      expect(() => valueRule.serialize!(el, "value")).not.toThrow();
      expect(() =>
        valueRule.serialize!(el, "value", {} as AttrContext),
      ).not.toThrow();
    });
  });
});
