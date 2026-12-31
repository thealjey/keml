import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ patch: vi.fn(), addTransition: vi.fn() }));

vi.mock("./patchers.mts", () => ({ patch: mocks.patch }));

vi.mock("./transition.mts", () => ({ addTransition: mocks.addTransition }));

import { renderBatch } from "./renderBatch.mts";

describe("renderBatch", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.addTransition.mockReturnValue(false);
  });

  it("queues an update for a view transition", () => {
    const el = document.createElement("div");
    const nodes = [document.createTextNode("content")];

    mocks.addTransition.mockReturnValue(1);

    renderBatch([[el, nodes]]);

    expect(mocks.addTransition).toHaveBeenCalledExactlyOnceWith(el, nodes);
    expect(mocks.patch).not.toHaveBeenCalled();
  });

  it("patches the element when addTransition does not queue the update", () => {
    const el = document.createElement("div");
    const nodes = [document.createTextNode("content")];

    renderBatch([[el, nodes]]);

    expect(mocks.addTransition).toHaveBeenCalledExactlyOnceWith(el, nodes);
    expect(mocks.patch).toHaveBeenCalledExactlyOnceWith(el, nodes);
  });

  it("processes every entry in the batch", () => {
    const first = document.createElement("div");
    const second = document.createElement("section");
    const firstNodes = [document.createTextNode("first")];
    const secondNodes = [document.createTextNode("second")];

    mocks.addTransition.mockReturnValueOnce(1).mockReturnValueOnce(false);

    renderBatch([
      [first, firstNodes],
      [second, secondNodes],
    ]);

    expect(mocks.addTransition).toHaveBeenNthCalledWith(1, first, firstNodes);
    expect(mocks.addTransition).toHaveBeenNthCalledWith(2, second, secondNodes);

    expect(mocks.patch).toHaveBeenCalledExactlyOnceWith(second, secondNodes);
  });

  it("does nothing for an empty batch", () => {
    renderBatch([]);

    expect(mocks.addTransition).not.toHaveBeenCalled();
    expect(mocks.patch).not.toHaveBeenCalled();
  });
});
