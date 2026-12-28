import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ attribute: vi.fn() }));

vi.mock("./attribute.mts", () => ({ attribute: mocks.attribute }));

import { findFirstEquivalentNode } from "./findFirstEquivalentNode.mts";

describe("findFirstEquivalentNode", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.attribute.mockImplementation((el: Element) =>
      el.getAttributeNode("key"),
    );
  });

  it("finds the first node with the same node name and key", () => {
    const first = document.createElement("div");
    first.setAttribute("key", "item");
    const second = document.createElement("span");
    second.setAttribute("key", "item");
    const target = document.createElement("div");
    target.setAttribute("key", "item");

    expect(findFirstEquivalentNode([first, second], target)).toEqual([
      first,
      0,
    ]);
  });

  it("matches nodes without key attributes", () => {
    const first = document.createElement("div");
    const target = document.createElement("div");

    expect(findFirstEquivalentNode([first], target)).toEqual([first, 0]);
  });

  it("does not match nodes with different node names", () => {
    const candidate = document.createElement("span");
    const target = document.createElement("div");

    expect(findFirstEquivalentNode([candidate], target)).toBeUndefined();
  });

  it("does not match nodes with different keys", () => {
    const candidate = document.createElement("div");
    candidate.setAttribute("key", "first");
    const target = document.createElement("div");
    target.setAttribute("key", "second");

    expect(findFirstEquivalentNode([candidate], target)).toBeUndefined();
  });

  it("starts searching at the supplied index", () => {
    const first = document.createElement("div");
    const second = document.createElement("div");
    const target = document.createElement("div");

    expect(findFirstEquivalentNode([first, second], target, 1)).toEqual([
      second,
      1,
    ]);
  });

  it("returns undefined when no nodes remain from the starting index", () => {
    const candidate = document.createElement("div");
    const target = document.createElement("div");

    expect(findFirstEquivalentNode([candidate], target, 1)).toBeUndefined();
  });
});
