import { describe, expect, it } from "vitest";

import { patchers } from "./patchers.mts";

describe("patchers", () => {
  it("inserts nodes after an element", () => {
    const parent = document.createElement("div");
    const el = document.createElement("span");
    const next = document.createElement("b");
    parent.append(el, next);

    const inserted = document.createTextNode("second");
    patchers.after(el, [inserted]);

    expect([...parent.childNodes]).toEqual([el, inserted, next]);
  });

  it("appends nodes to an element", () => {
    const el = document.createElement("div");

    patchers.append(el, [document.createElement("span")]);

    expect(el.innerHTML).toBe("<span></span>");
  });

  it("inserts nodes before an element", () => {
    const parent = document.createElement("div");
    const el = document.createElement("span");
    parent.append(el);

    patchers.before(el, [document.createTextNode("first")]);

    expect(parent.textContent).toBe("first");
    expect(parent.firstChild?.nextSibling).toBe(el);
  });

  it("prepends nodes to an element", () => {
    const el = document.createElement("div");
    el.textContent = "last";

    patchers.prepend(el, [document.createElement("span")]);

    expect(el.innerHTML).toBe("<span></span>last");
  });

  describe("replaceWith", () => {
    it("removes the element when no replacement nodes are provided", () => {
      const parent = document.createElement("div");
      const el = document.createElement("span");
      parent.append(el);

      patchers.replaceWith(el, []);

      expect(parent.childNodes).toHaveLength(0);
    });

    it("replaces a node with non-equivalent nodes", () => {
      const parent = document.createElement("div");
      const el = document.createElement("span");
      parent.append(el);

      const first = document.createElement("i");
      const last = document.createElement("b");

      patchers.replaceWith(el, [first, last]);

      expect([...parent.childNodes]).toEqual([first, last]);
    });

    it("reuses an equivalent node at the beginning", () => {
      const parent = document.createElement("div");
      const el = document.createElement("p");
      el.setAttribute("key", "same");
      el.textContent = "old";
      parent.append(el);

      const replacement = document.createElement("p");
      replacement.setAttribute("key", "same");
      replacement.textContent = "new";

      patchers.replaceWith(el, [replacement]);

      expect(parent.firstChild).toBe(el);
      expect(el.textContent).toBe("new");
    });

    it("reuses an equivalent node and inserts surrounding nodes", () => {
      const parent = document.createElement("div");
      const el = document.createElement("p");
      el.setAttribute("key", "same");
      el.setAttribute("obsolete", "");
      el.setAttribute("state", "");
      el.textContent = "old";
      parent.append(el);

      const first = document.createElement("i");
      const replacement = document.createElement("p");
      replacement.setAttribute("key", "same");
      replacement.setAttribute("class", "new");
      replacement.textContent = "updated";
      const last = document.createElement("b");

      patchers.replaceWith(el, [first, replacement, last]);

      expect([...parent.childNodes]).toEqual([first, el, last]);
      expect(el.textContent).toBe("updated");
      expect(el.getAttribute("class")).toBe("new");
      expect(el.hasAttribute("obsolete")).toBe(false);
      expect(el.hasAttribute("state")).toBe(false);
    });
  });

  describe("replaceChildren", () => {
    it("updates equivalent text nodes", () => {
      const el = document.createElement("div");
      el.append(document.createTextNode("old"));

      patchers.replaceChildren(el, [document.createTextNode("new")]);

      expect(el.textContent).toBe("new");
      expect(el.childNodes).toHaveLength(1);
    });

    it("preserves equivalent children in their existing positions", () => {
      const el = document.createElement("div");
      const first = document.createElement("p");
      const second = document.createElement("span");
      first.setAttribute("key", "first");
      second.setAttribute("key", "second");
      el.append(first, second);

      const newFirst = document.createElement("p");
      const newSecond = document.createElement("span");
      newFirst.setAttribute("key", "first");
      newSecond.setAttribute("key", "second");
      newFirst.textContent = "updated";

      patchers.replaceChildren(el, [newFirst, newSecond]);

      expect([...el.childNodes]).toEqual([first, second]);
      expect(first.textContent).toBe("updated");
    });

    it("moves equivalent children into the requested order", () => {
      const el = document.createElement("div");
      const first = document.createElement("p");
      const second = document.createElement("span");
      first.setAttribute("key", "first");
      second.setAttribute("key", "second");
      el.append(first, second);

      const newSecond = document.createElement("span");
      const newFirst = document.createElement("p");
      newSecond.setAttribute("key", "second");
      newFirst.setAttribute("key", "first");

      patchers.replaceChildren(el, [newSecond, newFirst]);

      expect([...el.childNodes]).toEqual([second, first]);
    });

    it("inserts unmatched children and removes obsolete ones", () => {
      const el = document.createElement("div");
      const existing = document.createElement("span");
      el.append(existing);

      const inserted = document.createElement("p");

      patchers.replaceChildren(el, [inserted]);

      expect([...el.childNodes]).toEqual([inserted]);
    });

    it("appends children when there are no existing children", () => {
      const el = document.createElement("div");
      const first = document.createElement("p");
      const second = document.createElement("span");

      patchers.replaceChildren(el, [first, second]);

      expect([...el.childNodes]).toEqual([first, second]);
    });

    it("removes all children when no replacement nodes are provided", () => {
      const el = document.createElement("div");
      el.innerHTML = "<p></p><span></span>";

      patchers.replaceChildren(el, []);

      expect(el.childNodes).toHaveLength(0);
    });
  });
});
