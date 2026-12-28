import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ findDropZone: vi.fn() }));

vi.mock("../util/findDropZone.mts", () => ({
  findDropZone: mocks.findDropZone,
}));

import { onDragOver } from "./onDragOver.mts";

describe("onDragOver", () => {
  let target: HTMLDivElement;
  let preventDefault: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    vi.clearAllMocks();

    target = document.createElement("div");
    preventDefault = vi.fn();
  });

  const createEvent = (dataTransfer: DataTransfer | null) =>
    ({ target, dataTransfer, preventDefault }) as unknown as DragEvent;

  it("does nothing when dataTransfer is missing", () => {
    onDragOver(createEvent(null));

    expect(mocks.findDropZone).not.toHaveBeenCalled();
    expect(preventDefault).not.toHaveBeenCalled();
  });

  it("does nothing when no dropzone is found", () => {
    mocks.findDropZone.mockReturnValue(null);

    onDragOver(createEvent({} as DataTransfer));

    expect(mocks.findDropZone).toHaveBeenCalledWith(target);
    expect(preventDefault).not.toHaveBeenCalled();
  });

  it("does nothing when the dropzone does not allow dropping", () => {
    mocks.findDropZone.mockReturnValue({ allowedDrop: false });

    onDragOver(createEvent({} as DataTransfer));

    expect(mocks.findDropZone).toHaveBeenCalledWith(target);
    expect(preventDefault).not.toHaveBeenCalled();
  });

  it("prevents the default behavior when the dropzone allows dropping", () => {
    mocks.findDropZone.mockReturnValue({ allowedDrop: true });

    onDragOver(createEvent({} as DataTransfer));

    expect(mocks.findDropZone).toHaveBeenCalledWith(target);
    expect(preventDefault).toHaveBeenCalledOnce();
  });

  it("sets dataTransfer.dropEffect from the dropzone", () => {
    const el = { allowedDrop: true, dropEffect: "move" };
    const dataTransfer = { dropEffect: "copy" } as DataTransfer;
    mocks.findDropZone.mockReturnValue(el);

    onDragOver({ ...createEvent(dataTransfer), dataTransfer });

    expect(dataTransfer.dropEffect).toBe("move");
  });

  it("preserves dataTransfer.dropEffect when the dropzone has no dropEffect", () => {
    const el = { allowedDrop: true };
    const dataTransfer = { dropEffect: "copy" } as DataTransfer;
    mocks.findDropZone.mockReturnValue(el);

    onDragOver({ ...createEvent(dataTransfer), dataTransfer });

    expect(dataTransfer.dropEffect).toBe("copy");
  });
});
