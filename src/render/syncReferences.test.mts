import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("../data.mts", () => ({
  linkElements: new Set<Element>(),
  refElements: new Set<Element>(),
}));

import { linkElements, refElements } from "../data.mts";
import { syncReferences } from "./syncReferences.mts";

describe("syncReferences", () => {
  beforeEach(() => {
    linkElements.clear();
    refElements.clear();
  });

  it("synchronizes a reference's live property", () => {
    const link = document.createElement("div");
    link.setAttribute("link:value", "update");

    const ref = document.createElement("input");
    ref.setAttribute("ref:value", "update");
    ref.value = "live value";

    linkElements.add(link);
    refElements.add(ref);

    syncReferences();

    expect(link.getAttribute("value")).toBe("live value");
  });

  it("falls back to the reference attribute when no live property exists", () => {
    const link = document.createElement("div");
    link.setAttribute("link:data-custom", "update");

    const ref = document.createElement("div");
    ref.setAttribute("ref:data-custom", "update");
    ref.setAttribute("data-custom", "attribute value");

    linkElements.add(link);
    refElements.add(ref);

    syncReferences();

    expect(link.getAttribute("data-custom")).toBe("attribute value");
  });

  it("ignores references whose actions do not match", () => {
    const link = document.createElement("div");
    link.setAttribute("link:value", "update");

    const ref = document.createElement("input");
    ref.setAttribute("ref:value", "other");
    ref.value = "live value";

    linkElements.add(link);
    refElements.add(ref);

    syncReferences();

    expect(link.hasAttribute("value")).toBe(false);
  });

  it("matches tokens within a reference action list", () => {
    const link = document.createElement("div");
    link.setAttribute("link:value", "update");

    const ref = document.createElement("input");
    ref.setAttribute("ref:value", "other update another");
    ref.value = "live value";

    linkElements.add(link);
    refElements.add(ref);

    syncReferences();

    expect(link.getAttribute("value")).toBe("live value");
  });

  it("uses the last matching reference value", () => {
    const link = document.createElement("div");
    link.setAttribute("link:value", "update");

    const first = document.createElement("input");
    first.setAttribute("ref:value", "update");
    first.value = "first";

    const second = document.createElement("input");
    second.setAttribute("ref:value", "update");
    second.value = "second";

    linkElements.add(link);
    refElements.add(first);
    refElements.add(second);

    syncReferences();

    expect(link.getAttribute("value")).toBe("second");
  });

  it("synchronizes multiple linked attributes independently", () => {
    const link = document.createElement("div");
    link.setAttribute("link:title", "update-title");
    link.setAttribute("link:placeholder", "update-placeholder");

    const ref = document.createElement("input");
    ref.setAttribute("ref:title", "update-title");
    ref.setAttribute("ref:placeholder", "update-placeholder");
    ref.title = "title value";
    ref.placeholder = "placeholder value";

    linkElements.add(link);
    refElements.add(ref);

    syncReferences();

    expect(link.getAttribute("title")).toBe("title value");
    expect(link.getAttribute("placeholder")).toBe("placeholder value");
  });

  it("ignores attributes without link: or ref: prefixes", () => {
    const link = document.createElement("div");
    link.setAttribute("value", "unchanged");

    const ref = document.createElement("input");
    ref.setAttribute("value", "update");
    ref.value = "live value";

    linkElements.add(link);
    refElements.add(ref);

    syncReferences();

    expect(link.getAttribute("value")).toBe("unchanged");
  });

  it("does nothing when there are no links or references", () => {
    expect(() => syncReferences()).not.toThrow();
  });
});
