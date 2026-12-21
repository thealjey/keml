import { describe, expect, it, vi } from "vitest";
import { selectNodes } from "./selectNodes.mts";

describe("selectNodes", () => {
  it("returns selected nodes and adds them to the cache", () => {
    const doc = document.implementation.createHTMLDocument();
    doc.body.innerHTML = "<div><span>one</span></div><p>two</p>";
    const nodes = [
      doc.documentElement,
      doc.head,
      doc.body,
      doc.querySelector("div")!,
      doc.querySelector("span")!,
      doc.querySelector("p")!,
    ];
    doc.evaluate = vi.fn(() => ({
      snapshotLength: nodes.length,
      snapshotItem: (i: number) => nodes[i],
    })) as unknown as typeof doc.evaluate;

    const cache = new Set<Node>();
    const result = selectNodes(doc, "//*", cache);

    expect(result).toEqual(nodes);
    expect(result.every((node, i) => node === nodes[i])).toBe(true);
    expect(cache).toEqual(new Set(nodes));
    expect(doc.evaluate).toHaveBeenCalledWith("//*", doc, null, 7);
  });

  it("returns deep clones of nodes already in the cache", () => {
    const doc = document.implementation.createHTMLDocument();
    doc.body.innerHTML = "<div><span>hello</span></div>";
    const original = doc.querySelector("div")!;
    doc.evaluate = vi.fn(() => ({
      snapshotLength: 1,
      snapshotItem: () => original,
    })) as unknown as typeof doc.evaluate;

    const [node] = selectNodes(doc, "//div", new Set([original]));

    expect(node).not.toBe(original);
    expect(node).toEqual(original);
    expect(node!.firstChild).not.toBe(original.firstChild);
  });

  it("returns an empty array when nothing matches", () => {
    const doc = document.implementation.createHTMLDocument();
    doc.evaluate = vi.fn(() => ({
      snapshotLength: 0,
      snapshotItem: () => null,
    })) as unknown as typeof doc.evaluate;

    expect(selectNodes(doc, "//missing", new Set())).toEqual([]);
  });
});
