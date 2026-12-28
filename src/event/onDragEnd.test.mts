import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  markStateDirty: vi.fn(),
  attribute: vi.fn(),
}));

vi.mock("../data.mts", () => ({ markStateDirty: mocks.markStateDirty }));

vi.mock("../util/attribute.mts", () => ({ attribute: mocks.attribute }));

import { onDragEnd } from "./onDragEnd.mts";

describe("onDragEnd", () => {
  let target: Element;

  beforeEach(() => {
    vi.clearAllMocks();
    target = document.createElement("div");
    target.isDragging = true;
  });

  it("clears the dragging state and marks state dirty", () => {
    mocks.attribute.mockReturnValue({});

    onDragEnd({ target, dataTransfer: {} } as any);

    expect(mocks.attribute).toHaveBeenCalledExactlyOnceWith(
      target,
      "if:dragging",
    );
    expect(target.isDragging).toBe(false);
    expect(mocks.markStateDirty).toHaveBeenCalledExactlyOnceWith();
  });

  it("does nothing when dataTransfer is missing", () => {
    onDragEnd({ target, dataTransfer: null } as any);

    expect(mocks.attribute).not.toHaveBeenCalled();
    expect(target.isDragging).toBe(true);
    expect(mocks.markStateDirty).not.toHaveBeenCalled();
  });

  it("does nothing when the target is not an Element", () => {
    const nonElement = {};

    onDragEnd({ target: nonElement, dataTransfer: {} } as any);

    expect(mocks.attribute).not.toHaveBeenCalled();
    expect(mocks.markStateDirty).not.toHaveBeenCalled();
  });

  it("does nothing when the dragging attribute is absent", () => {
    mocks.attribute.mockReturnValue(null);

    onDragEnd({ target, dataTransfer: {} } as any);

    expect(mocks.attribute).toHaveBeenCalledExactlyOnceWith(
      target,
      "if:dragging",
    );
    expect(target.isDragging).toBe(true);
    expect(mocks.markStateDirty).not.toHaveBeenCalled();
  });
});
