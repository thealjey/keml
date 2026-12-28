import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  fireNavigate: vi.fn(),
  attribute: vi.fn(),
  K_FormData: vi.fn(),
  K_URL: vi.fn(),
  applyFormData: vi.fn(),
  url: { applyFormData: vi.fn() },
  body: {},
  pushState: vi.fn(),
  replaceState: vi.fn(),
  assign: vi.fn(),
  replace: vi.fn(),
}));

vi.mock("../event/fireNavigate.mts", () => ({
  fireNavigate: mocks.fireNavigate,
}));

vi.mock("../util/attribute.mts", () => ({ attribute: mocks.attribute }));

vi.mock("./K_FormData.mts", () => ({
  K_FormData: class {
    constructor(...args: unknown[]) {
      mocks.K_FormData(...args);
      return mocks.body;
    }
  },
}));

vi.mock("./K_URL.mts", () => ({
  K_URL: class {
    constructor(...args: unknown[]) {
      mocks.K_URL(...args);
      return mocks.url;
    }
  },
}));

import { executeNavigate } from "./executeNavigate.mts";

describe("executeNavigate", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.attribute.mockReturnValue(undefined);
    mocks.url.applyFormData = mocks.applyFormData;

    vi.stubGlobal("history", {
      pushState: mocks.pushState,
      replaceState: mocks.replaceState,
    });

    vi.stubGlobal("location", { assign: mocks.assign, replace: mocks.replace });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("constructs the URL and form data from the element", () => {
    const el = document.createElement("form");

    executeNavigate(el);

    expect(mocks.K_URL).toHaveBeenCalledOnce();
    expect(mocks.K_URL).toHaveBeenCalledWith(el);
    expect(mocks.K_FormData).toHaveBeenCalledOnce();
    expect(mocks.K_FormData).toHaveBeenCalledWith(el);
    expect(mocks.attribute).toHaveBeenCalledWith(el, "navigate-method");
    expect(mocks.applyFormData).toHaveBeenCalledOnce();
    expect(mocks.applyFormData).toHaveBeenCalledWith(mocks.body);
  });

  it("uses pushState and fires navigate", () => {
    mocks.attribute.mockReturnValue({ value: "pushState" });
    const el = document.createElement("form");

    executeNavigate(el);

    expect(mocks.pushState).toHaveBeenCalledOnce();
    expect(mocks.pushState).toHaveBeenCalledWith(
      expect.any(Object),
      "",
      mocks.url,
    );
    expect(mocks.replaceState).not.toHaveBeenCalled();
    expect(mocks.fireNavigate).toHaveBeenCalledOnce();
    expect(mocks.assign).not.toHaveBeenCalled();
    expect(mocks.replace).not.toHaveBeenCalled();
  });

  it("uses replaceState and fires navigate", () => {
    mocks.attribute.mockReturnValue({ value: "replaceState" });
    const el = document.createElement("form");

    executeNavigate(el);

    expect(mocks.replaceState).toHaveBeenCalledOnce();
    expect(mocks.replaceState).toHaveBeenCalledWith(
      expect.any(Object),
      "",
      mocks.url,
    );
    expect(mocks.pushState).not.toHaveBeenCalled();
    expect(mocks.fireNavigate).toHaveBeenCalledOnce();
    expect(mocks.assign).not.toHaveBeenCalled();
    expect(mocks.replace).not.toHaveBeenCalled();
  });

  it("uses location.assign for the assign method", () => {
    mocks.attribute.mockReturnValue({ value: "assign" });
    const el = document.createElement("form");

    executeNavigate(el);

    expect(mocks.assign).toHaveBeenCalledOnce();
    expect(mocks.assign).toHaveBeenCalledWith(mocks.url);
    expect(mocks.replace).not.toHaveBeenCalled();
    expect(mocks.fireNavigate).not.toHaveBeenCalled();
  });

  it("uses location.replace for the replace method", () => {
    mocks.attribute.mockReturnValue({ value: "replace" });
    const el = document.createElement("form");

    executeNavigate(el);

    expect(mocks.replace).toHaveBeenCalledOnce();
    expect(mocks.replace).toHaveBeenCalledWith(mocks.url);
    expect(mocks.assign).not.toHaveBeenCalled();
    expect(mocks.fireNavigate).not.toHaveBeenCalled();
  });

  it("defaults to location.assign when the attribute is absent", () => {
    const el = document.createElement("form");

    executeNavigate(el);

    expect(mocks.assign).toHaveBeenCalledOnce();
    expect(mocks.assign).toHaveBeenCalledWith(mocks.url);
    expect(mocks.replace).not.toHaveBeenCalled();
    expect(mocks.fireNavigate).not.toHaveBeenCalled();
  });

  it("defaults to location.assign for an unrecognized method", () => {
    mocks.attribute.mockReturnValue({ value: "unknown" });
    const el = document.createElement("form");

    executeNavigate(el);

    expect(mocks.assign).toHaveBeenCalledOnce();
    expect(mocks.assign).toHaveBeenCalledWith(mocks.url);
    expect(mocks.replace).not.toHaveBeenCalled();
    expect(mocks.fireNavigate).not.toHaveBeenCalled();
  });

  it("applies form data before performing navigation", () => {
    mocks.attribute.mockReturnValue({ value: "pushState" });
    const el = document.createElement("form");

    executeNavigate(el);

    expect(mocks.applyFormData.mock.invocationCallOrder[0]).toBeLessThan(
      mocks.pushState.mock.invocationCallOrder[0]!,
    );
    expect(mocks.pushState.mock.invocationCallOrder[0]).toBeLessThan(
      mocks.fireNavigate.mock.invocationCallOrder[0]!,
    );
  });
});
