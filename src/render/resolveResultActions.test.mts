import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ attribute: vi.fn() }));

vi.mock("../util/attribute.mts", () => ({ attribute: mocks.attribute }));

import { resolveResultActions } from "./resolveResultActions.mts";

describe("resolveResultActions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.attribute.mockReturnValue(undefined);
  });

  it("combines success and result attributes", () => {
    const el = document.createElement("form");

    mocks.attribute.mockImplementation((_el, name) => {
      if (name === "success") return { value: "created updated" };
      if (name === "result") return { value: "list" };
      return undefined;
    });

    expect(resolveResultActions({ el, isFailure: false } as any)).toBe(
      "created updated list",
    );

    expect(mocks.attribute).toHaveBeenNthCalledWith(1, el, "success");
    expect(mocks.attribute).toHaveBeenNthCalledWith(2, el, "result");
  });

  it("combines failure and result attributes", () => {
    const el = document.createElement("form");

    mocks.attribute.mockImplementation((_el, name) => {
      if (name === "failure") return { value: "invalid" };
      if (name === "result") return { value: "errors" };
      return undefined;
    });

    expect(resolveResultActions({ el, isFailure: true } as any)).toBe(
      "invalid errors",
    );

    expect(mocks.attribute).toHaveBeenNthCalledWith(1, el, "failure");
    expect(mocks.attribute).toHaveBeenNthCalledWith(2, el, "result");
  });

  it("uses empty strings when both attributes are absent", () => {
    const el = document.createElement("form");

    expect(resolveResultActions({ el, isFailure: false } as any)).toBe(" ");

    expect(mocks.attribute).toHaveBeenNthCalledWith(1, el, "success");
    expect(mocks.attribute).toHaveBeenNthCalledWith(2, el, "result");
  });

  it("preserves an empty attribute value", () => {
    const el = document.createElement("form");

    mocks.attribute.mockImplementation((_el, name) =>
      name === "success" ? { value: "" } : { value: "target" },
    );

    expect(resolveResultActions({ el, isFailure: false } as any)).toBe(
      " target",
    );
  });
});
