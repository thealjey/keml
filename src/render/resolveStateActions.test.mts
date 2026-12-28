import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  ifColonElements: [] as Element[],
  attribute: vi.fn(),
  isTruthyEl: vi.fn(),
  isValidEl: vi.fn(),
}));

vi.mock("../data.mts", () => ({ ifColonElements: mocks.ifColonElements }));

vi.mock("../util/attribute.mts", () => ({ attribute: mocks.attribute }));

vi.mock("../util/isTruthyEl.mts", () => ({ isTruthyEl: mocks.isTruthyEl }));

vi.mock("../util/isValidEl.mts", () => ({ isValidEl: mocks.isValidEl }));

import { resolveStateActions } from "./resolveStateActions.mts";

describe("resolveStateActions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.ifColonElements.length = 0;
    mocks.attribute.mockReturnValue(null);
    mocks.isTruthyEl.mockReturnValue(false);
    mocks.isValidEl.mockReturnValue(true);
  });

  it("returns an empty string when there are no registered elements", () => {
    expect(resolveStateActions()).toBe("");

    expect(mocks.attribute).not.toHaveBeenCalled();
    expect(mocks.isTruthyEl).not.toHaveBeenCalled();
    expect(mocks.isValidEl).not.toHaveBeenCalled();
  });

  it("collects the invalid action when an element is invalid", () => {
    const el = document.createElement("input");

    mocks.ifColonElements.push(el);
    mocks.isValidEl.mockReturnValue(false);
    mocks.attribute.mockImplementation((_el, name) =>
      name === "if:invalid" ? { value: "invalid" } : null,
    );

    expect(resolveStateActions()).toBe("invalid");

    expect(mocks.isValidEl).toHaveBeenCalledExactlyOnceWith(el);
    expect(mocks.attribute).toHaveBeenCalledExactlyOnceWith(el, "if:invalid");
  });

  it("does not collect the invalid action when an element is valid", () => {
    const el = document.createElement("input");

    mocks.ifColonElements.push(el);
    mocks.isValidEl.mockReturnValue(true);

    expect(resolveStateActions()).toBe("");

    expect(mocks.isValidEl).toHaveBeenCalledExactlyOnceWith(el);
    expect(mocks.attribute).not.toHaveBeenCalledWith(el, "if:invalid");
  });

  it("collects the value action when an element is truthy", () => {
    const el = document.createElement("input");

    mocks.ifColonElements.push(el);
    mocks.isTruthyEl.mockReturnValue(true);
    mocks.attribute.mockImplementation((_el, name) =>
      name === "if:value" ? { value: "has-value" } : null,
    );

    expect(resolveStateActions()).toBe("has-value");

    expect(mocks.isTruthyEl).toHaveBeenCalledExactlyOnceWith(el);
    expect(mocks.attribute).toHaveBeenCalledExactlyOnceWith(el, "if:value");
  });

  it("collects intersection and drag actions when their states are active", () => {
    const el = document.createElement("div");
    el.isIntersecting = true;
    el.isDragging = true;

    mocks.ifColonElements.push(el);
    mocks.attribute.mockImplementation((_el, name) => {
      if (name === "if:intersects") return { value: "intersects" };
      if (name === "if:dragging") return { value: "dragging" };
      return null;
    });

    expect(resolveStateActions()).toBe("intersects dragging");

    expect(mocks.attribute).toHaveBeenCalledWith(el, "if:intersects");
    expect(mocks.attribute).toHaveBeenCalledWith(el, "if:dragging");
  });

  it("collects the dropping action when the element is being dropped on", () => {
    const el = document.createElement("div");
    el.isDropping = true;

    mocks.ifColonElements.push(el);
    mocks.attribute.mockImplementation((_el, name) =>
      name === "if:dropping" ? { value: "dropping" } : null,
    );

    expect(resolveStateActions()).toBe("dropping");
    expect(mocks.attribute).toHaveBeenCalledExactlyOnceWith(el, "if:dropping");
  });

  it("collects loading, failure, and timeout actions from the resolver queue", () => {
    const el = document.createElement("form");
    el.resolverQueue = {
      isLoading: true,
      isFailure: true,
      isTimeout: true,
    } as any;

    mocks.ifColonElements.push(el);
    mocks.attribute.mockImplementation((_el, name) => {
      const values: Record<string, string> = {
        "if:loading": "loading",
        "if:failure": "failure",
        "if:timeout": "timeout",
      };
      return values[name] ? { value: values[name] } : null;
    });

    expect(resolveStateActions()).toBe("loading failure timeout");

    expect(mocks.attribute).toHaveBeenCalledWith(el, "if:loading");
    expect(mocks.attribute).toHaveBeenCalledWith(el, "if:failure");
    expect(mocks.attribute).toHaveBeenCalledWith(el, "if:timeout");
  });

  it("does not collect resolver actions when no resolver queue exists", () => {
    const el = document.createElement("form");

    mocks.ifColonElements.push(el);

    expect(resolveStateActions()).toBe("");

    expect(mocks.attribute).not.toHaveBeenCalledWith(el, "if:loading");
    expect(mocks.attribute).not.toHaveBeenCalledWith(el, "if:failure");
    expect(mocks.attribute).not.toHaveBeenCalledWith(el, "if:timeout");
  });

  it("does not collect inactive state actions", () => {
    const el = document.createElement("div");
    el.resolverQueue = {
      isLoading: false,
      isFailure: false,
      isTimeout: false,
    } as any;

    mocks.ifColonElements.push(el);

    expect(resolveStateActions()).toBe("");

    for (const name of [
      "if:intersects",
      "if:dragging",
      "if:dropping",
      "if:loading",
      "if:failure",
      "if:timeout",
    ]) {
      expect(mocks.attribute).not.toHaveBeenCalledWith(el, name);
    }
  });

  it("skips actions whose corresponding attributes are absent", () => {
    const el = document.createElement("div");
    el.isIntersecting = true;
    el.isDragging = true;
    el.isDropping = true;

    mocks.ifColonElements.push(el);
    mocks.isValidEl.mockReturnValue(false);
    mocks.isTruthyEl.mockReturnValue(true);

    expect(resolveStateActions()).toBe("");

    expect(mocks.attribute).toHaveBeenCalledTimes(5);
  });

  it("joins actions from multiple elements in registration order", () => {
    const first = document.createElement("input");
    const second = document.createElement("div");
    const third = document.createElement("form");

    first.isIntersecting = true;
    second.isDragging = true;
    third.isDropping = true;

    mocks.ifColonElements.push(first, second, third);
    mocks.attribute.mockImplementation((el, name) => {
      if (el === first && name === "if:intersects") return { value: "visible" };
      if (el === second && name === "if:dragging") return { value: "moving" };
      if (el === third && name === "if:dropping") return { value: "target" };
      return null;
    });

    expect(resolveStateActions()).toBe("visible moving target");
  });

  it("preserves empty attribute values in the joined actions", () => {
    const el = document.createElement("div");
    el.isDragging = true;

    mocks.ifColonElements.push(el);
    mocks.attribute.mockImplementation((_el, name) =>
      name === "if:dragging" ? { value: "" } : null,
    );

    expect(resolveStateActions()).toBe("");
    expect(mocks.attribute).toHaveBeenCalledWith(el, "if:dragging");
  });
});
