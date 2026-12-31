import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  renderElements: [] as Element[],
  attribute: vi.fn(),
  hasToken: vi.fn(),
  log: vi.fn(),
  parseResults: vi.fn(),
  selectNodes: vi.fn(),
}));

vi.mock("../data.mts", () => ({ renderElements: mocks.renderElements }));

vi.mock("../util/attribute.mts", () => ({ attribute: mocks.attribute }));

vi.mock("../util/hasToken.mts", () => ({ hasToken: mocks.hasToken }));

vi.mock("../util/log.mts", () => ({ log: mocks.log }));

vi.mock("../util/parseHTML.mts", () => ({ parseResults: mocks.parseResults }));

vi.mock("./selectNodes.mts", () => ({ selectNodes: mocks.selectNodes }));

import { resolveRenderBatch } from "./resolveRenderBatch.mts";

describe("resolveRenderBatch", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.renderElements.length = 0;
    mocks.attribute.mockReturnValue(undefined);
    mocks.hasToken.mockReturnValue(false);
    mocks.parseResults.mockReturnValue([]);
    mocks.selectNodes.mockReturnValue([]);
  });

  it("parses the supplied results", () => {
    const results = ["result"];
    const cache = new Set<Node>();

    resolveRenderBatch({ actions: [], results } as any as RenderResults, cache);

    expect(mocks.parseResults).toHaveBeenCalledExactlyOnceWith(results);
  });

  it("skips elements whose render attribute does not match an action", () => {
    const el = document.createElement("div");
    const results = [document.implementation.createHTMLDocument()];
    const cache = new Set<Node>();

    mocks.renderElements.push(el);
    mocks.attribute.mockReturnValue({ value: "update" });
    mocks.parseResults.mockReturnValue(results);
    mocks.hasToken.mockReturnValue(false);

    const batch = resolveRenderBatch(
      { actions: ["other"], results: [] } as any as RenderResults,
      cache,
    );

    expect(mocks.hasToken).toHaveBeenCalledExactlyOnceWith(["other"], "update");
    expect(mocks.selectNodes).not.toHaveBeenCalled();
    expect(mocks.log).not.toHaveBeenCalled();
    expect(batch).toEqual([]);
  });

  it("selects the default path for matching elements without a select attribute", () => {
    const el = document.createElement("div");
    const doc = document.implementation.createHTMLDocument();
    const nodes = [document.createTextNode("content")];
    const cache = new Set<Node>();

    mocks.renderElements.push(el);
    mocks.attribute.mockImplementation((_el, name) =>
      name === "render" ? { value: "update" } : undefined,
    );
    mocks.hasToken.mockReturnValue(true);
    mocks.parseResults.mockReturnValue([doc]);
    mocks.selectNodes.mockReturnValue(nodes);

    const batch = resolveRenderBatch(
      { actions: ["update"], results: [] } as any as RenderResults,
      cache,
    );

    expect(mocks.attribute).toHaveBeenCalledWith(el, "render");
    expect(mocks.attribute).toHaveBeenCalledWith(el, "select");
    expect(mocks.log).toHaveBeenCalledExactlyOnceWith(
      el,
      "select/result",
      "/html/body/node()",
      doc,
    );
    expect(mocks.selectNodes).toHaveBeenCalledExactlyOnceWith(
      doc,
      "/html/body/node()",
      cache,
    );
    expect(batch).toEqual([[el, nodes]]);
  });

  it("uses the element's select attribute when specified", () => {
    const el = document.createElement("div");
    const doc = document.implementation.createHTMLDocument();
    const nodes = [document.createElement("span")];
    const cache = new Set<Node>();

    mocks.renderElements.push(el);
    mocks.attribute.mockImplementation((_el, name) => {
      if (name === "render") return { value: "update" };
      if (name === "select") return { value: "//span" };
      return undefined;
    });
    mocks.hasToken.mockReturnValue(true);
    mocks.parseResults.mockReturnValue([doc]);
    mocks.selectNodes.mockReturnValue(nodes);

    const batch = resolveRenderBatch(
      { actions: ["update"], results: [] } as any as RenderResults,
      cache,
    );

    expect(mocks.selectNodes).toHaveBeenCalledExactlyOnceWith(
      doc,
      "//span",
      cache,
    );
    expect(mocks.log).toHaveBeenCalledExactlyOnceWith(
      el,
      "select/result",
      "//span",
      doc,
    );
    expect(batch).toEqual([[el, nodes]]);
  });

  it("creates an update for each document", () => {
    const el = document.createElement("div");
    const firstDoc = document.implementation.createHTMLDocument();
    const secondDoc = document.implementation.createHTMLDocument();
    const firstNodes = [document.createTextNode("first")];
    const secondNodes = [document.createTextNode("second")];
    const cache = new Set<Node>();

    mocks.renderElements.push(el);
    mocks.attribute.mockImplementation((_el, name) =>
      name === "render" ? { value: "update" } : undefined,
    );
    mocks.hasToken.mockReturnValue(true);
    mocks.parseResults.mockReturnValue([firstDoc, secondDoc]);
    mocks.selectNodes
      .mockReturnValueOnce(firstNodes)
      .mockReturnValueOnce(secondNodes);

    const batch = resolveRenderBatch(
      { actions: ["update"], results: [] } as any as RenderResults,
      cache,
    );

    expect(mocks.selectNodes).toHaveBeenNthCalledWith(
      1,
      firstDoc,
      "/html/body/node()",
      cache,
    );
    expect(mocks.selectNodes).toHaveBeenNthCalledWith(
      2,
      secondDoc,
      "/html/body/node()",
      cache,
    );
    expect(batch).toEqual([
      [el, firstNodes],
      [el, secondNodes],
    ]);
  });

  it("uses the same cache for every selected element and document", () => {
    const first = document.createElement("div");
    const second = document.createElement("section");
    const firstDoc = document.implementation.createHTMLDocument();
    const secondDoc = document.implementation.createHTMLDocument();
    const cache = new Set<Node>();

    mocks.renderElements.push(first, second);
    mocks.attribute.mockImplementation((el, name) =>
      name === "render" ?
        { value: el === first ? "first" : "second" }
      : undefined,
    );
    mocks.hasToken.mockReturnValue(true);
    mocks.parseResults.mockReturnValue([firstDoc, secondDoc]);

    resolveRenderBatch(
      { actions: ["first", "second"], results: [] } as any as RenderResults,
      cache,
    );

    expect(mocks.selectNodes).toHaveBeenCalledTimes(4);
    for (const call of mocks.selectNodes.mock.calls) {
      expect(call[2]).toBe(cache);
    }
  });
});
