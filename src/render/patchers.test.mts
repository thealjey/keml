import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  renderEvent: undefined as Event | undefined,
  attribute: vi.fn(),
  findFirstEquivalentNode: vi.fn(),
  disableState: vi.fn(),
}));

vi.mock("../data.mts", () => ({
  get renderEvent() {
    return mocks.renderEvent;
  },
}));

vi.mock("../util/attribute.mts", () => ({ attribute: mocks.attribute }));

vi.mock("../util/findFirstEquivalentNode.mts", () => ({
  findFirstEquivalentNode: mocks.findFirstEquivalentNode,
}));

vi.mock("./state.mts", () => ({ disableState: mocks.disableState }));

import { patch, patchers } from "./patchers.mts";

const createElement = (name: string, text = "") => {
  const el = document.createElement(name);
  el.textContent = text;
  return el;
};

const children = (el: Element) => [...el.childNodes];

beforeEach(() => {
  const event = document.createEvent("Event");
  event.initEvent("render");

  mocks.renderEvent = event;

  mocks.attribute.mockReset();
  mocks.findFirstEquivalentNode.mockReset();
  mocks.disableState.mockReset();

  mocks.attribute.mockImplementation(
    (el: Element, what: string | Attr, value?: string | null) => {
      const name = typeof what === "string" ? what : what.name;

      if (value === null) {
        el.removeAttribute(name);
      } else if (value !== undefined) {
        el.setAttribute(name, value);
      } else {
        return el.getAttributeNode(name);
      }
    },
  );

  mocks.findFirstEquivalentNode.mockImplementation(
    (nodes: NodeList | Node[], node: Node, start = 0) => {
      for (let i = start; i < nodes.length; ++i) {
        if (nodes[i]!.nodeName === node.nodeName) {
          return [nodes[i], i];
        }
      }

      return undefined;
    },
  );
});

describe("patchers.after", () => {
  it("inserts nodes immediately after the reference node", () => {
    const parent = createElement("div");
    const reference = createElement("span", "reference");
    const first = createElement("span", "first");
    const second = createElement("span", "second");

    parent.append(reference);
    patchers.after(reference, [first, second]);

    expect(children(parent)).toEqual([reference, first, second]);
  });

  it("does nothing when given no nodes", () => {
    const parent = createElement("div");
    const reference = createElement("span");

    parent.append(reference);
    patchers.after(reference, []);

    expect(children(parent)).toEqual([reference]);
  });
});

describe("patchers.append", () => {
  it("appends nodes to the element", () => {
    const el = createElement("div");
    const existing = createElement("span", "existing");
    const first = createElement("span", "first");
    const second = createElement("span", "second");

    el.append(existing);
    patchers.append(el, [first, second]);

    expect(children(el)).toEqual([existing, first, second]);
  });

  it("does nothing when given no nodes", () => {
    const el = createElement("div");
    const existing = createElement("span");

    el.append(existing);
    patchers.append(el, []);

    expect(children(el)).toEqual([existing]);
  });
});

describe("patchers.before", () => {
  it("inserts nodes immediately before the reference node", () => {
    const parent = createElement("div");
    const reference = createElement("span", "reference");
    const first = createElement("span", "first");
    const second = createElement("span", "second");

    parent.append(reference);
    patchers.before(reference, [first, second]);

    expect(children(parent)).toEqual([first, second, reference]);
  });

  it("does nothing when given no nodes", () => {
    const parent = createElement("div");
    const reference = createElement("span");

    parent.append(reference);
    patchers.before(reference, []);

    expect(children(parent)).toEqual([reference]);
  });
});

describe("patchers.prepend", () => {
  it("inserts nodes at the beginning of the element", () => {
    const el = createElement("div");
    const existing = createElement("span", "existing");
    const first = createElement("span", "first");
    const second = createElement("span", "second");

    el.append(existing);
    patchers.prepend(el, [first, second]);

    expect(children(el)).toEqual([first, second, existing]);
  });

  it("does nothing when given no nodes", () => {
    const el = createElement("div");
    const existing = createElement("span");

    el.append(existing);
    patchers.prepend(el, []);

    expect(children(el)).toEqual([existing]);
  });
});

describe("patchers.replaceWith", () => {
  it("removes the original node when given no replacement nodes", () => {
    const parent = createElement("div");
    const el = createElement("span");

    parent.append(el);
    patchers.replaceWith(el, []);

    expect(parent.childNodes).toHaveLength(0);
  });

  it("replaces a node when no equivalent node is found", () => {
    const parent = createElement("div");
    const el = createElement("span", "old");
    const replacement = createElement("p", "new");

    parent.append(el);
    patchers.replaceWith(el, [replacement]);

    expect(children(parent)).toEqual([replacement]);
  });

  it("inserts additional nodes around the replacement", () => {
    const parent = createElement("div");
    const el = createElement("span");
    const first = createElement("p", "first");
    const replacement = createElement("p", "replacement");
    const last = createElement("p", "last");

    parent.append(el);
    patchers.replaceWith(el, [first, replacement, last]);

    expect(children(parent)).toEqual([first, replacement, last]);
  });

  it("reuses the first equivalent node and preserves its identity", () => {
    const parent = createElement("div");
    const el = createElement("span", "old");
    const first = createElement("p", "first");
    const equivalent = createElement("span", "new");
    const last = createElement("p", "last");

    parent.append(el);

    mocks.findFirstEquivalentNode.mockReturnValueOnce([equivalent, 1]);

    patchers.replaceWith(el, [first, equivalent, last]);

    expect(children(parent)).toEqual([first, el, last]);
    expect(parent.childNodes[1]).toBe(el);
    expect(el.textContent).toBe("new");
  });

  it("updates attributes and children when reusing an equivalent element", () => {
    const parent = createElement("div");
    const el = createElement("div", "old");
    const replacement = createElement("div", "new");

    el.setAttribute("obsolete", "old");
    el.setAttribute("shared", "old");
    replacement.setAttribute("shared", "new");
    replacement.setAttribute("added", "new");

    parent.append(el);
    patchers.replaceWith(el, [replacement]);

    expect(parent.firstChild).toBe(el);
    expect(el.getAttribute("obsolete")).toBeNull();
    expect(el.getAttribute("shared")).toBe("new");
    expect(el.getAttribute("added")).toBe("new");
    expect(el.textContent).toBe("new");
    expect(mocks.disableState).toHaveBeenCalledWith(el);
  });

  it("does not update element attributes when replacing different node names", () => {
    const parent = createElement("div");
    const el = createElement("span", "old");
    const replacement = createElement("p", "new");

    parent.append(el);
    patchers.replaceWith(el, [replacement]);

    expect(parent.firstChild).toBe(replacement);
    expect(mocks.disableState).not.toHaveBeenCalled();
    expect(mocks.attribute).not.toHaveBeenCalled();
  });
});

