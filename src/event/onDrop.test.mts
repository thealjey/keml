import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  markStateDirty: vi.fn(),
  attribute: vi.fn(),
  findDropZone: vi.fn(),
}));

vi.mock("../data.mts", () => ({
  dropCompleteEvent: new Event("dropcomplete"),
  markStateDirty: mocks.markStateDirty,
}));

vi.mock("../util/attribute.mts", () => ({ attribute: mocks.attribute }));

vi.mock("../util/findDropZone.mts", () => ({
  findDropZone: mocks.findDropZone,
}));

import { onDrop } from "./onDrop.mts";

describe("onDrop", () => {
  let el: HTMLDivElement;
  let dataTransfer: DataTransfer;
  let preventDefault: ReturnType<typeof vi.fn>;
  let setData: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    vi.clearAllMocks();

    el = document.createElement("div");
    el.allowedDrop = true;

    preventDefault = vi.fn();
    setData = vi.fn().mockResolvedValue(undefined);

    el.formTransferItems = { setData } as any;

    dataTransfer = {
      items: [] as unknown as DataTransferItemList,
    } as DataTransfer;

    mocks.findDropZone.mockReturnValue(el);
    mocks.attribute.mockReturnValue(null);
  });

  const createEvent = (
    target: EventTarget | null = el,
    transfer: DataTransfer | null = dataTransfer,
  ) => ({ target, dataTransfer: transfer, preventDefault }) as any;

  it("does nothing when dataTransfer is missing", async () => {
    await onDrop(createEvent(el, null));

    expect(mocks.findDropZone).not.toHaveBeenCalled();
    expect(preventDefault).not.toHaveBeenCalled();
    expect(setData).not.toHaveBeenCalled();
    expect(mocks.markStateDirty).not.toHaveBeenCalled();
  });

  it("does nothing when no dropzone is found", async () => {
    mocks.findDropZone.mockReturnValue(null);

    await onDrop(createEvent());

    expect(mocks.findDropZone).toHaveBeenCalledWith(el);
    expect(preventDefault).not.toHaveBeenCalled();
    expect(setData).not.toHaveBeenCalled();
    expect(mocks.markStateDirty).not.toHaveBeenCalled();
  });

  it("does nothing when the dropzone does not allow dropping", async () => {
    el.allowedDrop = false;

    await onDrop(createEvent());

    expect(mocks.findDropZone).toHaveBeenCalledWith(el);
    expect(preventDefault).not.toHaveBeenCalled();
    expect(setData).not.toHaveBeenCalled();
    expect(mocks.attribute).not.toHaveBeenCalled();
    expect(mocks.markStateDirty).not.toHaveBeenCalled();
  });

  it("prevents default, resets drag state, applies transferred items, and dispatches dropcomplete", async () => {
    const onDropComplete = vi.fn();
    el.addEventListener("dropcomplete", onDropComplete);

    await onDrop(createEvent());

    expect(preventDefault).toHaveBeenCalledOnce();
    expect(el.isDragOver).toBe(false);
    expect(el.isDropping).toBe(false);
    expect(mocks.attribute).toHaveBeenCalledWith(el, "if:dropping");
    expect(mocks.markStateDirty).not.toHaveBeenCalled();

    expect(setData).toHaveBeenCalledOnce();
    expect(setData).toHaveBeenCalledWith(dataTransfer.items);
    expect(onDropComplete).toHaveBeenCalledOnce();
  });

  it("marks state dirty when the dropzone has if:dropping", async () => {
    mocks.attribute.mockReturnValue({});

    await onDrop(createEvent());

    expect(el.isDragOver).toBe(false);
    expect(el.isDropping).toBe(false);
    expect(mocks.markStateDirty).toHaveBeenCalledOnce();
    expect(setData).toHaveBeenCalledWith(dataTransfer.items);
  });

  it("dispatches dropcomplete only after transferred items have been applied", async () => {
    let resolveSetData!: () => void;

    setData.mockReturnValue(
      new Promise<void>(resolve => {
        resolveSetData = resolve;
      }),
    );

    const onDropComplete = vi.fn();
    el.addEventListener("dropcomplete", onDropComplete);

    const result = onDrop(createEvent());

    expect(setData).toHaveBeenCalledWith(dataTransfer.items);
    expect(onDropComplete).not.toHaveBeenCalled();

    resolveSetData();
    await result;

    expect(onDropComplete).toHaveBeenCalledOnce();
  });

  it("does not dispatch dropcomplete when applying transferred items rejects", async () => {
    const error = new Error("setData failed");
    setData.mockRejectedValue(error);

    const onDropComplete = vi.fn();
    el.addEventListener("dropcomplete", onDropComplete);

    await expect(onDrop(createEvent())).rejects.toBe(error);

    expect(setData).toHaveBeenCalledWith(dataTransfer.items);
    expect(onDropComplete).not.toHaveBeenCalled();
  });
});
