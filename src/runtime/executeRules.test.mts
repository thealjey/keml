import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { MutationType } from "../data.mts";
import { attrRules } from "./attrRules.mts";
import { executeRules } from "./executeRules.mts";

let originalLength: number;

describe("executeRules", () => {
  beforeEach(() => {
    originalLength = attrRules.length;
  });

  afterEach(() => {
    attrRules.length = originalLength;
  });

  it.each([
    [MutationType.ADDED, "added"],
    [MutationType.ADDED_ATTR, "addedAttr"],
    [MutationType.ADDED_NODE, "addedNode"],
    [MutationType.REMOVED, "removed"],
    [MutationType.REMOVED_ATTR, "removedAttr"],
    [MutationType.REMOVED_NODE, "removedNode"],
    [MutationType.CHANGED, "changed"],
    [MutationType.SERIALIZE, "serialize"],
  ] as const)("executes the %s callback", (mask, callback) => {
    const fn = vi.fn();
    const el = document.createElement("div");
    const context = {} as AttrContext;

    attrRules.push({ match: "test:execute", [callback]: fn } as AttrRule);

    executeRules(mask, el, "test:execute", context);

    expect(fn).toHaveBeenCalledOnce();
    expect(fn).toHaveBeenCalledWith(el, "test:execute", context);
  });

  it("executes every applicable callback for a combined mutation mask", () => {
    const callbacks = {
      added: vi.fn(),
      addedAttr: vi.fn(),
      addedNode: vi.fn(),
      removed: vi.fn(),
      removedAttr: vi.fn(),
      removedNode: vi.fn(),
      changed: vi.fn(),
      serialize: vi.fn(),
    };
    const el = document.createElement("div");
    const context = {} as AttrContext;

    attrRules.push({ match: "test:execute", ...callbacks });

    const mask =
      MutationType.ADDED |
      MutationType.ADDED_ATTR |
      MutationType.ADDED_NODE |
      MutationType.REMOVED |
      MutationType.REMOVED_ATTR |
      MutationType.REMOVED_NODE |
      MutationType.CHANGED |
      MutationType.SERIALIZE;

    executeRules(mask, el, "test:execute", context);

    for (const callback of Object.values(callbacks)) {
      expect(callback).toHaveBeenCalledOnce();
      expect(callback).toHaveBeenCalledWith(el, "test:execute", context);
    }
  });

  it("does not execute callbacks when the mask is zero", () => {
    const added = vi.fn();
    const removed = vi.fn();

    attrRules.push({ match: "test:execute", added, removed });

    executeRules(0, document.createElement("div"), "test:execute");

    expect(added).not.toHaveBeenCalled();
    expect(removed).not.toHaveBeenCalled();
  });

  it("skips rules whose gate rejects the element", () => {
    const added = vi.fn();
    const gate = vi.fn(() => false);

    attrRules.push({ match: "test:execute", gate, added });

    const el = document.createElement("div");
    const context = {} as AttrContext;

    executeRules(MutationType.ADDED, el, "test:execute", context);

    expect(gate).toHaveBeenCalledWith(el, "test:execute", context);
    expect(added).not.toHaveBeenCalled();
  });

  it("executes rules whose gate accepts the element", () => {
    const added = vi.fn();
    const gate = vi.fn(() => true);

    attrRules.push({ match: "test:execute", gate, added });

    const el = document.createElement("div");

    executeRules(MutationType.ADDED, el, "test:execute");

    expect(gate).toHaveBeenCalledOnce();
    expect(added).toHaveBeenCalledOnce();
  });

  it("matches string, regular expression, array, and missing match rules", () => {
    const callbacks = Array.from({ length: 4 }, () => vi.fn());

    attrRules.push(
      { match: "test:execute", added: callbacks[0]! },
      { match: /^test:/, added: callbacks[1]! },
      { match: ["other", "test:execute"], added: callbacks[2]! },
      { added: callbacks[3]! },
    );

    executeRules(
      MutationType.ADDED,
      document.createElement("div"),
      "test:execute",
    );

    for (const callback of callbacks) {
      expect(callback).toHaveBeenCalledOnce();
    }
  });

  it("executes matching rules in declaration order", () => {
    const calls: number[] = [];

    attrRules.push(
      { match: "test:execute", added: () => calls.push(1) },
      { match: "test:execute", added: () => calls.push(2) },
      { match: "test:execute", added: () => calls.push(3) },
    );

    executeRules(
      MutationType.ADDED,
      document.createElement("div"),
      "test:execute",
    );

    expect(calls).toEqual([1, 2, 3]);
  });
});
