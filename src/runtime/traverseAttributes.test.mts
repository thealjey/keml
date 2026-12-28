import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ executeRules: vi.fn() }));

vi.mock("./executeRules.mts", () => ({ executeRules: mocks.executeRules }));

import { traverseAttributes } from "./traverseAttributes.mts";

describe("traverseAttributes", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("executes rules for every attribute on each element and descendant", () => {
    const first = document.createElement("div");
    first.setAttribute("id", "first");
    first.setAttribute("class", "one");

    const child = document.createElement("span");
    child.setAttribute("title", "child");
    first.append(child);

    const second = document.createElement("p");
    second.setAttribute("data-test", "second");

    traverseAttributes(7, [first, second]);

    expect(mocks.executeRules.mock.calls).toEqual([
      [7, first, "id", undefined],
      [7, first, "class", undefined],
      [7, child, "title", undefined],
      [7, second, "data-test", undefined],
    ]);
  });

  it("passes the supplied context to executeRules", () => {
    const el = document.createElement("input");
    el.setAttribute("name", "email");

    const context = { formData: new FormData() };

    traverseAttributes(3, [el], context);

    expect(mocks.executeRules).toHaveBeenCalledWith(3, el, "name", context);
  });

  it("includes the root element when it is an element", () => {
    const el = document.createElement("div");
    el.setAttribute("title", "root");

    traverseAttributes(1, [el]);

    expect(mocks.executeRules).toHaveBeenCalledExactlyOnceWith(
      1,
      el,
      "title",
      undefined,
    );
  });

  it("does not execute rules for nodes without element descendants", () => {
    const text = document.createTextNode("text");
    const comment = document.createComment("comment");

    traverseAttributes(1, [text, comment]);

    expect(mocks.executeRules).not.toHaveBeenCalled();
  });

  it("handles an empty node collection", () => {
    traverseAttributes(1, []);

    expect(mocks.executeRules).not.toHaveBeenCalled();
  });
});
