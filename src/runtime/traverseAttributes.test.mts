import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./executeRules.mts", () => ({ executeRules: vi.fn() }));

import { executeRules } from "./executeRules.mts";
import { traverseAttributes } from "./traverseAttributes.mts";

describe("traverseAttributes", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("executes rules for attributes on the root and descendant elements", () => {
    const root = document.createElement("div");
    root.setAttribute("id", "root");

    const child = document.createElement("span");
    child.setAttribute("class", "child");

    const grandchild = document.createElement("button");
    grandchild.setAttribute("disabled", "");

    child.append(grandchild);
    root.append(child);

    const context = {} as AttrContext;

    traverseAttributes(1, [root], context);

    expect(executeRules).toHaveBeenCalledTimes(3);
    expect(executeRules).toHaveBeenNthCalledWith(1, 1, root, "id", context);
    expect(executeRules).toHaveBeenNthCalledWith(2, 1, child, "class", context);
    expect(executeRules).toHaveBeenNthCalledWith(
      3,
      1,
      grandchild,
      "disabled",
      context,
    );
  });

  it("traverses each element in an array-like collection", () => {
    const first = document.createElement("div");
    first.setAttribute("id", "first");

    const second = document.createElement("span");
    second.setAttribute("title", "second");

    const nodes = { 0: first, 1: second, length: 2 };

    traverseAttributes(1, nodes);

    expect(executeRules).toHaveBeenCalledTimes(2);
    expect(executeRules).toHaveBeenNthCalledWith(1, 1, first, "id", undefined);
    expect(executeRules).toHaveBeenNthCalledWith(
      2,
      1,
      second,
      "title",
      undefined,
    );
  });

  it("skips nodes that are not elements", () => {
    const text = document.createTextNode("text");
    const comment = document.createComment("comment");
    const el = document.createElement("div");
    el.setAttribute("id", "element");

    traverseAttributes(1, [text, comment, el]);

    expect(executeRules).toHaveBeenCalledOnce();
    expect(executeRules).toHaveBeenCalledWith(1, el, "id", undefined);
  });

  it("does nothing for an empty collection", () => {
    traverseAttributes(1, []);

    expect(executeRules).not.toHaveBeenCalled();
  });

  it("does nothing when an element has no attributes", () => {
    traverseAttributes(1, [document.createElement("div")]);

    expect(executeRules).not.toHaveBeenCalled();
  });

  it("uses the supplied mutation mask", () => {
    const el = document.createElement("div");
    el.setAttribute("id", "test");

    traverseAttributes(42, [el]);

    expect(executeRules).toHaveBeenCalledWith(42, el, "id", undefined);
  });
});
