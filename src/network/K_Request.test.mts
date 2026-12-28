import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  attribute: vi.fn(),
  K_FormData: vi.fn(),
  K_Headers: vi.fn(),
  formData: null as unknown,
  headers: null as unknown,
}));

vi.mock("../util/attribute.mts", () => ({ attribute: mocks.attribute }));

vi.mock("./K_FormData.mts", () => ({
  K_FormData: class {
    constructor(...args: unknown[]) {
      mocks.K_FormData(...args);
      return mocks.formData as any;
    }
  },
}));

vi.mock("./K_Headers.mts", () => ({
  K_Headers: class {
    constructor(...args: unknown[]) {
      mocks.K_Headers(...args);
      return mocks.headers as any;
    }
  },
}));

import { K_Request } from "./K_Request.mts";

const createInput = (method = "POST") => {
  const el = document.createElement("form");
  const input = Object.assign(new URL("https://example.com/resource"), {
    method,
    el,
    applyFormData: vi.fn(),
    abort: vi.fn(),
  });

  return { el, input };
};

describe("K_Request", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    const formData = new FormData();
    formData.append("field", "value");

    mocks.formData = formData;
    mocks.headers = new Headers({ "X-Test": "test" });
    mocks.attribute.mockReturnValue(undefined);
  });

  it("constructs the request using the supplied URL and element", () => {
    const { el, input } = createInput();

    const request = new K_Request(input as any);

    expect(request.url).toBe(input.href);
    expect(request.method).toBe("POST");
    expect(request.el).toBe(el);
    expect(mocks.K_Headers).toHaveBeenCalledOnce();
    expect(mocks.K_Headers).toHaveBeenCalledWith(el);
    expect(mocks.K_FormData).toHaveBeenCalledOnce();
    expect(mocks.K_FormData).toHaveBeenCalledWith(el);
  });

  it("appends form data to the URL for GET requests", () => {
    const { input } = createInput("GET");

    const request = new K_Request(input as any);

    expect(input.applyFormData).toHaveBeenCalledOnce();
    expect(input.applyFormData).toHaveBeenCalledWith(mocks.formData);
    expect(request.body).toBeNull();
  });

  it("uses form data as the body for non-GET requests", async () => {
    const { input } = createInput("POST");

    const request = new K_Request(input as any);

    expect(input.applyFormData).not.toHaveBeenCalled();
    expect(await request.formData()).toEqual(mocks.formData);
  });

  it("checks the keepalive attribute", () => {
    const { el, input } = createInput();
    mocks.attribute.mockImplementation((_element, name) =>
      name === "keepalive" ? { value: "" } : undefined,
    );

    new K_Request(input as any);

    expect(mocks.attribute).toHaveBeenCalledWith(el, "keepalive");
  });

  it("uses the referrer-policy attribute", () => {
    const { el, input } = createInput();
    mocks.attribute.mockImplementation((_, name) =>
      name === "referrer-policy" ? { value: "no-referrer" } : undefined,
    );

    const request = new K_Request(input as any);

    expect(mocks.attribute).toHaveBeenCalledWith(el, "referrer-policy");
    expect(request.referrerPolicy).toBe("no-referrer");
  });

  it.each([
    ["cache", "no-store"],
    ["credentials", "include"],
    ["integrity", "sha256-test"],
    ["mode", "cors"],
    ["priority", "high"],
    ["redirect", "manual"],
    ["referrer", "https://example.com/"],
  ] as const)("reads the %s attribute", (name, value) => {
    const { el, input } = createInput();
    mocks.attribute.mockImplementation((_, attrName) =>
      attrName === name ? { value } : undefined,
    );

    new K_Request(input as any);

    expect(mocks.attribute).toHaveBeenCalledWith(el, name);
  });

  it("creates an associated abort controller", () => {
    const { input } = createInput();

    const request = new K_Request(input as any);

    expect(request.signal).toBe(request.controller.signal);
    expect(request.signal.aborted).toBe(false);
  });

  it("aborts the request and its URL operation", () => {
    const { input } = createInput();
    const request = new K_Request(input as any);

    request.abort();

    expect(request.signal.aborted).toBe(true);
    expect(input.abort).toHaveBeenCalledOnce();
  });

  it("reports withCredentials as true when credentials are included", () => {
    const { input } = createInput();
    mocks.attribute.mockImplementation((_, name) =>
      name === "credentials" ? { value: "include" } : undefined,
    );

    const request = new K_Request(input as any);

    expect(request.withCredentials).toBe(true);
  });

  it.each(["omit", "same-origin", undefined])(
    "reports withCredentials as false when credentials are %s",
    credentials => {
      const { input } = createInput();
      mocks.attribute.mockImplementation((_, name) =>
        name === "credentials" && credentials ?
          { value: credentials }
        : undefined,
      );

      const request = new K_Request(input as any);

      expect(request.withCredentials).toBe(false);
    },
  );
});
