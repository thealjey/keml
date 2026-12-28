import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  markStateDirty: vi.fn(),
  attribute: vi.fn(),
  findDropZone: vi.fn(),
}));

vi.mock("../data.mts", () => ({ markStateDirty: mocks.markStateDirty }));

vi.mock("../util/attribute.mts", () => ({ attribute: mocks.attribute }));

vi.mock("../util/findDropZone.mts", () => ({
  findDropZone: mocks.findDropZone,
}));

import { onDragLeave } from "./onDragLeave.mts";

describe("onDragLeave", () => {
  let el: HTMLDivElement;
  let dataTransfer: DataTransfer;

  beforeEach(() => {
    vi.clearAllMocks();

    el = document.createElement("div");
    el.isDragOver = true;
    el.isDropping = true;
    el.allowedDrop = true;

    dataTransfer = {} as DataTransfer;
    mocks.findDropZone.mockReturnValue(el);
    mocks.attribute.mockReturnValue(null);
  });

  it("does nothing when dataTransfer is missing", () => {
    onDragLeave({ target: el, dataTransfer: null } as any);

    expect(mocks.findDropZone).not.toHaveBeenCalled();
    expect(mocks.attribute).not.toHaveBeenCalled();
    expect(mocks.markStateDirty).not.toHaveBeenCalled();
    expect(el.isDragOver).toBe(true);
    expect(el.isDropping).toBe(true);
    expect(el.allowedDrop).toBe(true);
  });

  it("does nothing when no dropzone is found", () => {
    mocks.findDropZone.mockReturnValue(null);

    onDragLeave({ target: el, dataTransfer } as any);

    expect(mocks.findDropZone).toHaveBeenCalledWith(el);
    expect(mocks.attribute).not.toHaveBeenCalled();
    expect(mocks.markStateDirty).not.toHaveBeenCalled();
    expect(el.isDragOver).toBe(true);
    expect(el.isDropping).toBe(true);
    expect(el.allowedDrop).toBe(true);
  });

  it("preserves state when moving between descendants of the dropzone", () => {
    const child = document.createElement("span");
    const relatedTarget = document.createElement("button");
    el.append(child, relatedTarget);

    onDragLeave({ target: child, relatedTarget, dataTransfer } as any);

    expect(mocks.findDropZone).toHaveBeenCalledWith(child);
    expect(mocks.attribute).not.toHaveBeenCalled();
    expect(mocks.markStateDirty).not.toHaveBeenCalled();
    expect(el.isDragOver).toBe(true);
    expect(el.isDropping).toBe(true);
    expect(el.allowedDrop).toBe(true);
  });

  it("resets state when leaving the dropzone from a descendant", () => {
    const child = document.createElement("span");
    const outside = document.createElement("div");
    el.append(child);

    onDragLeave({ target: child, relatedTarget: outside, dataTransfer } as any);

    expect(el.isDragOver).toBe(false);
    expect(el.isDropping).toBe(false);
    expect(el.allowedDrop).toBe(false);
    expect(el.dropEffect).toBeUndefined();
    expect(mocks.attribute).toHaveBeenCalledWith(el, "if:dropping");
    expect(mocks.markStateDirty).not.toHaveBeenCalled();
  });

  it("resets state when relatedTarget is null", () => {
    onDragLeave({ target: el, relatedTarget: null, dataTransfer } as any);

    expect(el.isDragOver).toBe(false);
    expect(el.isDropping).toBe(false);
    expect(el.allowedDrop).toBe(false);
    expect(el.dropEffect).toBeUndefined();
    expect(mocks.attribute).toHaveBeenCalledWith(el, "if:dropping");
    expect(mocks.markStateDirty).not.toHaveBeenCalled();
  });

  it("does nothing when the dropzone is not being dragged over", () => {
    el.isDragOver = false;

    onDragLeave({ target: el, dataTransfer } as any);

    expect(mocks.findDropZone).toHaveBeenCalledWith(el);
    expect(mocks.attribute).not.toHaveBeenCalled();
    expect(mocks.markStateDirty).not.toHaveBeenCalled();
    expect(el.isDropping).toBe(true);
    expect(el.allowedDrop).toBe(true);
  });

  it("marks state dirty when the dropzone has if:dropping", () => {
    mocks.attribute.mockReturnValue({});

    onDragLeave({ target: el, dataTransfer } as any);

    expect(el.isDragOver).toBe(false);
    expect(el.isDropping).toBe(false);
    expect(el.allowedDrop).toBe(false);
    expect(el.dropEffect).toBeUndefined();
    expect(mocks.attribute).toHaveBeenCalledWith(el, "if:dropping");
    expect(mocks.markStateDirty).toHaveBeenCalledOnce();
  });
});
