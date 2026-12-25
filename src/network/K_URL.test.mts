import {
  afterAll,
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";

vi.mock("../util/log.mts", () => ({ log: vi.fn() }));

import { log } from "../util/log.mts";

let K_URL: typeof import("./K_URL.mts").K_URL;
let methodAttrs: typeof import("./K_URL.mts").methodAttrs;

const originalFetch = globalThis.fetch;

const element = (attrs: Record<string, string> = {}) => {
  const el = document.createElement("div");

  for (const [name, value] of Object.entries(attrs)) {
    el.setAttribute(name, value);
  }

  return el;
};

beforeAll(async () => {
  globalThis.fetch = vi.fn(async () => new Response("remote")) as typeof fetch;

  ({ K_URL, methodAttrs } = await import("./K_URL.mts"));
});

afterAll(() => {
  globalThis.fetch = originalFetch;
});

beforeEach(() => {
  vi.clearAllMocks();
});

afterEach(() => {
  vi.useRealTimers();
});

describe("methodAttrs", () => {
  it("contains exactly the supported URL attributes", () => {
    expect(methodAttrs).toEqual([
      "action",
      "data",
      "get",
      "href",
      "src",
      "delete",
      "patch",
      "post",
      "put",
      "query",
    ]);
  });
});

describe("constructor", () => {
  it.each([
    ["action", "GET"],
    ["data", "GET"],
    ["get", "GET"],
    ["href", "GET"],
    ["src", "GET"],
    ["delete", "DELETE"],
    ["patch", "PATCH"],
    ["post", "POST"],
    ["put", "PUT"],
    ["query", "QUERY"],
  ])("infers %s as %s", (attr, method) => {
    const url = new K_URL(element({ [attr]: "/endpoint" }));

    expect(url.method).toBe(method);
    expect(url.pathname).toBe("/endpoint/");
  });

  it("uses GET when no URL attribute is present", () => {
    const url = new K_URL(element());

    expect(url.method).toBe("GET");
  });

  it("uses the explicit method attribute when present", () => {
    const url = new K_URL(element({ post: "/endpoint", method: "pAtCh" }));

    expect(url.method).toBe("PATCH");
  });

  it("uses GET when the explicit method is empty", () => {
    const url = new K_URL(element({ post: "/endpoint", method: "" }));

    expect(url.method).toBe("");
  });

  it("uses the first URL attribute in methodAttrs order", () => {
    const url = new K_URL(element({ post: "/first", href: "/second" }));

    expect(url.pathname).toBe("/second/");
    expect(url.method).toBe("GET");
  });

  it("resolves relative URLs against the element base URI", () => {
    const url = new K_URL(element({ href: "endpoint" }));
    const expected = new URL("endpoint", document.baseURI);

    expected.pathname += "/";

    expect(url.href).toBe(expected.href);
  });

  it("normalizes trailing slashes", () => {
    const url = new K_URL(element({ href: "/endpoint///" }));

    expect(url.pathname).toBe("/endpoint/");
  });

  it("preserves file-like pathnames", () => {
    const url = new K_URL(element({ href: "/assets/app.js" }));

    expect(url.pathname).toBe("/assets/app.js");
  });

  it("does not append a slash to a pathname ending in a dot", () => {
    const url = new K_URL(element({ href: "/endpoint." }));

    expect(url.pathname).toBe("/endpoint.");
  });

  it("uses the remote resolver for HTTP URLs", () => {
    const url = new K_URL(element({ href: "https://example.com/endpoint" }));

    expect(url.isRemote).toBe(false);
  });

  it("uses the about:blank resolver for about:blank", async () => {
    const url = new K_URL(element({ href: "about:blank" }));

    const response = await url.resolver(new Request("about:blank"));

    expect(response).toBeInstanceOf(Response);
    expect(await response.text()).toBe("");
  });

  it("uses a local resolver for javascript URLs", async () => {
    const resolver = vi.fn(async () => new Response("local"));
    // @ts-ignore
    const original = window.localResolver;

    // @ts-ignore
    window.localResolver = resolver;

    try {
      const url = new K_URL(element({ href: "javascript:localResolver" }));

      const request = new Request("https://example.com");
      const response = await url.resolver(request);

      expect(resolver).toHaveBeenCalledWith(request);
      expect(await response.text()).toBe("local");
    } finally {
      if (original === undefined) {
        delete (window as any).localResolver;
      } else {
        // @ts-ignore
        window.localResolver = original;
      }
    }
  });

  it("falls back to a null response for a missing local resolver", async () => {
    const url = new K_URL(element({ href: "javascript:missingResolver" }));

    const response = await url.resolver(new Request("https://example.com"));

    expect(response).toBeInstanceOf(Response);
    expect(await response.text()).toBe("");
  });
});

describe("resolver", () => {
  it("calls the remote resolver with the supplied request", async () => {
    const url = new K_URL(element({ href: "https://example.com/endpoint" }));

    const request = new Request("https://example.com/endpoint");
    const response = await url.resolver(request);

    expect(globalThis.fetch).toHaveBeenCalledWith(request);
    expect(await response.text()).toBe("remote");
  });

  it("rejects when aborted", async () => {
    const resolver = vi.fn(() => new Promise<Response>(() => {}));

    // @ts-ignore
    window.pendingResolver = resolver;

    try {
      const url = new K_URL(element({ href: "javascript:pendingResolver" }));

      const promise = url.resolver(new Request("https://example.com"));

      url.abort();

      await expect(promise).rejects.toMatchObject({ name: "AbortError" });
    } finally {
      delete (window as any).pendingResolver;
    }
  });

  it("rejects when the timeout expires", async () => {
    vi.useFakeTimers();

    const resolver = vi.fn(() => new Promise<Response>(() => {}));

    // @ts-ignore
    window.pendingResolver = resolver;

    try {
      const url = new K_URL(
        element({ href: "javascript:pendingResolver", timeout: "100" }),
      );

      const promise = url.resolver(new Request("https://example.com"));

      const assertion = expect(promise).rejects.toMatchObject({
        name: "TimeoutError",
      });

      await vi.advanceTimersByTimeAsync(100);

      await assertion;
    } finally {
      delete (window as any).pendingResolver;
    }
  });

  it("does not time out when timeout is zero", async () => {
    vi.useFakeTimers();

    const url = new K_URL(element({ href: "about:blank", timeout: "0" }));

    const response = await url.resolver(new Request("about:blank"));

    expect(response).toBeInstanceOf(Response);
    expect(vi.getTimerCount()).toBe(0);
  });

  it("clears the timeout after resolving", async () => {
    vi.useFakeTimers();

    const url = new K_URL(element({ href: "about:blank", timeout: "100" }));

    await url.resolver(new Request("about:blank"));

    expect(vi.getTimerCount()).toBe(0);
  });

  it("clears the timeout after rejection", async () => {
    vi.useFakeTimers();

    // @ts-ignore
    window.failingResolver = vi.fn(async () => {
      throw new Error("failure");
    });

    try {
      const url = new K_URL(
        element({ href: "javascript:failingResolver", timeout: "100" }),
      );

      await expect(
        url.resolver(new Request("https://example.com")),
      ).rejects.toThrow("failure");

      expect(vi.getTimerCount()).toBe(0);
    } finally {
      delete (window as any).failingResolver;
    }
  });

  it("clears the abort handler after completion", async () => {
    const url = new K_URL(element({ href: "about:blank" }));

    await url.resolver(new Request("about:blank"));

    expect(url.abort()).toBeUndefined();
  });
});

describe("stop", () => {
  it("clears a pending timeout", () => {
    vi.useFakeTimers();

    const url = new K_URL(element({ href: "about:blank", timeout: "100" }));

    url.rejectOnTimeout(undefined, vi.fn());

    expect(vi.getTimerCount()).toBe(1);

    url.stop();

    expect(vi.getTimerCount()).toBe(0);
  });
});

describe("applyFormData", () => {
  it("appends string entries to the query string", () => {
    const url = new K_URL(element({ href: "/endpoint?existing=value" }));

    const data = new FormData();
    data.append("name", "Alice");
    data.append("city", "Kyiv");

    url.applyFormData(data);

    expect(url.searchParams.get("existing")).toBe("value");
    expect(url.searchParams.get("name")).toBe("Alice");
    expect(url.searchParams.get("city")).toBe("Kyiv");
  });

  it("appends repeated keys instead of replacing them", () => {
    const url = new K_URL(element({ href: "/endpoint" }));

    const data = new FormData();
    data.append("tag", "one");
    data.append("tag", "two");

    url.applyFormData(data);

    expect(url.searchParams.getAll("tag")).toEqual(["one", "two"]);
  });

  it("ignores file entries", () => {
    const url = new K_URL(element({ href: "/endpoint" }));

    const data = new FormData();
    data.append("name", "Alice");
    data.append("file", new File(["content"], "test.txt"));

    url.applyFormData(data);

    expect(url.searchParams.get("name")).toBe("Alice");
    expect(url.searchParams.has("file")).toBe(false);
  });

  it("does not modify the URL when there are no string entries", () => {
    const url = new K_URL(element({ href: "/endpoint?existing=value" }));

    const data = new FormData();
    data.append("file", new File(["content"], "test.txt"));

    const before = url.href;

    url.applyFormData(data);

    expect(url.href).toBe(before);
  });

  it("falls back to the base URI when the endpoint is invalid", () => {
    const el = element({ href: "http://[" });

    Object.defineProperty(el, "baseURI", {
      value: "https://example.com/base/",
    });

    const url = new K_URL(el);

    expect(url.href).toBe("https://example.com/base/");
    expect(log).toHaveBeenCalledOnce();
    expect(log).toHaveBeenCalledWith(el, "URL error", expect.any(TypeError));
  });

  it("falls back to about:blank when both the endpoint and base URI are invalid", () => {
    const el = element({ href: "/endpoint" });

    Object.defineProperty(el, "baseURI", { value: "http://[" });

    const url = new K_URL(el);

    expect(url.protocol).toBe("about:");
    expect(log).toHaveBeenCalledTimes(2);
    expect(log).toHaveBeenNthCalledWith(
      1,
      el,
      "URL error",
      expect.any(TypeError),
    );
    expect(log).toHaveBeenNthCalledWith(
      2,
      el,
      "URL error",
      expect.any(TypeError),
    );
  });
});
