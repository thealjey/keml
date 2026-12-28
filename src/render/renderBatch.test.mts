import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  attribute: vi.fn(),
  addTransition: vi.fn(),
  patchers: {
    after: vi.fn(),
    append: vi.fn(),
    before: vi.fn(),
    prepend: vi.fn(),
    replaceChildren: vi.fn(),
    replaceWith: vi.fn(),
  },
}));

vi.mock("../util/attribute.mts", () => ({ attribute: mocks.attribute }));

vi.mock("./patchers.mts", () => ({ patchers: mocks.patchers }));

vi.mock("./transition.mts", () => ({ addTransition: mocks.addTransition }));

import { renderBatch } from "./renderBatch.mts";

describe("renderBatch", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.attribute.mockReturnValue(null);
    mocks.addTransition.mockReturnValue(false);
  });

  it("uses replaceChildren when position is absent", () => {
    const el = document.createElement("div");
    const nodes = [document.createElement("span")];

    renderBatch([[el, nodes]]);

    expect(mocks.attribute).toHaveBeenCalledExactlyOnceWith(el, "position");
    expect(mocks.patchers.replaceChildren).toHaveBeenCalledExactlyOnceWith(
      el,
      nodes,
    );
    expect(mocks.addTransition).toHaveBeenCalledExactlyOnceWith(
      mocks.patchers.replaceChildren,
      el,
      nodes,
    );
  });

  it("uses replaceChildren when position is unrecognized", () => {
    const el = document.createElement("div");
    const nodes = [document.createElement("span")];

    mocks.attribute.mockReturnValue({ name: "position", value: "unknown" });

    renderBatch([[el, nodes]]);

    expect(mocks.patchers.replaceChildren).toHaveBeenCalledExactlyOnceWith(
      el,
      nodes,
    );
    expect(mocks.addTransition).toHaveBeenCalledExactlyOnceWith(
      mocks.patchers.replaceChildren,
      el,
      nodes,
    );
  });

  it.each([
    ["after", "after"],
    ["append", "append"],
    ["before", "before"],
    ["prepend", "prepend"],
    ["replaceChildren", "replaceChildren"],
    ["replaceWith", "replaceWith"],
  ] as const)(
    "uses the %s patcher for position %s",
    (position, patcherName) => {
      const el = document.createElement("div");
      const nodes = [document.createElement("span")];

      mocks.attribute.mockReturnValue({ name: "position", value: position });

      renderBatch([[el, nodes]]);

      expect(mocks.patchers[patcherName]).toHaveBeenCalledExactlyOnceWith(
        el,
        nodes,
      );
      expect(mocks.addTransition).toHaveBeenCalledExactlyOnceWith(
        mocks.patchers[patcherName],
        el,
        nodes,
      );

      for (const [name, patcher] of Object.entries(mocks.patchers)) {
        if (name !== patcherName) expect(patcher).not.toHaveBeenCalled();
      }
    },
  );

  it("applies the patcher immediately when no transition is added", () => {
    const el = document.createElement("div");
    const nodes = [document.createElement("span")];
    const order: string[] = [];

    mocks.attribute.mockReturnValue({ name: "position", value: "append" });
    mocks.addTransition.mockImplementation(() => {
      order.push("transition");
      return false;
    });
    mocks.patchers.append.mockImplementation(() => order.push("patch"));

    renderBatch([[el, nodes]]);

    expect(order).toEqual(["transition", "patch"]);
  });

  it("does not apply the patcher immediately when a transition is added", () => {
    const el = document.createElement("div");
    const nodes = [document.createElement("span")];

    mocks.attribute.mockReturnValue({ name: "position", value: "append" });
    mocks.addTransition.mockReturnValue(true);

    renderBatch([[el, nodes]]);

    expect(mocks.addTransition).toHaveBeenCalledExactlyOnceWith(
      mocks.patchers.append,
      el,
      nodes,
    );
    expect(mocks.patchers.append).not.toHaveBeenCalled();
  });

  it("processes every entry in the batch in order", () => {
    const first = document.createElement("div");
    const second = document.createElement("div");
    const firstNodes = [document.createElement("span")];
    const secondNodes = [document.createElement("p")];
    const order: Element[] = [];

    mocks.attribute.mockImplementation(el =>
      el === first ?
        { name: "position", value: "append" }
      : { name: "position", value: "prepend" },
    );
    mocks.addTransition.mockImplementation((_patcher, el) => {
      order.push(el);
      return true;
    });

    renderBatch([
      [first, firstNodes],
      [second, secondNodes],
    ]);

    expect(order).toEqual([first, second]);
    expect(mocks.patchers.append).not.toHaveBeenCalled();
    expect(mocks.patchers.prepend).not.toHaveBeenCalled();
    expect(mocks.addTransition).toHaveBeenNthCalledWith(
      1,
      mocks.patchers.append,
      first,
      firstNodes,
    );
    expect(mocks.addTransition).toHaveBeenNthCalledWith(
      2,
      mocks.patchers.prepend,
      second,
      secondNodes,
    );
  });

  it("does nothing for an empty batch", () => {
    renderBatch([]);

    expect(mocks.attribute).not.toHaveBeenCalled();
    expect(mocks.addTransition).not.toHaveBeenCalled();

    for (const patcher of Object.values(mocks.patchers)) {
      expect(patcher).not.toHaveBeenCalled();
    }
  });
});
