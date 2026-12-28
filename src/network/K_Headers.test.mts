import { describe, expect, it } from "vitest";

import { K_Headers } from "./K_Headers.mts";

describe("K_Headers", () => {
  it("includes the default X-Requested-With header", () => {
    const el = document.createElement("div");

    const headers = new K_Headers(el);

    expect(headers.get("X-Requested-With")).toBe("XMLHttpRequest");
  });

  it("adds headers from attributes prefixed with h-", () => {
    const el = document.createElement("div");
    el.setAttribute("h-Content-Type", "application/json");
    el.setAttribute("h-Accept", "application/json");

    const headers = new K_Headers(el);

    expect(headers.get("Content-Type")).toBe("application/json");
    expect(headers.get("Accept")).toBe("application/json");
  });

  it("removes the h- prefix from header names", () => {
    const el = document.createElement("div");
    el.setAttribute("h-X-Custom-Header", "custom-value");

    const headers = new K_Headers(el);

    expect(headers.get("X-Custom-Header")).toBe("custom-value");
    expect(headers.has("h-X-Custom-Header")).toBe(false);
  });

  it("ignores attributes without the h- prefix", () => {
    const el = document.createElement("div");
    el.setAttribute("Content-Type", "text/plain");
    el.setAttribute("data-test", "value");

    const headers = new K_Headers(el);

    expect(headers.has("Content-Type")).toBe(false);
    expect(headers.has("data-test")).toBe(false);
  });

  it("overrides the default header when an attribute specifies the same header", () => {
    const el = document.createElement("div");
    el.setAttribute("h-X-Requested-With", "Custom");

    const headers = new K_Headers(el);

    expect(headers.get("X-Requested-With")).toBe("Custom");
  });

  it("normalizes header names case-insensitively", () => {
    const el = document.createElement("div");
    el.setAttribute("h-content-type", "application/json");

    const headers = new K_Headers(el);

    expect(headers.get("Content-Type")).toBe("application/json");
    expect(headers.get("content-type")).toBe("application/json");
  });

  it("preserves empty header values", () => {
    const el = document.createElement("div");
    el.setAttribute("h-X-Empty", "");

    const headers = new K_Headers(el);

    expect(headers.has("X-Empty")).toBe(true);
    expect(headers.get("X-Empty")).toBe("");
  });
});
