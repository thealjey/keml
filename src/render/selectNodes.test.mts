import { describe, expect, it, vi } from "vitest";

import { selectNodes } from "./selectNodes.mts";

const mockEvaluate = (doc: Document, snapshot: Node[]) => {
  const evaluate = vi.fn(
    (
      _expression: string,
      _contextNode: Node,
      _resolver: XPathNSResolver | null,
      _type: number,
    ) => ({
      snapshotLength: snapshot.length,
      snapshotItem: (index: number) => snapshot[index] ?? null,
    }),
  );

  Object.defineProperty(doc, "evaluate", {
    configurable: true,
    value: evaluate,
  });

  return evaluate;
};

describe("selectNodes", () => {
  it("evaluates the XPath expression as an ordered snapshot", () => {
    const doc = document.implementation.createHTMLDocument();
    const cache = new Set<Node>();
    const evaluate = mockEvaluate(doc, []);

    const result = selectNodes(doc, "/html/body/node()", cache);

    expect(evaluate).toHaveBeenCalledExactlyOnceWith(
      "/html/body/node()",
      doc,
      null,
      7,
    );
    expect(result).toEqual([]);
  });

  it("returns selected original nodes and adds them to the cache", () => {
    const doc = document.implementation.createHTMLDocument();
    const first = doc.createElement("p");
    const second = doc.createElement("span");
    const cache = new Set<Node>();

    mockEvaluate(doc, [first, second]);

    const result = selectNodes(doc, "//node()", cache);

    expect(result).toEqual([first, second]);
    expect(result[0]).toBe(first);
    expect(result[1]).toBe(second);
    expect(cache.has(first)).toBe(true);
    expect(cache.has(second)).toBe(true);
  });

  it("deep-clones nodes that are already present in the cache", () => {
    const doc = document.implementation.createHTMLDocument();
    const original = doc.createElement("div");
    original.innerHTML = "<p>content</p>";
    const cache = new Set<Node>([original]);

    mockEvaluate(doc, [original]);

    const result = selectNodes(doc, "//div", cache);

    expect(result).toHaveLength(1);
    expect(result[0]).not.toBe(original);
    expect(result[0]).toEqual(original);
    expect(result[0]!.firstChild).not.toBe(original.firstChild);
    expect(result[0]!.textContent).toBe("content");
    expect(cache.size).toBe(1);
  });

  it("returns originals on the first selection and clones on subsequent selections", () => {
    const doc = document.implementation.createHTMLDocument();
    const original = doc.createElement("div");
    const cache = new Set<Node>();

    mockEvaluate(doc, [original]);

    const first = selectNodes(doc, "//div", cache);
    const second = selectNodes(doc, "//div", cache);

    expect(first[0]).toBe(original);
    expect(second[0]).not.toBe(original);
    expect(second[0]).toEqual(original);
  });

  it("preserves the document order of selected nodes", () => {
    const doc = document.implementation.createHTMLDocument();
    const nodes = [
      doc.createElement("p"),
      doc.createElement("span"),
      doc.createElement("strong"),
    ];
    const cache = new Set<Node>();

    mockEvaluate(doc, nodes);

    expect(selectNodes(doc, "//node()", cache)).toEqual(nodes);
  });

  it("returns an empty array when the XPath snapshot is empty", () => {
    const doc = document.implementation.createHTMLDocument();
    const cache = new Set<Node>();

    const evaluate = mockEvaluate(doc, []);

    expect(selectNodes(doc, "//missing", cache)).toEqual([]);
    expect(evaluate).toHaveBeenCalledOnce();
    expect(cache.size).toBe(0);
  });
});
