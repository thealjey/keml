import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ attribute: vi.fn() }));

vi.mock("./attribute.mts", () => ({ attribute: mocks.attribute }));

import { findDropZone } from "./findDropZone.mts";

describe("findDropZone", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns the target when it has a dropzone attribute", () => {
    const el = document.createElement("div");
    mocks.attribute.mockReturnValue({ value: "copy" });

    expect(findDropZone(el)).toBe(el);
    expect(mocks.attribute).toHaveBeenCalledWith(el, "dropzone");
  });

  it("finds the closest ancestor with a dropzone attribute", () => {
    const ancestor = document.createElement("div");
    const parent = document.createElement("div");
    const target = document.createElement("span");
    ancestor.append(parent);
    parent.append(target);

    mocks.attribute.mockImplementation((el: Element) =>
      el === ancestor ? { value: "move" } : null,
    );

    expect(findDropZone(target)).toBe(ancestor);
    expect(mocks.attribute).toHaveBeenCalledTimes(3);
  });

  it("returns null when no ancestor has a dropzone attribute", () => {
    const parent = document.createElement("div");
    const target = document.createElement("span");
    parent.append(target);

    expect(findDropZone(target)).toBeNull();
    expect(mocks.attribute).toHaveBeenCalledTimes(2);
  });

  it("starts from the parent element when the target is not an Element", () => {
    const parent = document.createElement("div");
    const target = document.createTextNode("text");
    parent.append(target);
    mocks.attribute.mockReturnValue({ value: "copy" });

    expect(findDropZone(target)).toBe(parent);
    expect(mocks.attribute).toHaveBeenCalledOnce();
    expect(mocks.attribute).toHaveBeenCalledWith(parent, "dropzone");
  });

  it("returns null for a null target", () => {
    expect(findDropZone(null)).toBeUndefined();
    expect(mocks.attribute).not.toHaveBeenCalled();
  });
});
