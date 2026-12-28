import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ attribute: vi.fn(), log: vi.fn() }));

vi.mock("../util/attribute.mts", () => ({ attribute: mocks.attribute }));
vi.mock("../util/log.mts", () => ({ log: mocks.log }));

import { K_URL, methodAttrs } from "./K_URL.mts";

const createElement = (attrs: Record<string, string> = {}) => {
  const el = document.createElement("div");

  for (const [name, value] of Object.entries(attrs)) {
    el.setAttribute(name, value);
  }

  return el;
};

const defineResolver = (property: string, resolver: Resolver) => {
  const descriptor = Object.getOwnPropertyDescriptor(window, property);

  Object.defineProperty(window, property, {
    configurable: true,
    value: resolver,
  });

  return () => {
    if (descriptor) {
      Object.defineProperty(window, property, descriptor);
    } else {
      delete (window as any)[property];
    }
  };
};

const originalNodeEnv = process.env["NODE_ENV"];

beforeEach(() => {
  vi.clearAllMocks();

  mocks.attribute.mockImplementation((el: Element, name: string) =>
    el.getAttributeNode(name),
  );
});

afterEach(() => {
  vi.useRealTimers();

  if (originalNodeEnv === undefined) {
    delete process.env["NODE_ENV"];
  } else {
    process.env["NODE_ENV"] = originalNodeEnv;
  }
});

