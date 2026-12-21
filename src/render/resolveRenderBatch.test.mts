import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("../data.mts", () => ({ renderElements: new Set<Element>() }));

vi.mock("../util/log.mts", () => ({ log: vi.fn() }));

vi.mock("./selectNodes.mts", () => ({ selectNodes: vi.fn(() => []) }));

import { renderElements } from "../data.mts";
import { log } from "../util/log.mts";
import { resolveRenderBatch } from "./resolveRenderBatch.mts";
import { selectNodes } from "./selectNodes.mts";

describe("resolveRenderBatch", () => {
  beforeEach(() => {
    renderElements.clear();
    vi.resetAllMocks();
  });

  it("returns an empty batch when there are no render elements", () => {
    const el = document.createElement("div");

    expect(
      resolveRenderBatch(
        { el, isFailure: false, docs: [] } as any as RenderPayload,
        new Set(),
      ),
    ).toEqual([]);
  });

  it("selects elements matching success actions", () => {
    const el = document.createElement("div");
    el.setAttribute("success", "load");

    const renderEl = document.createElement("div");
    renderEl.setAttribute("render", "load");
    renderElements.add(renderEl);

    const nodes = [document.createElement("span")];
    vi.mocked(selectNodes).mockReturnValue(nodes);

    expect(
      resolveRenderBatch(
        { el, isFailure: false, docs: [document] } as any as RenderPayload,
        new Set(),
      ),
    ).toEqual([[renderEl, nodes]]);
  });

  it("selects elements matching failure actions instead of success actions", () => {
    const el = document.createElement("div");
    el.setAttribute("success", "load");
    el.setAttribute("failure", "error");

    const successEl = document.createElement("div");
    successEl.setAttribute("render", "load");

    const failureEl = document.createElement("div");
    failureEl.setAttribute("render", "error");

    renderElements.add(successEl);
    renderElements.add(failureEl);

    expect(
      resolveRenderBatch(
        { el, isFailure: true, docs: [document] } as any as RenderPayload,
        new Set(),
      ),
    ).toEqual([[failureEl, []]]);
  });

  it.each([false, true])(
    "includes result actions when isFailure is %s",
    isFailure => {
      const el = document.createElement("div");
      el.setAttribute("success", "load");
      el.setAttribute("failure", "error");
      el.setAttribute("result", "complete");

      const renderEl = document.createElement("div");
      renderEl.setAttribute("render", "complete");
      renderElements.add(renderEl);

      expect(
        resolveRenderBatch(
          { el, isFailure, docs: [document] } as any as RenderPayload,
          new Set(),
        ),
      ).toEqual([[renderEl, []]]);
    },
  );

  it("ignores elements with nonmatching actions", () => {
    const el = document.createElement("div");
    el.setAttribute("success", "load");

    const renderEl = document.createElement("div");
    renderEl.setAttribute("render", "other");
    renderElements.add(renderEl);

    expect(
      resolveRenderBatch(
        { el, isFailure: false, docs: [document] } as any as RenderPayload,
        new Set(),
      ),
    ).toEqual([]);

    expect(selectNodes).not.toHaveBeenCalled();
  });

  it("uses the default selector when select is missing", () => {
    const el = document.createElement("div");
    el.setAttribute("success", "load");

    const renderEl = document.createElement("div");
    renderEl.setAttribute("render", "load");
    renderElements.add(renderEl);

    resolveRenderBatch(
      { el, isFailure: false, docs: [document] } as any as RenderPayload,
      new Set(),
    );

    expect(selectNodes).toHaveBeenCalledWith(
      document,
      "/html/body/node()",
      expect.any(Set),
    );
  });

  it("uses an explicitly specified selector", () => {
    const el = document.createElement("div");
    el.setAttribute("success", "load");

    const renderEl = document.createElement("div");
    renderEl.setAttribute("render", "load");
    renderEl.setAttribute("select", "//main/node()");
    renderElements.add(renderEl);

    resolveRenderBatch(
      { el, isFailure: false, docs: [document] } as any as RenderPayload,
      new Set(),
    );

    expect(selectNodes).toHaveBeenCalledWith(
      document,
      "//main/node()",
      expect.any(Set),
    );
  });

  it("creates batches for every matching element and document in order", () => {
    const el = document.createElement("div");
    el.setAttribute("success", "load");

    const first = document.createElement("div");
    first.setAttribute("render", "load");

    const second = document.createElement("span");
    second.setAttribute("render", "load");

    renderElements.add(first);
    renderElements.add(second);

    const firstDoc = document.implementation.createHTMLDocument();
    const secondDoc = document.implementation.createHTMLDocument();
    const firstNodes = [document.createElement("p")];
    const secondNodes = [document.createElement("b")];

    vi.mocked(selectNodes)
      .mockReturnValueOnce(firstNodes)
      .mockReturnValueOnce(secondNodes)
      .mockReturnValueOnce([])
      .mockReturnValueOnce([]);

    const batch = resolveRenderBatch(
      {
        el,
        isFailure: false,
        docs: [firstDoc, secondDoc],
      } as any as RenderPayload,
      new Set(),
    );

    expect(batch).toEqual([
      [first, firstNodes],
      [first, secondNodes],
      [second, []],
      [second, []],
    ]);
  });

  it("passes the same cache to every selection", () => {
    const el = document.createElement("div");
    el.setAttribute("success", "load");

    const renderEl = document.createElement("div");
    renderEl.setAttribute("render", "load");
    renderElements.add(renderEl);

    const cache = new Set<Node>();
    const docs = [
      document.implementation.createHTMLDocument(),
      document.implementation.createHTMLDocument(),
    ];

    resolveRenderBatch(
      { el, isFailure: false, docs } as any as RenderPayload,
      cache,
    );

    expect(selectNodes).toHaveBeenNthCalledWith(
      1,
      docs[0],
      "/html/body/node()",
      cache,
    );
    expect(selectNodes).toHaveBeenNthCalledWith(
      2,
      docs[1],
      "/html/body/node()",
      cache,
    );
  });

  it("logs each selection before selecting nodes", () => {
    const el = document.createElement("div");
    el.setAttribute("success", "load");

    const renderEl = document.createElement("div");
    renderEl.setAttribute("render", "load");
    renderElements.add(renderEl);

    resolveRenderBatch(
      { el, isFailure: false, docs: [document] } as any as RenderPayload,
      new Set(),
    );

    expect(log).toHaveBeenCalledWith(
      renderEl,
      "select/result",
      "/html/body/node()",
      document,
    );
    // @ts-ignore
    expect(log.mock.invocationCallOrder[0]).toBeLessThan(
      // @ts-ignore
      vi.mocked(selectNodes).mock.invocationCallOrder[0],
    );
  });
});