describe("patchers.replaceChildren", () => {
  it("removes all existing children when given no nodes", () => {
    const el = createElement("div");
    el.append(createElement("span"), createElement("p"));

    patchers.replaceChildren(el, []);

    expect(el.childNodes).toHaveLength(0);
  });

  it("inserts supplied nodes and removes obsolete children", () => {
    const el = createElement("div");
    const oldFirst = createElement("span", "old first");
    const oldSecond = createElement("p", "old second");
    const newFirst = createElement("strong", "new first");
    const newSecond = createElement("em", "new second");

    el.append(oldFirst, oldSecond);
    patchers.replaceChildren(el, [newFirst, newSecond]);

    expect(children(el)).toEqual([newFirst, newSecond]);
  });

  it("appends nodes when there are no remaining children", () => {
    const el = createElement("div");
    const first = createElement("span");
    const second = createElement("p");

    patchers.replaceChildren(el, [first, second]);

    expect(children(el)).toEqual([first, second]);
  });

  it("reuses equivalent children at their matching positions", () => {
    const el = createElement("div");
    const first = createElement("span", "first");
    const second = createElement("p", "second");
    const replacementFirst = createElement("span", "updated first");
    const replacementSecond = createElement("p", "updated second");

    el.append(first, second);
    patchers.replaceChildren(el, [replacementFirst, replacementSecond]);

    expect(children(el)).toEqual([first, second]);
    expect(first.textContent).toBe("updated first");
    expect(second.textContent).toBe("updated second");
  });

  it("moves an equivalent child into the requested position", () => {
    const el = createElement("div");
    const first = createElement("span", "first");
    const second = createElement("p", "second");
    const replacement = createElement("p", "updated second");
    const newFirst = createElement("strong", "new first");

    el.append(first, second);
    patchers.replaceChildren(el, [replacement, newFirst]);

    expect(children(el)).toEqual([second, newFirst]);
    expect(second.textContent).toBe("updated second");
  });

  it("updates attributes and nested children of reused elements", () => {
    const el = createElement("div");
    const existing = createElement("section");
    const oldChild = createElement("span", "old");
    const replacement = createElement("section");
    const newChild = createElement("p", "new");

    existing.setAttribute("old", "value");
    replacement.setAttribute("new", "value");
    existing.append(oldChild);
    replacement.append(newChild);
    el.append(existing);

    patchers.replaceChildren(el, [replacement]);

    expect(el.firstChild).toBe(existing);
    expect(existing.hasAttribute("old")).toBe(false);
    expect(existing.getAttribute("new")).toBe("value");
    expect(existing.firstChild).toBe(newChild);
    expect(mocks.disableState).toHaveBeenCalledWith(existing);
  });
});

describe("patch", () => {
  it("uses the patcher specified by the position attribute", () => {
    const el = createElement("div");
    const node = createElement("span");
    const listener = vi.fn();

    el.setAttribute("position", "append");
    el.addEventListener("render", listener);

    patch(el, [node]);

    expect(el.firstChild).toBe(node);
    expect(listener).toHaveBeenCalledOnce();
    expect(mocks.attribute).toHaveBeenCalledWith(el, "position");
  });

  it("uses replaceChildren when the position attribute is missing", () => {
    const el = createElement("div");
    const old = createElement("span");
    const replacement = createElement("p");

    el.append(old);
    patch(el, [replacement]);

    expect(children(el)).toEqual([replacement]);
  });

  it("uses replaceChildren for an unknown position", () => {
    const el = createElement("div");
    const replacement = createElement("p");

    el.setAttribute("position", "unknown");
    patch(el, [replacement]);

    expect(children(el)).toEqual([replacement]);
  });

  it("dispatches the render event after patching", () => {
    const el = createElement("div");
    const listener = vi.fn();

    el.setAttribute("position", "append");
    el.addEventListener("render", listener);

    patch(el, [createElement("span")]);

    expect(listener).toHaveBeenCalledOnce();
    expect(el.firstChild).toBeInstanceOf(Element);
    expect(mocks.renderEvent).toBeInstanceOf(Event);
  });

  it("dispatches the render event when no nodes are supplied", () => {
    const el = createElement("div");
    const listener = vi.fn();

    el.setAttribute("position", "append");
    el.addEventListener("render", listener);

    patch(el, []);

    expect(listener).toHaveBeenCalledOnce();
  });
});
