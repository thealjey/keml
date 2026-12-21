import { describe, expect, it } from "vitest";
import { K_Headers } from "./K_Headers.mts";

describe("K_Headers", () => {
  it("includes the default X-Requested-With header", () => {
    const headers = new K_Headers(document.createElement("div"));

    expect(headers.get("X-Requested-With")).toBe("XMLHttpRequest");
  });

  it("converts h- attributes into headers", () => {
    const el = document.createElement("div");
    el.setAttribute("h-content-type", "application/json");
    el.setAttribute("h-accept", "text/html");

    const headers = new K_Headers(el);

    expect(headers.get("Content-Type")).toBe("application/json");
    expect(headers.get("Accept")).toBe("text/html");
  });

  it("ignores attributes without the h- prefix", () => {
    const el = document.createElement("div");
    el.setAttribute("content-type", "application/json");

    const headers = new K_Headers(el);

    expect(headers.has("content-type")).toBe(false);
  });

  it("allows h- attributes to override the default header", () => {
    const el = document.createElement("div");
    el.setAttribute("h-x-requested-with", "Custom");

    expect(new K_Headers(el).get("X-Requested-With")).toBe("Custom");
  });
});
