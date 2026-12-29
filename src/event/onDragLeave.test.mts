import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ findDropZone: vi.fn() }));

vi.mock("../util/findDropZone.mts", () => ({
  findDropZone: mocks.findDropZone,
}));

import { onDragLeave } from "./onDragLeave.mts";

type DropZone = HTMLElement & {
  isDragOver: boolean;
  isDropping: boolean;
  allowedDrop: boolean;
  dropEffect: DataTransfer["dropEffect"] | undefined;
};

describe("onDragLeave", () => {
  let el: DropZone;
  let target: HTMLElement;

  const createEvent = ({
    dataTransfer = {} as DataTransfer,
    relatedTarget = null,
  }: {
    dataTransfer?: DataTransfer | null;
    relatedTarget?: EventTarget | null;
  } = {}) => ({ target, dataTransfer, relatedTarget }) as any as DragEvent;

  beforeEach(() => {
    mocks.findDropZone.mockReset();

    el = document.createElement("div") as DropZone;
    el.isDragOver = true;
    el.isDropping = true;
    el.allowedDrop = true;
    el.dropEffect = "copy";

    target = document.createElement("div");
    el.append(target);

    mocks.findDropZone.mockReturnValue(el);
  });

  it("resets the dropzone state when the pointer leaves", () => {
    onDragLeave(createEvent());

    expect(mocks.findDropZone).toHaveBeenCalledWith(target);
    expect(el.isDragOver).toBe(false);
    expect(el.isDropping).toBe(false);
    expect(el.allowedDrop).toBe(false);
    expect(el.dropEffect).toBeUndefined();
  });

  it("resets the dropzone state when the pointer enters an unrelated element", () => {
    const unrelated = document.createElement("div");

    onDragLeave(createEvent({ relatedTarget: unrelated }));

    expect(el.isDragOver).toBe(false);
    expect(el.isDropping).toBe(false);
    expect(el.allowedDrop).toBe(false);
    expect(el.dropEffect).toBeUndefined();
  });

  it("does not reset the state when the pointer enters a descendant", () => {
    const child = document.createElement("span");
    el.append(child);

    onDragLeave(createEvent({ relatedTarget: child }));

    expect(el.isDragOver).toBe(true);
    expect(el.isDropping).toBe(true);
    expect(el.allowedDrop).toBe(true);
    expect(el.dropEffect).toBe("copy");
  });

  it("does not reset the state when the related target is the dropzone itself", () => {
    onDragLeave(createEvent({ relatedTarget: el }));

    expect(el.isDragOver).toBe(true);
    expect(el.isDropping).toBe(true);
    expect(el.allowedDrop).toBe(true);
    expect(el.dropEffect).toBe("copy");
  });

  it("does nothing when dataTransfer is missing", () => {
    onDragLeave(createEvent({ dataTransfer: null }));

    expect(mocks.findDropZone).not.toHaveBeenCalled();
    expect(el.isDragOver).toBe(true);
    expect(el.isDropping).toBe(true);
    expect(el.allowedDrop).toBe(true);
    expect(el.dropEffect).toBe("copy");
  });

  it("does nothing when no dropzone is found", () => {
    mocks.findDropZone.mockReturnValue(null);

    onDragLeave(createEvent());

    expect(mocks.findDropZone).toHaveBeenCalledWith(target);
    expect(el.isDragOver).toBe(true);
    expect(el.isDropping).toBe(true);
    expect(el.allowedDrop).toBe(true);
    expect(el.dropEffect).toBe("copy");
  });

  it("does nothing when the dropzone is not being dragged over", () => {
    el.isDragOver = false;

    onDragLeave(createEvent());

    expect(mocks.findDropZone).toHaveBeenCalledWith(target);
    expect(el.isDragOver).toBe(false);
    expect(el.isDropping).toBe(true);
    expect(el.allowedDrop).toBe(true);
    expect(el.dropEffect).toBe("copy");
  });
});
