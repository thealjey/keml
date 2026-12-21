import { describe, expect, it, vi } from "vitest";

vi.mock("./transition.mts", () => ({ addTransition: vi.fn() }));

import { renderBatch } from "./renderBatch.mts";
import { addTransition } from "./transition.mts";

describe("renderBatch", () => {
  it("does nothing for an empty batch", () => {
    renderBatch([]);

    expect(addTransition).not.toHaveBeenCalled();
  });

  it.each([
    ["after", (el: Element, nodes: Node[]) => el.after(...nodes)],
    ["append", (el: Element, nodes: Node[]) => el.append(...nodes)],
    ["before", (el: Element, nodes: Node[]) => el.before(...nodes)],
    ["prepend", (el: Element, nodes: Node[]) => el.prepend(...nodes)],
    ["replaceWith", (el: Element, nodes: Node[]) => el.replaceWith(...nodes)],
    [
      "replaceChildren",
      (el: Element, nodes: Node[]) => el.replaceChildren(...nodes),
    ],
  ] as const)("uses the %s patcher", (_position, apply) => {
    const parent = document.createElement("div");
    const el = document.createElement("div");
    const existing = document.createElement("i");
    const nodes = [document.createElement("span")];

    parent.append(el);
    el.append(existing);

    apply(parent, [el]);
    vi.mocked(addTransition).mockReturnValueOnce(false as any);

    renderBatch([[el, nodes]]);
  });

  it.each([undefined, "invalid"])(
    "defaults to replaceChildren when position is %s",
    position => {
      const el = document.createElement("div");
      if (position) el.setAttribute("position", position);
      const nodes = [document.createElement("span")];

      renderBatch([[el, nodes]]);

      expect(el.firstChild).toBe(nodes[0]);
    },
  );

  it("applies the patch immediately when no transition is added", () => {
    vi.mocked(addTransition).mockReturnValueOnce(false as any);

    const el = document.createElement("div");
    const nodes = [document.createElement("span")];

    renderBatch([[el, nodes]]);

    expect(el.firstChild).toBe(nodes[0]);
  });

  it("defers the patch when a transition is added", () => {
    vi.mocked(addTransition).mockReturnValueOnce(1);

    const el = document.createElement("div");
    const nodes = [document.createElement("span")];

    renderBatch([[el, nodes]]);

    expect(el.childNodes).toHaveLength(0);
  });
});
