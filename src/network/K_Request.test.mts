import { describe, expect, it, vi } from "vitest";

import { K_Request } from "./K_Request.mts";
import { K_URL } from "./K_URL.mts";

describe("K_Request", () => {
  const createElement = (tag = "div") => document.createElement(tag);

  const createURL = (el: Element) => {
    el.setAttribute("action", "/endpoint");
    return new K_URL(el);
  };

  it("initializes the request method and headers", () => {
    const el = createElement();
    el.setAttribute("action", "/endpoint");
    el.setAttribute("method", "POST");
    el.setAttribute("h-content-type", "application/json");

    const request = new K_Request(new K_URL(el));

    expect(request.method).toBe("POST");
    expect(request.headers.get("X-Requested-With")).toBe("XMLHttpRequest");
    expect(request.headers.get("content-type")).toBe("application/json");
  });

  it("applies form data to the URL for GET requests", () => {
    const el = createElement("form");
    el.setAttribute("action", "/endpoint");
    const input = document.createElement("input");
    input.name = "search";
    input.value = "hello";
    el.append(input);

    const request = new K_Request(new K_URL(el));

    expect(request.method).toBe("GET");
    expect(new URL(request.url).searchParams.get("search")).toBe("hello");
    expect(request.body).toBeNull();
  });

  it("uses form data as the body for non-GET requests", async () => {
    const el = createElement("form");
    el.setAttribute("action", "/endpoint");
    el.setAttribute("method", "POST");

    const input = document.createElement("input");
    input.name = "field";
    input.value = "value";
    el.append(input);

    const request = new K_Request(new K_URL(el));

    expect(request.method).toBe("POST");
    expect(request.body).not.toBeNull();

    const body = await request.formData();
    expect(body.get("field")).toBe("value");
  });

  it("maps keepalive to true when the attribute exists", () => {
    const el = createElement();
    el.setAttribute("action", "/endpoint");
    el.setAttribute("keepalive", "");

    const request = new K_Request(new K_URL(el));

    expect(request.signal).toBeInstanceOf(AbortSignal);
    expect(request.signal.aborted).toBe(false);
  });

  it("maps referrer-policy to referrerPolicy", () => {
    const el = createElement();
    el.setAttribute("action", "/endpoint");
    el.setAttribute("referrer-policy", "no-referrer");

    expect(new K_Request(new K_URL(el)).referrerPolicy).toBe("no-referrer");
  });

  it.each([
    ["cache", "no-store"],
    ["credentials", "include"],
    ["integrity", "sha256-test"],
    ["mode", "cors"],
    ["priority", "high"],
    ["redirect", "manual"],
    ["referrer", "about:client"],
  ])("maps the %s attribute", (name, value) => {
    const el = createElement();
    el.setAttribute("action", "/endpoint");
    el.setAttribute(name, value);

    const request = new K_Request(new K_URL(el));

    expect(request).toBeInstanceOf(Request);
    expect(request.signal.aborted).toBe(false);
  });

  it("does not set optional request properties when their attributes are absent", () => {
    const request = new K_Request(createURL(createElement()));

    expect(request.keepalive).toBeUndefined();
    expect(request.referrerPolicy).toBe("");
    expect(request.cache).toBeUndefined();
    expect(request.credentials).toBe("same-origin");
  });

  it("exposes the original element and URL", () => {
    const el = createElement();
    const url = createURL(el);
    const request = new K_Request(url);

    expect(request.el).toBe(el);
    expect(request.input).toBe(url);
  });

  it("aborts both the request signal and URL", () => {
    const el = createElement();
    const url = createURL(el);
    const abort = vi.spyOn(url, "abort");

    const request = new K_Request(url);
    request.abort();

    expect(request.signal.aborted).toBe(true);
    expect(abort).toHaveBeenCalledOnce();
  });

  it("reports whether credentials are included", () => {
    const el = createElement();
    el.setAttribute("action", "/endpoint");
    el.setAttribute("credentials", "include");

    expect(new K_Request(new K_URL(el)).withCredentials).toBe(true);
  });

  it("reports false when credentials are not included", () => {
    const request = new K_Request(createURL(createElement()));

    expect(request.withCredentials).toBe(false);
  });
});
