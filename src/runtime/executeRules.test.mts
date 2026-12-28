import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ matchesName: vi.fn(), rules: [] as any[] }));

vi.mock("../data.mts", () => ({
  MutationType: {
    ADDED: 1,
    ADDED_ATTR: 2,
    ADDED_NODE: 4,
    REMOVED: 8,
    REMOVED_ATTR: 16,
    REMOVED_NODE: 32,
    CHANGED: 64,
    SERIALIZE: 128,
    FORM_TRANSFER_ITEMS: 256,
  },
}));

vi.mock("../util/matchesName.mts", () => ({ matchesName: mocks.matchesName }));

vi.mock("./attrRules.mts", () => ({ attrRules: mocks.rules }));

import { MutationType } from "../data.mts";
import { executeRules } from "./executeRules.mts";

describe("executeRules", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.rules.length = 0;
    mocks.matchesName.mockReturnValue(true);
  });

  it("does nothing when no rule matches the name", () => {
    const added = vi.fn();
    mocks.rules.push({ match: "other", added });
    mocks.matchesName.mockReturnValue(false);

    executeRules(MutationType.ADDED, document.createElement("div"), "title");

    expect(mocks.matchesName).toHaveBeenCalledWith("other");
    expect(added).not.toHaveBeenCalled();
  });

  it("skips a rule when its gate rejects the element", () => {
    const gate = vi.fn().mockReturnValue(false);
    const added = vi.fn();
    mocks.rules.push({ match: "title", gate, added });

    const el = document.createElement("div");
    const context = {};

    executeRules(MutationType.ADDED, el, "title", context);

    expect(gate).toHaveBeenCalledWith(el, "title", context);
    expect(added).not.toHaveBeenCalled();
  });

  it("executes matching handlers for the enabled mutation types", () => {
    const handlers = {
      added: vi.fn(),
      addedAttr: vi.fn(),
      addedNode: vi.fn(),
      removed: vi.fn(),
      removedAttr: vi.fn(),
      removedNode: vi.fn(),
      changed: vi.fn(),
      serialize: vi.fn(),
      collectFormTransferItems: vi.fn(),
    };

    mocks.rules.push({ match: "title", ...handlers });

    const el = document.createElement("div");
    const context = {};

    executeRules(
      MutationType.ADDED |
        MutationType.ADDED_ATTR |
        MutationType.ADDED_NODE |
        MutationType.REMOVED |
        MutationType.REMOVED_ATTR |
        MutationType.REMOVED_NODE |
        MutationType.CHANGED |
        MutationType.SERIALIZE |
        MutationType.FORM_TRANSFER_ITEMS,
      el,
      "title",
      context,
    );

    for (const handler of Object.values(handlers)) {
      expect(handler).toHaveBeenCalledOnce();
      expect(handler).toHaveBeenCalledWith(el, "title", context);
    }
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
    [MutationType.FORM_TRANSFER_ITEMS, "collectFormTransferItems"],
  ] as const)("dispatches only the %s handler", (mask, expected) => {
    const handlers = {
      added: vi.fn(),
      addedAttr: vi.fn(),
      addedNode: vi.fn(),
      removed: vi.fn(),
      removedAttr: vi.fn(),
      removedNode: vi.fn(),
      changed: vi.fn(),
      serialize: vi.fn(),
      collectFormTransferItems: vi.fn(),
    };

    mocks.rules.push({ match: "title", ...handlers });

    const el = document.createElement("div");

    executeRules(mask, el, "title");

    for (const [name, handler] of Object.entries(handlers)) {
      if (name === expected) {
        expect(handler).toHaveBeenCalledOnce();
        expect(handler).toHaveBeenCalledWith(el, "title", undefined);
      } else {
        expect(handler).not.toHaveBeenCalled();
      }
    }
  });

  it("executes multiple matching rules", () => {
    const first = vi.fn();
    const second = vi.fn();

    mocks.rules.push(
      { match: "title", added: first },
      { match: "title", added: second },
    );

    const el = document.createElement("div");

    executeRules(MutationType.ADDED, el, "title");

    expect(first).toHaveBeenCalledOnce();
    expect(second).toHaveBeenCalledOnce();
  });

  it("does not require a gate or mutation handler", () => {
    mocks.rules.push({ match: "title" });

    expect(() =>
      executeRules(
        MutationType.ADDED | MutationType.CHANGED,
        document.createElement("div"),
        "title",
      ),
    ).not.toThrow();
  });
});
