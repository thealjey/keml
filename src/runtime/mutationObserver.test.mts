import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("../util/attribute.mts", () => ({ attribute: vi.fn() }));

vi.mock("./executeRules.mts", () => ({ executeRules: vi.fn() }));

vi.mock("./traverseAttributes.mts", () => ({ traverseAttributes: vi.fn() }));

import { MutationType } from "../data.mts";
import { attribute } from "../util/attribute.mts";
import { executeRules } from "./executeRules.mts";
import { onMutate } from "./mutationObserver.mts";
import { traverseAttributes } from "./traverseAttributes.mts";

const record = (overrides: Partial<MutationRecord> = {}) =>
  ({
    addedNodes: document.createDocumentFragment().childNodes,
    removedNodes: document.createDocumentFragment().childNodes,
    attributeName: null,
    oldValue: null,
    target: document.createElement("div"),
    ...overrides,
  }) as MutationRecord;

describe("onMutate", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("traverses removed and added nodes with their respective mutation masks", () => {
    const removedNodes = document.createDocumentFragment().childNodes;
    const addedNodes = document.createDocumentFragment().childNodes;

    onMutate(record({ removedNodes, addedNodes }), 0, []);

    expect(traverseAttributes).toHaveBeenNthCalledWith(
      1,
      MutationType.REMOVED | MutationType.REMOVED_NODE,
      removedNodes,
    );
    expect(traverseAttributes).toHaveBeenNthCalledWith(
      2,
      MutationType.ADDED | MutationType.ADDED_NODE,
      addedNodes,
    );
  });

  it("executes added attribute rules when the old value is null", () => {
    const target = document.createElement("div");

    onMutate(record({ target, attributeName: "title", oldValue: null }), 0, []);

    expect(executeRules).toHaveBeenCalledWith(
      MutationType.ADDED | MutationType.ADDED_ATTR,
      target,
      "title",
    );
  });

  it("executes changed rules when a later matching record has a non-null old value", () => {
    const target = document.createElement("div");
    const current = record({ target, attributeName: "title", oldValue: "old" });
    const next = record({ target, attributeName: "title", oldValue: "new" });

    onMutate(current, 0, [current, next]);

    expect(executeRules).toHaveBeenCalledWith(
      MutationType.CHANGED,
      target,
      "title",
    );
    expect(attribute).not.toHaveBeenCalled();
  });

  it("executes removed rules when a later matching record has a null old value", () => {
    const target = document.createElement("div");
    const current = record({ target, attributeName: "title", oldValue: "old" });
    const next = record({ target, attributeName: "title", oldValue: null });

    onMutate(current, 0, [current, next]);

    expect(executeRules).toHaveBeenCalledWith(
      MutationType.REMOVED | MutationType.REMOVED_ATTR,
      target,
      "title",
    );
    expect(attribute).not.toHaveBeenCalled();
  });

  it("skips later records for different targets or attributes", () => {
    const target = document.createElement("div");
    const current = record({ target, attributeName: "title", oldValue: "old" });
    const unrelated = record({
      target: document.createElement("div"),
      attributeName: "title",
      oldValue: "other",
    });
    const differentAttribute = record({
      target,
      attributeName: "class",
      oldValue: "other",
    });

    vi.mocked(attribute).mockReturnValue({} as Attr);

    onMutate(current, 0, [current, unrelated, differentAttribute]);

    expect(attribute).toHaveBeenCalledWith(target, "title");
    expect(executeRules).toHaveBeenCalledWith(
      MutationType.CHANGED,
      target,
      "title",
    );
  });

  it("executes changed rules when the attribute still exists and has no later matching record", () => {
    const target = document.createElement("div");

    vi.mocked(attribute).mockReturnValue({} as Attr);

    onMutate(
      record({ target, attributeName: "title", oldValue: "old" }),
      0,
      [],
    );

    expect(attribute).toHaveBeenCalledWith(target, "title");
    expect(executeRules).toHaveBeenCalledWith(
      MutationType.CHANGED,
      target,
      "title",
    );
  });

  it("executes removed rules when the attribute no longer exists and has no later matching record", () => {
    const target = document.createElement("div");

    vi.mocked(attribute).mockReturnValue(null);

    onMutate(
      record({ target, attributeName: "title", oldValue: "old" }),
      0,
      [],
    );

    expect(attribute).toHaveBeenCalledWith(target, "title");
    expect(executeRules).toHaveBeenCalledWith(
      MutationType.REMOVED | MutationType.REMOVED_ATTR,
      target,
      "title",
    );
  });

  it("ignores attribute mutations on non-element targets", () => {
    onMutate(
      record({
        target: document.createTextNode("text"),
        attributeName: "title",
        oldValue: "old",
      }),
      0,
      [],
    );

    expect(executeRules).not.toHaveBeenCalled();
    expect(attribute).not.toHaveBeenCalled();
  });

  it("ignores records without an attribute name", () => {
    onMutate(record({ attributeName: null, oldValue: "old" }), 0, []);

    expect(executeRules).not.toHaveBeenCalled();
    expect(attribute).not.toHaveBeenCalled();
  });
});
