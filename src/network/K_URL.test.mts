import { afterEach, describe, expect, it, vi } from "vitest";
import { K_URL, methodAttrs } from "./K_URL.mts";

describe("K_URL", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    delete (window as any).testResolver;
    delete (window as any).pendingResolver;
  });
  it("uses the first endpoint attribute", () => {
    const el = document.createElement("div");
    el.setAttribute("href", "/first");
    el.setAttribute("src", "/second");

    expect(new K_URL(el).pathname).toBe("/first/");
  });

  it.each(methodAttrs)("maps %s to its HTTP method", name => {
    const el = document.createElement("div");
    el.setAttribute(name, "/endpoint");

    expect(new K_URL(el).method).toBe(
      ["action", "data", "get", "href", "src"].includes(name) ? "GET" : (
        name.toUpperCase()
      ),
    );
  });

  it("allows the method attribute to override the endpoint method", () => {
    const el = document.createElement("div");
    el.setAttribute("post", "/endpoint");
    el.setAttribute("method", "patch");

    expect(new K_URL(el).method).toBe("PATCH");
  });

  it("defaults to GET without an endpoint or method", () => {
    expect(new K_URL(document.createElement("div")).method).toBe("GET");
  });

  it("normalizes directory paths", () => {
    const el = document.createElement("div");
    el.setAttribute("href", "/directory///");

    expect(new K_URL(el).pathname).toBe("/directory/");
  });

  it("preserves file paths", () => {
    const el = document.createElement("div");
    el.setAttribute("href", "/directory/file.html");

    expect(new K_URL(el).pathname).toBe("/directory/file.html");
  });

  it("normalizes an empty path to /", () => {
    expect(new K_URL(document.createElement("div")).pathname).toBe("/");
  });

  it("falls back to the base URL when the endpoint is invalid", () => {
    const el = document.createElement("div");
    el.setAttribute("href", "http://[");

    expect(new K_URL(el).href).toBe(el.baseURI);
  });

  it("falls back to about:blank when both endpoint and base are invalid", () => {
    const el = {
      hasAttribute: () => false,
      baseURI: "invalid",
    } as unknown as Element;

    expect(new K_URL(el).href).toBe("about:blank");
  });

  it("uses a local resolver for javascript URLs", async () => {
    const resolver = vi.fn(() => Promise.resolve(new Response("local")));
    (window as any).testResolver = resolver;

    const el = document.createElement("div");
    el.setAttribute("href", "javascript:testResolver");

    const url = new K_URL(el);

    expect(url.isRemote).toBe(false);
    expect(
      await (await url.resolver(new Request("https://example.test"))).text(),
    ).toBe("local");
    expect(resolver).toHaveBeenCalledOnce();
  });

  it("uses an empty response when a local resolver is missing", async () => {
    const el = document.createElement("div");
    el.setAttribute("href", "javascript:missingResolver");

    const url = new K_URL(el);
    const response = await url.resolver(new Request("https://example.test"));

    expect(url.isRemote).toBe(false);
    expect(await response.text()).toBe("");
  });

  it("uses a blank resolver for about:blank", async () => {
    const el = document.createElement("div");
    el.setAttribute("href", "about:blank");

    const url = new K_URL(el);

    expect(url.isRemote).toBe(false);
    expect(
      await (await url.resolver(new Request("https://example.test"))).text(),
    ).toBe("");
  });

  it("uses fetch for remote URLs", async () => {
    vi.resetModules();
    const fetch = vi.fn(() => Promise.resolve(new Response("remote")));
    vi.stubGlobal("fetch", fetch);

    const { K_URL } = await import("./K_URL.mts");
    const el = document.createElement("div");
    el.setAttribute("href", "https://example.test/path");

    const url = new K_URL(el);

    expect(url.isRemote).toBe(true);
    expect(
      await (await url.resolver(new Request("https://example.test"))).text(),
    ).toBe("remote");
    expect(fetch).toHaveBeenCalledOnce();
  });

  it("defaults timeout to zero", () => {
    expect(new K_URL(document.createElement("div")).timeout).toBe(0);
  });

  it("reads the timeout attribute", () => {
    const el = document.createElement("div");
    el.setAttribute("timeout", "100");

    expect(new K_URL(el).timeout).toBe(100);
  });

  it("does nothing when aborted without a pending resolver", () => {
    const url = new K_URL(document.createElement("div"));

    expect(() => url.abort()).not.toThrow();
  });

  it("rejects when aborted", async () => {
    (window as any).pendingResolver = () => new Promise(() => {});

    const el = document.createElement("div");
    el.setAttribute("href", "javascript:pendingResolver");

    const url = new K_URL(el);
    const result = expect(
      url.resolver(new Request("https://example.test")),
    ).rejects.toMatchObject({ name: "AbortError" });

    url.abort();

    await result;
  });

  it("rejects when timed out", async () => {
    vi.useFakeTimers();
    (window as any).pendingResolver = () => new Promise(() => {});

    const el = document.createElement("div");
    el.setAttribute("href", "javascript:pendingResolver");
    el.setAttribute("timeout", "10");

    const url = new K_URL(el);
    const result = expect(
      url.resolver(new Request("https://example.test")),
    ).rejects.toMatchObject({ name: "TimeoutError" });

    await vi.advanceTimersByTimeAsync(10);
    await result;
  });

  it("clears the timeout after resolving", async () => {
    vi.useFakeTimers();
    (window as any).testResolver = () => Promise.resolve(new Response());

    const el = document.createElement("div");
    el.setAttribute("href", "javascript:testResolver");
    el.setAttribute("timeout", "100");

    await new K_URL(el).resolver(new Request("https://example.test"));

    expect(vi.getTimerCount()).toBe(0);
  });

  it("appends string form values and ignores files", () => {
    const el = document.createElement("div");
    el.setAttribute("href", "/search");

    const data = new FormData();
    data.append("q", "hello");
    data.append("tag", "one");
    data.append("tag", "two");
    data.append("file", new Blob(["content"]), "file.txt");

    const url = new K_URL(el);
    url.applyFormData(data);

    expect(url.searchParams.getAll("q")).toEqual(["hello"]);
    expect(url.searchParams.getAll("tag")).toEqual(["one", "two"]);
    expect(url.searchParams.has("file")).toBe(false);
  });
});
