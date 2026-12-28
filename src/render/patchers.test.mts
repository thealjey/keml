import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { mocks } = vi.hoisted(() => ({
  mocks: {
    attribute: vi.fn(),
    findFirstEquivalentNode: vi.fn(),
    disableState: vi.fn(),
    equivalents: new Map<Node, [Node, number]>(),
  },
}));

vi.mock("../util/attribute.mts", () => ({ attribute: mocks.attribute }));

vi.mock("../util/findFirstEquivalentNode.mts", () => ({
  findFirstEquivalentNode: mocks.findFirstEquivalentNode,
}));

vi.mock("./state.mts", () => ({ disableState: mocks.disableState }));

import { patchers } from "./patchers.mts";

const element = (name = "div") => document.createElement(name);

const text = (value: string) => document.createTextNode(value);

const setEquivalent = (incoming: Node, existing: Node, index: number) => {
  mocks.equivalents.set(incoming, [existing, index]);
};

describe("patchers", () => {
  beforeEach(() => {
    mocks.attribute.mockReset();
    mocks.disableState.mockReset();
    mocks.findFirstEquivalentNode.mockReset();
    mocks.equivalents.clear();

    mocks.attribute.mockImplementation(
      (el: Element, nameOrAttr: string | Attr, value?: string | null) => {
        if (nameOrAttr instanceof Attr) {
          if (value === null) {
            el.removeAttributeNode(nameOrAttr);
            return null;
          }

          return el.setAttributeNode(nameOrAttr);
        }

        if (value === undefined) {
          return el.getAttributeNode(nameOrAttr);
        }

        el.setAttribute(nameOrAttr, value as any);
        return el.getAttributeNode(nameOrAttr);
      },
    );

    mocks.findFirstEquivalentNode.mockImplementation(
      (_nodes: NodeList | Node[], node: Node) => mocks.equivalents.get(node),
    );
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe("after", () => {
    it("inserts nodes immediately after the reference node", () => {
      const parent = element();
      const reference = element("span");
      const first = element("i");
      const second = element("b");

      parent.append(reference);

      patchers.after(reference, [first, second]);

      expect([...parent.childNodes]).toEqual([reference, first, second]);
    });

    it("does nothing when given an empty list", () => {
      const parent = element();
      const reference = element("span");

      parent.append(reference);

      patchers.after(reference, []);

      expect([...parent.childNodes]).toEqual([reference]);
    });
  });

  describe("append", () => {
    it("appends nodes to the element", () => {
      const parent = element();
      const first = element("i");
      const second = text("hello");

      patchers.append(parent, [first, second]);

      expect([...parent.childNodes]).toEqual([first, second]);
    });

    it("does nothing when given an empty list", () => {
      const parent = element();

      patchers.append(parent, []);

      expect(parent.childNodes).toHaveLength(0);
    });
  });

  describe("before", () => {
    it("inserts nodes immediately before the reference node", () => {
      const parent = element();
      const reference = element("span");
      const first = element("i");
      const second = element("b");

      parent.append(reference);

      patchers.before(reference, [first, second]);

      expect([...parent.childNodes]).toEqual([first, second, reference]);
    });

    it("does nothing when given an empty list", () => {
      const parent = element();
      const reference = element("span");

      parent.append(reference);

      patchers.before(reference, []);

      expect([...parent.childNodes]).toEqual([reference]);
    });
  });

  describe("prepend", () => {
    it("inserts nodes at the beginning of the element's children", () => {
      const parent = element();
      const existing = element("span");
      const first = element("i");
      const second = element("b");

      parent.append(existing);

      patchers.prepend(parent, [first, second]);

      expect([...parent.childNodes]).toEqual([first, second, existing]);
    });

    it("does nothing when given an empty list", () => {
      const parent = element();
      const existing = element("span");

      parent.append(existing);

      patchers.prepend(parent, []);

      expect([...parent.childNodes]).toEqual([existing]);
    });
  });

  describe("replaceWith", () => {
    it("removes the original node when the supplied list is empty", () => {
      const parent = element();
      const original = element("span");

      parent.append(original);

      patchers.replaceWith(original, []);

      expect(parent.childNodes).toHaveLength(0);
      expect(original.parentNode).toBeNull();
    });

    it("replaces the original node when no equivalent node exists", () => {
      const parent = element();
      const original = element("span");
      const replacement = element("p");

      parent.append(original);

      patchers.replaceWith(original, [replacement]);

      expect([...parent.childNodes]).toEqual([replacement]);
      expect(original.parentNode).toBeNull();
    });

    it("inserts nodes before the original when an equivalent node is found later", () => {
      const parent = element();
      const original = element("span");
      const first = element("i");
      const equivalent = element("span");
      const last = element("b");

      parent.append(original);
      setEquivalent(original, equivalent, 1);

      patchers.replaceWith(original, [first, equivalent, last]);

      expect([...parent.childNodes]).toEqual([first, original, last]);
      expect(original.parentNode).toBe(parent);
      expect(equivalent.parentNode).toBeNull();
    });

    it("preserves the equivalent node and updates its text content", () => {
      const parent = element();
      const original = text("old");
      const incoming = text("new");

      parent.append(original);
      setEquivalent(original, incoming, 0);

      patchers.replaceWith(original, [incoming]);

      expect(parent.firstChild).toBe(original);
      expect(original.nodeValue).toBe("new");
    });

    it("preserves an equivalent element and updates its attributes", () => {
      const parent = element();
      const original = element("div");
      const incoming = element("div");

      original.setAttribute("obsolete", "yes");
      original.setAttribute("shared", "old");
      incoming.setAttribute("shared", "new");
      incoming.setAttribute("added", "yes");

      parent.append(original);
      setEquivalent(original, incoming, 0);

      patchers.replaceWith(original, [incoming]);

      expect(parent.firstChild).toBe(original);
      expect(original.hasAttribute("obsolete")).toBe(false);
      expect(original.getAttribute("shared")).toBe("new");
      expect(original.getAttribute("added")).toBe("yes");
      expect(mocks.disableState).toHaveBeenCalledOnce();
      expect(mocks.disableState).toHaveBeenCalledWith(original);
    });

    it("reconciles children of an equivalent element", () => {
      const parent = element();
      const original = element("div");
      const existingChild = element("span");
      const incoming = element("div");
      const incomingChild = element("p");

      original.append(existingChild);
      incoming.append(incomingChild);
      parent.append(original);
      setEquivalent(original, incoming, 0);

      patchers.replaceWith(original, [incoming]);

      expect(parent.firstChild).toBe(original);
      expect(original.firstChild).toBe(incomingChild);
      expect(incomingChild.parentNode).toBe(original);
      expect(mocks.disableState).toHaveBeenCalledWith(original);
    });

    it("replaces the original when no equivalent node is found", () => {
      const parent = element();
      const original = element("span");
      const incoming = element("p");

      parent.append(original);

      patchers.replaceWith(original, [incoming]);

      expect(parent.firstChild).toBe(incoming);
      expect(original.parentNode).toBeNull();
    });

    it("does not call findFirstEquivalentNode when the list is empty", () => {
      const original = element("span");

      patchers.replaceWith(original, []);

      expect(mocks.findFirstEquivalentNode).not.toHaveBeenCalled();
    });
  });

  describe("replaceChildren", () => {
    it("appends nodes when the element has no children", () => {
      const parent = element();
      const first = element("i");
      const second = element("b");

      patchers.replaceChildren(parent, [first, second]);

      expect([...parent.childNodes]).toEqual([first, second]);
    });

    it("replaces existing children when no equivalents are found", () => {
      const parent = element();
      const oldFirst = element("span");
      const oldSecond = element("b");
      const newFirst = element("i");
      const newSecond = element("p");

      parent.append(oldFirst, oldSecond);

      patchers.replaceChildren(parent, [newFirst, newSecond]);

      expect([...parent.childNodes]).toEqual([newFirst, newSecond]);
      expect(oldFirst.parentNode).toBeNull();
      expect(oldSecond.parentNode).toBeNull();
    });

    it("removes obsolete children when the new list is shorter", () => {
      const parent = element();
      const first = element("i");
      const second = element("b");
      const third = element("p");

      parent.append(first, second, third);

      patchers.replaceChildren(parent, [element("span")]);

      expect(parent.childNodes).toHaveLength(1);
      expect(parent.firstChild!.nodeName).toBe("SPAN");
      expect(second.parentNode).toBeNull();
      expect(third.parentNode).toBeNull();
    });

    it("removes all children when the new list is empty", () => {
      const parent = element();
      const first = element("i");
      const second = element("b");

      parent.append(first, second);

      patchers.replaceChildren(parent, []);

      expect(parent.childNodes).toHaveLength(0);
      expect(first.parentNode).toBeNull();
      expect(second.parentNode).toBeNull();
    });

    it("reuses an equivalent child at the same index", () => {
      const parent = element();
      const existing = element("span");
      const incoming = element("span");

      parent.append(existing);
      setEquivalent(incoming, existing, 0);

      patchers.replaceChildren(parent, [incoming]);

      expect(parent.firstChild).toBe(existing);
      expect(mocks.findFirstEquivalentNode).toHaveBeenCalledWith(
        expect.anything(),
        incoming,
        0,
      );
    });

    it("moves an equivalent child from a later index into its new position", () => {
      const parent = element();
      const first = element("i");
      const second = element("span");
      const incoming = element("span");

      parent.append(first, second);
      setEquivalent(incoming, second, 1);

      patchers.replaceChildren(parent, [incoming]);

      expect(parent.firstChild).toBe(second);
      expect(second.parentNode).toBe(parent);
      expect(first.parentNode).toBeNull();
    });

    it("preserves equivalent element identity while updating its attributes", () => {
      const parent = element();
      const existing = element("div");
      const incoming = element("div");

      existing.setAttribute("old", "yes");
      incoming.setAttribute("new", "yes");

      parent.append(existing);
      setEquivalent(incoming, existing, 0);

      patchers.replaceChildren(parent, [incoming]);

      expect(parent.firstChild).toBe(existing);
      expect(existing.hasAttribute("old")).toBe(false);
      expect(existing.getAttribute("new")).toBe("yes");
      expect(mocks.disableState).toHaveBeenCalledWith(existing);
    });

    it("preserves equivalent text node identity while updating its value", () => {
      const parent = element();
      const existing = text("old");
      const incoming = text("new");

      parent.append(existing);
      setEquivalent(incoming, existing, 0);

      patchers.replaceChildren(parent, [incoming]);

      expect(parent.firstChild).toBe(existing);
      expect(existing.nodeValue).toBe("new");
    });
  });
});
