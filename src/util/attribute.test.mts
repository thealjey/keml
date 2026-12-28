import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  notNil: vi.fn((value: unknown) => value != null),
}));

vi.mock("./notNil.mts", () => ({ notNil: mocks.notNil }));

import { attribute } from "./attribute.mts";

describe("attribute", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns an existing attribute by name", () => {
    const el = document.createElement("div");
    el.setAttribute("title", "hello");

    expect(attribute(el, "title")?.value).toBe("hello");
  });

  it("returns null when the attribute does not exist", () => {
    expect(attribute(document.createElement("div"), "missing")).toBeNull();
  });

  it("returns the supplied Attr", () => {
    const el = document.createElement("div");
    el.setAttribute("title", "hello");
    const attr = el.getAttributeNode("title")!;

    expect(attribute(el, attr)).toBe(attr);
  });

  it("creates an attribute when setting a value", () => {
    const el = document.createElement("div");

    attribute(el, "title", "hello");

    expect(el.getAttribute("title")).toBe("hello");
  });

  it("does not create an attribute when setting null", () => {
    const el = document.createElement("div");

    attribute(el, "title", null);

    expect(el.hasAttribute("title")).toBe(false);
  });

  it("updates an existing attribute when its value differs", () => {
    const el = document.createElement("div");
    el.setAttribute("title", "before");

    attribute(el, "title", "after");

    expect(el.getAttribute("title")).toBe("after");
  });

  it("does not change an attribute when its value is unchanged", () => {
    const el = document.createElement("div");
    el.setAttribute("title", "same");
    const attr = el.getAttributeNode("title")!;

    attribute(el, "title", "same");

    expect(el.getAttributeNode("title")).toBe(attr);
  });

  it("removes an existing attribute by name", () => {
    const el = document.createElement("div");
    el.setAttribute("title", "hello");

    attribute(el, "title", null);

    expect(el.hasAttribute("title")).toBe(false);
  });

  it("removes an existing attribute by Attr", () => {
    const el = document.createElement("div");
    el.setAttribute("title", "hello");
    const attr = el.getAttributeNode("title")!;

    attribute(el, attr, null);

    expect(el.hasAttribute("title")).toBe(false);
  });

  it("synchronizes the value property, including null as an empty string", () => {
    const el = document.createElement("input");

    attribute(el, "value", "hello");
    expect(el.value).toBe("hello");

    attribute(el, "value", null);
    expect(el.value).toBe("");
  });

  it("synchronizes the checked property", () => {
    const el = document.createElement("input");

    attribute(el, "checked", "");
    expect(el.checked).toBe(true);

    attribute(el, "checked", null);
    expect(el.checked).toBe(false);
  });

  it("synchronizes the selected property", () => {
    const el = document.createElement("option");

    attribute(el, "selected", "");
    expect(el.selected).toBe(true);

    attribute(el, "selected", null);
    expect(el.selected).toBe(false);
  });

  it("does not synchronize properties when the element has no matching property", () => {
    const el = document.createElement("div");

    attribute(el, "checked", "");

    expect(el.hasAttribute("checked")).toBe(true);
    expect(mocks.notNil).not.toHaveBeenCalled();
  });

  it("uses notNil to resolve checked and selected values", () => {
    const input = document.createElement("input");
    const option = document.createElement("option");

    attribute(input, "checked", "");
    attribute(option, "selected", "");

    expect(mocks.notNil).toHaveBeenCalledTimes(2);
    expect(mocks.notNil).toHaveBeenNthCalledWith(1, "");
    expect(mocks.notNil).toHaveBeenNthCalledWith(2, "");
  });

  it("updates the DOM property when it differs from the resolved value", () => {
    const el = document.createElement("input");
    el.value = "previous";

    attribute(el, "value", "next");

    expect(el.value).toBe("next");
  });
});
