import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  applyFormData: vi.fn(),
  fireNavigate: vi.fn(),
  formDataInstances: [] as any[],
  urlInstances: [] as any[],
}));

vi.mock("../event/fireNavigate.mts", () => ({
  fireNavigate: mocks.fireNavigate,
}));

vi.mock("./K_FormData.mts", () => ({
  K_FormData: class {
    constructor(public el: Element) {
      mocks.formDataInstances.push(this);
    }
  },
}));

vi.mock("./K_URL.mts", () => ({
  K_URL: class {
    href: string;

    constructor(public el: Element) {
      this.href = "https://example.com/result";
      mocks.urlInstances.push(this);
    }

    applyFormData(body: unknown) {
      mocks.applyFormData(this, body);
    }
  },
}));

import { executeNavigate } from "./executeNavigate.mts";

describe("executeNavigate", () => {
  beforeEach(() => {
    mocks.applyFormData.mockClear();
    mocks.fireNavigate.mockClear();
    mocks.formDataInstances.length = 0;
    mocks.urlInstances.length = 0;
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("uses pushState and fires navigation", () => {
    const pushState = vi
      .spyOn(history, "pushState")
      .mockImplementation(() => {});
    const el = document.createElement("a");
    el.setAttribute("navigate-method", "pushState");

    executeNavigate(el);

    expect(pushState).toHaveBeenCalledWith(
      {},
      "",
      expect.objectContaining({ href: "https://example.com/result" }),
    );
    expect(mocks.fireNavigate).toHaveBeenCalledOnce();
  });

  it("uses replaceState and fires navigation", () => {
    const replaceState = vi
      .spyOn(history, "replaceState")
      .mockImplementation(() => {});
    const el = document.createElement("a");
    el.setAttribute("navigate-method", "replaceState");

    executeNavigate(el);

    expect(replaceState).toHaveBeenCalledWith(
      {},
      "",
      expect.objectContaining({ href: "https://example.com/result" }),
    );
    expect(mocks.fireNavigate).toHaveBeenCalledOnce();
  });

  it("uses location.assign for the assign method", () => {
    const assign = vi.fn();
    vi.stubGlobal("location", { assign, replace: vi.fn() });

    const el = document.createElement("a");
    el.setAttribute("navigate-method", "assign");

    executeNavigate(el);

    expect(assign).toHaveBeenCalledWith(
      expect.objectContaining({ href: "https://example.com/result" }),
    );
    expect(mocks.fireNavigate).not.toHaveBeenCalled();
  });

  it("uses location.replace for the replace method", () => {
    const replace = vi.fn();
    vi.stubGlobal("location", { assign: vi.fn(), replace });

    const el = document.createElement("a");
    el.setAttribute("navigate-method", "replace");

    executeNavigate(el);

    expect(replace).toHaveBeenCalledWith(
      expect.objectContaining({ href: "https://example.com/result" }),
    );
  });

  it("defaults to location.assign for an absent method", () => {
    const assign = vi.fn();
    vi.stubGlobal("location", { assign, replace: vi.fn() });

    executeNavigate(document.createElement("a"));

    expect(assign).toHaveBeenCalledOnce();
  });

  it("defaults to location.assign for an unknown method", () => {
    const assign = vi.fn();
    vi.stubGlobal("location", { assign, replace: vi.fn() });

    const el = document.createElement("a");
    el.setAttribute("navigate-method", "unknown");

    executeNavigate(el);

    expect(assign).toHaveBeenCalledOnce();
  });

  it("applies form data to the URL before dispatching navigation", () => {
    const el = document.createElement("form");

    executeNavigate(el);

    expect(mocks.applyFormData).toHaveBeenCalledWith(
      mocks.urlInstances[0],
      mocks.formDataInstances[0],
    );
  });
});
