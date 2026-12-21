import { describe, expect, it } from "vitest";
import { attribute } from "./attribute.mts";

describe("attribute", () => {
  it("returns the attribute without changing it", () => {
    const el = document.createElement("div");
    el.setAttribute("title", "hello");

    expect(attribute(el, "title")).toBe(el.getAttributeNode("title"));
    expect(attribute(el, "missing")).toBeNull();

    const attr = document.createAttribute("id");
    expect(attribute(el, attr)).toBe(attr);
  });

  it("adds an attribute when it doesn't exist", () => {
    const el = document.createElement("div");

    attribute(el, "title", "hello");

    expect(el.getAttribute("title")).toBe("hello");
  });

  it("doesn't add an attribute for a null value", () => {
    const el = document.createElement("div");

    attribute(el, "title", null);

    expect(el.hasAttribute("title")).toBe(false);
  });

  it("removes an existing attribute for a null value", () => {
    const el = document.createElement("div");
    el.setAttribute("title", "hello");

    attribute(el, "title", null);

    expect(el.hasAttribute("title")).toBe(false);
  });

  it("updates an existing attribute when its value changes", () => {
    const el = document.createElement("div");
    el.setAttribute("title", "old");

    attribute(el, "title", "new");

    expect(el.getAttribute("title")).toBe("new");
  });

  it("synchronizes the value property", () => {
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

  it("accepts an Attr when setting its value", () => {
    const el = document.createElement("div");
    const attr = document.createAttribute("title");
    el.setAttributeNode(attr);

    attribute(el, attr, "hello");

    expect(el.getAttribute("title")).toBe("hello");
  });

  it("doesn't update an attribute when its value is unchanged", () => {
    const el = document.createElement("div");
    el.setAttribute("title", "hello");
    const attr = el.getAttributeNode("title");

    attribute(el, attr!, "hello");

    expect(el.getAttributeNode("title")).toBe(attr);
  });

  it("updates the property when it differs from the resolved value", () => {
    const el = document.createElement("input");
    el.value = "dirty";

    attribute(el, "value", "hello");

    expect(el.value).toBe("hello");
  });
});
