import { describe, expect, it } from "vitest";
import { findFirstEquivalentNode } from "./findFirstEquivalentNode.mts";

describe("findFirstEquivalentNode", () => {
  it("finds the first node with the same node name and key", () => {
    const nodes = document.createElement("div");
    nodes.innerHTML = '<span key="a"></span><span key="b"></span>';
    const node = document.createElement("span");
    node.setAttribute("key", "b");

    expect(findFirstEquivalentNode(nodes.childNodes, node)).toEqual([
      nodes.childNodes[1],
      1,
    ]);
  });

  it("matches nodes without keys", () => {
    const nodes = document.createElement("div");
    nodes.innerHTML = "<span></span>";
    const node = document.createElement("span");

    expect(findFirstEquivalentNode(nodes.childNodes, node)).toEqual([
      nodes.firstChild,
      0,
    ]);
  });

  it("doesn't match nodes with different node names or keys", () => {
    const nodes = document.createElement("div");
    nodes.innerHTML = '<div key="a"></div><span key="b"></span>';
    const node = document.createElement("span");
    node.setAttribute("key", "a");

    expect(findFirstEquivalentNode(nodes.childNodes, node)).toBeUndefined();
  });

  it("starts searching at the given index", () => {
    const nodes = document.createElement("div");
    nodes.innerHTML = '<span key="a"></span><span key="a"></span>';
    const node = document.createElement("span");
    node.setAttribute("key", "a");

    expect(findFirstEquivalentNode(nodes.childNodes, node, 1)).toEqual([
      nodes.childNodes[1],
      1,
    ]);
  });

  it("returns undefined when the start index is beyond the nodes", () => {
    const nodes = document.createElement("div");
    nodes.innerHTML = "<span></span>";
    const node = document.createElement("span");

    expect(findFirstEquivalentNode(nodes.childNodes, node, 1)).toBeUndefined();
  });
});
