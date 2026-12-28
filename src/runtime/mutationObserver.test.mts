import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  attribute: vi.fn(),
  executeRules: vi.fn(),
  traverseAttributes: vi.fn(),
}));

vi.mock("../data.mts", () => ({
  MutationType: {
    REMOVED: 1,
    REMOVED_NODE: 2,
    ADDED: 4,
    ADDED_NODE: 8,
    ADDED_ATTR: 16,
    CHANGED: 32,
    REMOVED_ATTR: 64,
  },
}));

vi.mock("../util/attribute.mts", () => ({ attribute: mocks.attribute }));

vi.mock("../util/call.mts", () => ({ forEach: vi.fn() }));

vi.mock("./executeRules.mts", () => ({ executeRules: mocks.executeRules }));

vi.mock("./traverseAttributes.mts", () => ({
  traverseAttributes: mocks.traverseAttributes,
}));

import { onMutate } from "./mutationObserver.mts";

describe("onMutate", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.attribute.mockReturnValue(null);
  });

  const record = (overrides: Partial<MutationRecord> = {}) =>
    ({
      addedNodes: [],
      removedNodes: [],
      attributeName: null,
      oldValue: null,
      target: document.createElement("div"),
      ...overrides,
    }) as MutationRecord;

  it("traverses removed and added nodes", () => {
    const removed = [document.createElement("span")];
    const added = [document.createElement("input")];

    onMutate(
      record({
        removedNodes: removed as unknown as NodeList,
        addedNodes: added as unknown as NodeList,
      }),
      0,
      [],
    );

    expect(mocks.traverseAttributes).toHaveBeenNthCalledWith(1, 3, removed);
    expect(mocks.traverseAttributes).toHaveBeenNthCalledWith(2, 12, added);
    expect(mocks.executeRules).not.toHaveBeenCalled();
  });

  it("executes added rules when the attribute had no previous value", () => {
    const el = document.createElement("div");

    onMutate(
      record({ target: el, attributeName: "title", oldValue: null }),
      0,
      [],
    );

    expect(mocks.executeRules).toHaveBeenCalledWith(20, el, "title");
    expect(mocks.attribute).not.toHaveBeenCalled();
  });

  it("executes changed rules when a later mutation has an old value", () => {
    const el = document.createElement("div");
    const records = [
      record({ target: el, attributeName: "title", oldValue: "first" }),
      record({ target: el, attributeName: "title", oldValue: "second" }),
    ];

    onMutate(records[0]!, 0, records);

    expect(mocks.executeRules).toHaveBeenCalledWith(32, el, "title");
    expect(mocks.attribute).not.toHaveBeenCalled();
  });

  it("executes changed rules when the attribute still exists", () => {
    const el = document.createElement("div");
    mocks.attribute.mockReturnValue({ value: "current" });

    onMutate(
      record({ target: el, attributeName: "title", oldValue: "previous" }),
      0,
      [],
    );

    expect(mocks.attribute).toHaveBeenCalledWith(el, "title");
    expect(mocks.executeRules).toHaveBeenCalledWith(32, el, "title");
  });

  it("executes removed rules when the attribute no longer exists", () => {
    const el = document.createElement("div");

    onMutate(
      record({ target: el, attributeName: "title", oldValue: "previous" }),
      0,
      [],
    );

    expect(mocks.attribute).toHaveBeenCalledWith(el, "title");
    expect(mocks.executeRules).toHaveBeenCalledWith(65, el, "title");
  });

  it("only considers the next mutation of the same attribute and target", () => {
    const el = document.createElement("div");
    const other = document.createElement("div");
    const records = [
      record({ target: el, attributeName: "title", oldValue: "previous" }),
      record({ target: other, attributeName: "title", oldValue: null }),
      record({ target: el, attributeName: "class", oldValue: null }),
      record({ target: el, attributeName: "title", oldValue: null }),
    ];

    onMutate(records[0]!, 0, records);

    expect(mocks.executeRules).toHaveBeenCalledWith(65, el, "title");
    expect(mocks.attribute).not.toHaveBeenCalled();
  });

  it("executes removed rules when the next matching mutation had no old value", () => {
    const el = document.createElement("div");
    const records = [
      record({ target: el, attributeName: "title", oldValue: "previous" }),
      record({ target: el, attributeName: "title", oldValue: null }),
    ];

    onMutate(records[0]!, 0, records);

    expect(mocks.executeRules).toHaveBeenCalledWith(65, el, "title");
    expect(mocks.attribute).not.toHaveBeenCalled();
  });

  it("ignores attribute mutations on non-elements", () => {
    onMutate(
      record({
        target: document.createTextNode("text"),
        attributeName: "title",
        oldValue: "previous",
      }),
      0,
      [],
    );

    expect(mocks.executeRules).not.toHaveBeenCalled();
    expect(mocks.attribute).not.toHaveBeenCalled();
  });

  it("ignores records without an attribute name", () => {
    onMutate(record({ attributeName: null, oldValue: "previous" }), 0, []);

    expect(mocks.executeRules).not.toHaveBeenCalled();
    expect(mocks.attribute).not.toHaveBeenCalled();
  });
});
