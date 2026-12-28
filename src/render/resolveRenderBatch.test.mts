import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  renderElements: [] as Element[],
  attribute: vi.fn(),
  hasToken: vi.fn(),
  log: vi.fn(),
  selectNodes: vi.fn(),
}));

vi.mock("../data.mts", () => ({ renderElements: mocks.renderElements }));

vi.mock("../util/attribute.mts", () => ({ attribute: mocks.attribute }));

vi.mock("../util/hasToken.mts", () => ({ hasToken: mocks.hasToken }));

vi.mock("../util/log.mts", () => ({ log: mocks.log }));

vi.mock("./selectNodes.mts", () => ({ selectNodes: mocks.selectNodes }));

import { resolveRenderBatch } from "./resolveRenderBatch.mts";

describe("resolveRenderBatch", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.renderElements.length = 0;
    mocks.attribute.mockReturnValue(null);
    mocks.hasToken.mockReturnValue(false);
    mocks.selectNodes.mockReturnValue([]);
  });

  it("returns an empty batch when there are no render elements", () => {
    const el = document.createElement("div");
    const cache = new Set<Node>();

    const result = resolveRenderBatch(
      { el, isFailure: false, docs: [document] } as any,
      cache,
    );

    expect(result).toEqual([]);
    expect(mocks.hasToken).not.toHaveBeenCalled();
    expect(mocks.selectNodes).not.toHaveBeenCalled();
  });

  it("matches success actions and selects nodes from each document", () => {
    const source = document.createElement("form");
    const firstRender = document.createElement("div");
    const secondRender = document.createElement("section");
    const firstDoc = document.implementation.createHTMLDocument("first");
    const secondDoc = document.implementation.createHTMLDocument("second");
    const cache = new Set<Node>();
    const firstNodes = [document.createElement("p")];
    const secondNodes = [document.createElement("span")];

    mocks.renderElements.push(firstRender, secondRender);
    mocks.attribute.mockImplementation((el, name) => {
      if (el === source && name === "success") return { value: "save" };
      if (el === source && name === "result") return { value: "update" };
      if (el === firstRender && name === "render") return { value: "save" };
      if (el === firstRender && name === "select") return { value: "//p" };
      if (el === secondRender && name === "render") return { value: "update" };
      if (el === secondRender && name === "select") return { value: "//span" };
      return null;
    });
    mocks.hasToken.mockImplementation((actions, token) =>
      actions.includes(token),
    );
    mocks.selectNodes.mockImplementation((doc, select) => {
      if (doc === firstDoc && select === "//p") return firstNodes;
      if (doc === secondDoc && select === "//p") return secondNodes;
      if (doc === firstDoc && select === "//span") return firstNodes;
      if (doc === secondDoc && select === "//span") return secondNodes;
      return [];
    });

    const result = resolveRenderBatch(
      { el: source, isFailure: false, docs: [firstDoc, secondDoc] } as any,
      cache,
    );

    expect(mocks.hasToken).toHaveBeenCalledWith("save update", "save");
    expect(mocks.hasToken).toHaveBeenCalledWith("save update", "update");
    expect(mocks.selectNodes).toHaveBeenNthCalledWith(
      1,
      firstDoc,
      "//p",
      cache,
    );
    expect(mocks.selectNodes).toHaveBeenNthCalledWith(
      2,
      secondDoc,
      "//p",
      cache,
    );
    expect(mocks.selectNodes).toHaveBeenNthCalledWith(
      3,
      firstDoc,
      "//span",
      cache,
    );
    expect(mocks.selectNodes).toHaveBeenNthCalledWith(
      4,
      secondDoc,
      "//span",
      cache,
    );
    expect(result).toEqual([
      [firstRender, firstNodes],
      [firstRender, secondNodes],
      [secondRender, firstNodes],
      [secondRender, secondNodes],
    ]);
    expect(mocks.log).toHaveBeenCalledTimes(4);
  });

  it("uses failure actions instead of success actions when the operation failed", () => {
    const source = document.createElement("form");
    const renderEl = document.createElement("div");
    const doc = document.implementation.createHTMLDocument();
    const nodes = [document.createElement("p")];

    mocks.renderElements.push(renderEl);
    mocks.attribute.mockImplementation((el, name) => {
      if (el === source && name === "failure") return { value: "recover" };
      if (el === source && name === "success") return { value: "save" };
      if (el === renderEl && name === "render") return { value: "recover" };
      return null;
    });
    mocks.hasToken.mockReturnValue(true);
    mocks.selectNodes.mockReturnValue(nodes);

    const result = resolveRenderBatch(
      { el: source, isFailure: true, docs: [doc] } as any,
      new Set(),
    );

    expect(mocks.attribute).toHaveBeenCalledWith(source, "failure");
    expect(mocks.attribute).not.toHaveBeenCalledWith(source, "success");
    expect(result).toEqual([[renderEl, nodes]]);
  });

  it("uses the default selector when select is absent", () => {
    const source = document.createElement("form");
    const renderEl = document.createElement("div");
    const doc = document.implementation.createHTMLDocument();
    const cache = new Set<Node>();

    mocks.renderElements.push(renderEl);
    mocks.attribute.mockImplementation((el, name) => {
      if (el === source && name === "success") return { value: "save" };
      if (el === renderEl && name === "render") return { value: "save" };
      return null;
    });
    mocks.hasToken.mockReturnValue(true);

    resolveRenderBatch(
      { el: source, isFailure: false, docs: [doc] } as any,
      cache,
    );

    expect(mocks.selectNodes).toHaveBeenCalledExactlyOnceWith(
      doc,
      "/html/body/node()",
      cache,
    );
  });

  it("does not select nodes when no render action matches", () => {
    const source = document.createElement("form");
    const renderEl = document.createElement("div");

    mocks.renderElements.push(renderEl);
    mocks.attribute.mockImplementation((el, name) => {
      if (el === source && name === "success") return { value: "save" };
      if (el === source && name === "result") return { value: "update" };
      if (el === renderEl && name === "render") return { value: "other" };
      return null;
    });
    mocks.hasToken.mockReturnValue(false);

    const result = resolveRenderBatch(
      { el: source, isFailure: false, docs: [document] } as any,
      new Set(),
    );

    expect(result).toEqual([]);
    expect(mocks.selectNodes).not.toHaveBeenCalled();
    expect(mocks.log).not.toHaveBeenCalled();
  });

  it("does not select nodes when there are no documents", () => {
    const source = document.createElement("form");
    const renderEl = document.createElement("div");

    mocks.renderElements.push(renderEl);
    mocks.attribute.mockImplementation((el, name) => {
      if (el === source && name === "success") return { value: "save" };
      if (el === renderEl && name === "render") return { value: "save" };
      return null;
    });
    mocks.hasToken.mockReturnValue(true);

    const result = resolveRenderBatch(
      { el: source, isFailure: false, docs: [] } as any,
      new Set(),
    );

    expect(result).toEqual([]);
    expect(mocks.hasToken).toHaveBeenCalledOnce();
    expect(mocks.selectNodes).not.toHaveBeenCalled();
    expect(mocks.log).not.toHaveBeenCalled();
  });

  it("passes the same cache to every selection", () => {
    const source = document.createElement("form");
    const first = document.createElement("div");
    const second = document.createElement("div");
    const docs = [
      document.implementation.createHTMLDocument("first"),
      document.implementation.createHTMLDocument("second"),
    ];
    const cache = new Set<Node>();

    mocks.renderElements.push(first, second);
    mocks.attribute.mockImplementation((el, name) => {
      if (el === source && name === "success") return { value: "save" };
      if (el === first && name === "render") return { value: "save" };
      if (el === second && name === "render") return { value: "save" };
      return null;
    });
    mocks.hasToken.mockReturnValue(true);

    resolveRenderBatch({ el: source, isFailure: false, docs } as any, cache);

    expect(mocks.selectNodes).toHaveBeenCalledTimes(4);
    for (const call of mocks.selectNodes.mock.calls) {
      expect(call[2]).toBe(cache);
    }
  });
});