describe("methodAttrs", () => {
  it("contains every supported URL attribute", () => {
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

describe("K_URL", () => {
  it("uses the URL attribute and the element base URI", () => {
    const el = createElement({ href: "/api/tasks" });
    const url = new K_URL(el);

    expect(url.href).toBe(new URL("/api/tasks/", el.baseURI).href);
    expect(url.el).toBe(el);
    expect(mocks.attribute).toHaveBeenCalledWith(el, "href");
  });

  it("uses an empty endpoint when no URL attribute exists", () => {
    const el = createElement();
    const url = new K_URL(el);

    expect(url.href).toBe(new URL("", el.baseURI).href);
    expect(url.method).toBe("GET");
    expect(mocks.attribute).not.toHaveBeenCalledWith(el, undefined);
  });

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
  ])("uses %s to determine the default method", (name, method) => {
    const el = createElement({ [name]: "/endpoint" });

    expect(new K_URL(el).method).toBe(method);
  });

  it("uses the method attribute when present", () => {
    const el = createElement({ post: "/endpoint", method: "patch" });

    expect(new K_URL(el).method).toBe("PATCH");
  });

  it("uppercases the method attribute", () => {
    const el = createElement({ href: "/endpoint", method: "pOsT" });

    expect(new K_URL(el).method).toBe("POST");
  });

  it("keeps an empty method attribute instead of using the default", () => {
    const el = createElement({ href: "/endpoint", method: "" });

    expect(new K_URL(el).method).toBe("");
  });

  it("uses the first matching URL attribute", () => {
    const el = createElement({ action: "/first", href: "/second" });

    expect(new K_URL(el).pathname).toBe("/first/");
    expect(mocks.attribute).toHaveBeenCalledWith(el, "action");
    expect(mocks.attribute).not.toHaveBeenCalledWith(el, "href");
  });

  it("logs an invalid endpoint and falls back to the base URI", () => {
    const el = createElement({ href: "http://[" });
    const url = new K_URL(el);

    expect(url.href).toBe(new URL("", el.baseURI).href);
    expect(mocks.log).toHaveBeenCalledWith(
      el,
      "URL error",
      expect.any(TypeError),
    );
  });

  it("adds a trailing slash to directory-like paths", () => {
    const el = createElement({ href: "/api/tasks" });

    expect(new K_URL(el).pathname).toBe("/api/tasks/");
  });

  it("does not add a trailing slash to file-like paths", () => {
    const el = createElement({ href: "/api/tasks.json" });

    expect(new K_URL(el).pathname).toBe("/api/tasks.json");
  });

  it("removes trailing slashes before normalizing the path", () => {
    const el = createElement({ href: "/api/tasks///" });

    expect(new K_URL(el).pathname).toBe("/api/tasks/");
  });

  it("sets isRemote in production for remote URLs", () => {
    process.env["NODE_ENV"] = "production";

    const url = new K_URL(createElement({ href: "https://example.test/api" }));

    expect(url.isRemote).toBe(true);
  });

  it("does not set isRemote outside production", () => {
    process.env["NODE_ENV"] = "development";

    const url = new K_URL(createElement({ href: "https://example.test/api" }));

    expect(url.isRemote).toBe(false);
  });

  it("uses a local resolver from window for javascript URLs", async () => {
    const resolver = vi.fn(() => Promise.resolve(new Response("local")));
    const restore = defineResolver("kemlTestResolver", resolver);

    try {
      const el = createElement({ href: "javascript:kemlTestResolver" });
      const url = new K_URL(el);
      const req = new Request("https://example.test");

      expect(url.isRemote).toBe(false);
      await expect(url.resolver(req)).resolves.toBeInstanceOf(Response);
      expect(resolver).toHaveBeenCalledWith(req);
    } finally {
      restore();
    }
  });

  it("uses a null resolver when a local resolver cannot be found", async () => {
    const el = createElement({ href: "javascript:kemlMissingResolver" });
    const url = new K_URL(el);

    expect(mocks.log).toHaveBeenCalledWith(
      el,
      "cannot find local resolver",
      "kemlMissingResolver",
    );

    const response = await url.resolver(new Request("https://example.test"));

    expect(response).toBeInstanceOf(Response);
    expect(await response.text()).toBe("");
  });

  it("uses a blank resolver for about:blank", async () => {
    const url = new K_URL(createElement({ href: "about:blank" }));
    const response = await url.resolver(new Request("https://example.test"));

    expect(response).toBeInstanceOf(Response);
    expect(await response.text()).toBe("");
  });

  it("reads the timeout attribute as a number", () => {
    const url = new K_URL(createElement({ href: "/endpoint", timeout: "250" }));

    expect(url.timeout).toBe(250);
  });

  it("uses zero when the timeout attribute is absent", () => {
    const url = new K_URL(createElement({ href: "/endpoint" }));

    expect(url.timeout).toBe(0);
  });

  it("uses zero for an empty timeout attribute", () => {
    const url = new K_URL(createElement({ href: "/endpoint", timeout: "" }));

    expect(url.timeout).toBe(0);
  });
});

describe("K_URL.stop", () => {
  it("clears the pending timer", () => {
    vi.useFakeTimers();

    const url = new K_URL(createElement({ href: "/endpoint" }));
    const callback = vi.fn();

    url.timer = setTimeout(callback, 100) as any;

    const timer = url.timer;
    url.stop();

    expect(vi.getTimerCount()).toBe(0);
    expect(url.timer).toBe(timer);

    vi.advanceTimersByTime(100);

    expect(callback).not.toHaveBeenCalled();
  });

  it("does nothing when there is no pending timer", () => {
    const url = new K_URL(createElement({ href: "/endpoint" }));

    expect(() => url.stop()).not.toThrow();
  });
});

describe("K_URL.abort", () => {
  it("rejects an active resolver operation with AbortError", async () => {
    const resolver = vi.fn(() => new Promise<Response>(() => {}));
    const restore = defineResolver("kemlAbortResolver", resolver);

    try {
      const url = new K_URL(
        createElement({ href: "javascript:kemlAbortResolver" }),
      );
      const req = new Request("https://example.test");
      const pending = url.resolver(req);
      const assertion = expect(pending).rejects.toMatchObject({
        name: "AbortError",
        message: "Abort",
      });

      url.abort();

      await assertion;
      expect(resolver).toHaveBeenCalledWith(req);
    } finally {
      restore();
    }
  });

  it("does nothing when no abort operation is active", () => {
    const url = new K_URL(createElement({ href: "/endpoint" }));

    expect(() => url.abort()).not.toThrow();
  });
});

describe("K_URL.resolver", () => {
  it("returns the resolver response", async () => {
    const response = new Response("resolved");
    const resolver = vi.fn(() => Promise.resolve(response));
    const restore = defineResolver("kemlResponseResolver", resolver);

    try {
      const url = new K_URL(
        createElement({ href: "javascript:kemlResponseResolver" }),
      );
      const req = new Request("https://example.test");

      await expect(url.resolver(req)).resolves.toBe(response);
      expect(resolver).toHaveBeenCalledWith(req);
      expect(url.timer).toBeUndefined();
    } finally {
      restore();
    }
  });

  it("rejects when the resolver throws", async () => {
    const error = new Error("resolver failed");
    const restore = defineResolver("kemlThrowingResolver", () => {
      throw error;
    });

    try {
      const url = new K_URL(
        createElement({ href: "javascript:kemlThrowingResolver" }),
      );

      await expect(
        url.resolver(new Request("https://example.test")),
      ).rejects.toBe(error);
    } finally {
      restore();
    }
  });

  it("rejects with TimeoutError when the resolver exceeds the timeout", async () => {
    vi.useFakeTimers();

    const restore = defineResolver(
      "kemlSlowResolver",
      () => new Promise<Response>(() => {}),
    );

    try {
      const url = new K_URL(
        createElement({ href: "javascript:kemlSlowResolver", timeout: "100" }),
      );

      const pending = url.resolver(new Request("https://example.test"));

      const assertion = expect(pending).rejects.toMatchObject({
        name: "TimeoutError",
        message: "Timeout",
      });

      await vi.advanceTimersByTimeAsync(100);
      await assertion;

      expect(vi.getTimerCount()).toBe(0);
      expect(url.timer).toBeDefined();
    } finally {
      restore();
    }
  });

  it("does not create a timeout when timeout is zero", async () => {
    vi.useFakeTimers();

    const resolver = vi.fn(() => Promise.resolve(new Response("ok")));
    const restore = defineResolver("kemlNoTimeoutResolver", resolver);

    try {
      const url = new K_URL(
        createElement({ href: "javascript:kemlNoTimeoutResolver" }),
      );

      await url.resolver(new Request("https://example.test"));

      expect(resolver).toHaveBeenCalledOnce();
      expect(vi.getTimerCount()).toBe(0);
    } finally {
      restore();
    }
  });
});

describe("K_URL.applyFormData", () => {
  it("appends string entries to the query parameters", () => {
    const url = new K_URL(createElement({ href: "/search" }));
    const formData = new FormData();

    formData.append("query", "keml");
    formData.append("page", "2");

    url.applyFormData(formData);

    expect(url.searchParams.getAll("query")).toEqual(["keml"]);
    expect(url.searchParams.getAll("page")).toEqual(["2"]);
  });

  it("appends repeated keys without replacing existing values", () => {
    const url = new K_URL(createElement({ href: "/search?tag=existing" }));
    const formData = new FormData();

    formData.append("tag", "first");
    formData.append("tag", "second");

    url.applyFormData(formData);

    expect(url.searchParams.getAll("tag")).toEqual([
      "existing",
      "first",
      "second",
    ]);
  });

  it("ignores file entries", () => {
    const url = new K_URL(createElement({ href: "/upload" }));
    const formData = new FormData();

    formData.append(
      "file",
      new File(["contents"], "test.txt", { type: "text/plain" }),
    );
    formData.append("description", "test");

    url.applyFormData(formData);

    expect(url.searchParams.has("file")).toBe(false);
    expect(url.searchParams.get("description")).toBe("test");
  });

  it("does nothing for empty form data", () => {
    const url = new K_URL(createElement({ href: "/search" }));

    url.applyFormData(new FormData());

    expect(url.search).toBe("");
  });

  it("falls back to about:blank when the base URI is also invalid", () => {
    const el = createElement({ href: "http://[" });

    Object.defineProperty(el, "baseURI", {
      configurable: true,
      value: "http://[",
    });

    const url = new K_URL(el);

    expect(url.href).toBe("about:blank");
    expect(mocks.log).toHaveBeenCalledTimes(2);
    expect(mocks.log).toHaveBeenLastCalledWith(
      el,
      "URL error",
      expect.any(TypeError),
    );
  });
});
