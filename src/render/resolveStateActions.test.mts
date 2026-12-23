import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  elements: new Set<Element>(),
  isValidEl: vi.fn(),
  isTruthyEl: vi.fn(),
}));

vi.mock("../data.mts", () => ({ ifColonElements: mocks.elements }));

vi.mock("../util/isValidEl.mts", () => ({ isValidEl: mocks.isValidEl }));

vi.mock("../util/isTruthyEl.mts", () => ({ isTruthyEl: mocks.isTruthyEl }));

import { resolveStateActions } from "./resolveStateActions.mts";

describe("resolveStateActions", () => {
  beforeEach(() => {
    mocks.elements.clear();
    mocks.isValidEl.mockReset().mockReturnValue(true);
    mocks.isTruthyEl.mockReset().mockReturnValue(false);
  });

  afterEach(() => {
    mocks.elements.clear();
  });

  it("returns an empty string when there are no registered elements", () => {
    expect(resolveStateActions()).toBe("");
  });

  it("collects actions for all satisfied conditions", () => {
    const el = document.createElement("div");

    el.setAttribute("if:invalid", "invalid");
    el.setAttribute("if:value", "value");
    el.setAttribute("if:intersects", "intersects");
    el.setAttribute("if:loading", "loading");
    el.setAttribute("if:failure", "failure");
    el.setAttribute("if:timeout", "timeout");

    Object.assign(el, {
      isIntersecting: true,
      resolverQueue: { isLoading: true, isFailure: true, isTimeout: true },
    });

    mocks.isValidEl.mockReturnValue(false);
    mocks.isTruthyEl.mockReturnValue(true);
    mocks.elements.add(el);

    expect(resolveStateActions()).toBe(
      "invalid value intersects loading failure timeout",
    );
  });

  it("ignores unsatisfied conditions", () => {
    const el = document.createElement("div");

    el.setAttribute("if:invalid", "invalid");
    el.setAttribute("if:value", "value");
    el.setAttribute("if:intersects", "intersects");
    el.setAttribute("if:loading", "loading");
    el.setAttribute("if:failure", "failure");
    el.setAttribute("if:timeout", "timeout");

    Object.assign(el, {
      isIntersecting: false,
      resolverQueue: { isLoading: false, isFailure: false, isTimeout: false },
    });

    mocks.elements.add(el);

    expect(resolveStateActions()).toBe("");
  });

  it("ignores conditions without corresponding attributes", () => {
    const el = document.createElement("div");

    Object.assign(el, {
      isIntersecting: true,
      resolverQueue: { isLoading: true, isFailure: true, isTimeout: true },
    });

    mocks.isTruthyEl.mockReturnValue(true);
    mocks.elements.add(el);

    expect(resolveStateActions()).toBe("");
  });

  it("collects actions from multiple elements", () => {
    const first = document.createElement("div");
    const second = document.createElement("div");

    first.setAttribute("if:value", "first");
    second.setAttribute("if:intersects", "second");

    mocks.isTruthyEl.mockImplementation(el => el === first);

    Object.assign(second, { isIntersecting: true });

    mocks.elements.add(first);
    mocks.elements.add(second);

    expect(resolveStateActions()).toBe("first second");
  });

  it("preserves registration order and action order", () => {
    const first = document.createElement("div");
    const second = document.createElement("div");

    first.setAttribute("if:loading", "a");
    first.setAttribute("if:failure", "b");
    second.setAttribute("if:timeout", "c");

    Object.assign(first, {
      resolverQueue: { isLoading: true, isFailure: true },
    });

    Object.assign(second, { resolverQueue: { isTimeout: true } });

    mocks.elements.add(first);
    mocks.elements.add(second);

    expect(resolveStateActions()).toBe("a b c");
  });
});
