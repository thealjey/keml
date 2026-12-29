import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  dropCompleteEvent: new Event("dropcomplete"),
  findDropZone: vi.fn(),
}));

vi.mock("../data.mts", () => ({ dropCompleteEvent: mocks.dropCompleteEvent }));

vi.mock("../util/findDropZone.mts", () => ({
  findDropZone: mocks.findDropZone,
}));

import { onDrop } from "./onDrop.mts";

interface FormTransferItems {
  setData: ReturnType<typeof vi.fn>;
}

type DropZone = HTMLElement & {
  allowedDrop: boolean;
  isDragOver: boolean;
  isDropping: boolean;
  dropEffect: DataTransfer["dropEffect"] | undefined;
  formTransferItems: FormTransferItems;
};

describe("onDrop", () => {
  let el: DropZone;
  let target: HTMLElement;
  let dataTransfer: DataTransfer;
  let preventDefault: ReturnType<typeof vi.fn>;

  const createEvent = ({
    dataTransfer: transfer = dataTransfer,
    target: eventTarget = target,
  }: {
    dataTransfer?: DataTransfer | null;
    target?: EventTarget | null;
  } = {}) =>
    ({
      target: eventTarget,
      dataTransfer: transfer,
      preventDefault,
    }) as unknown as DragEvent;

  beforeEach(() => {
    mocks.findDropZone.mockReset();

    target = document.createElement("div");

    el = document.createElement("div") as any as DropZone;
    el.allowedDrop = true;
    el.isDragOver = true;
    el.isDropping = true;
    el.dropEffect = "move";
    el.dispatchEvent = vi.fn(() => true);

    el.formTransferItems = { setData: vi.fn().mockResolvedValue(undefined) };

    dataTransfer = {
      items: [] as unknown as DataTransferItemList,
    } as DataTransfer;

    preventDefault = vi.fn();

    mocks.findDropZone.mockReturnValue(el);
  });

  it("prevents the default action when dropping on an accepting dropzone", async () => {
    await onDrop(createEvent());

    expect(preventDefault).toHaveBeenCalledOnce();
  });

  it("resets the dropzone drag state", async () => {
    await onDrop(createEvent());

    expect(el.isDragOver).toBe(false);
    expect(el.isDropping).toBe(false);
    expect(el.allowedDrop).toBe(false);
    expect(el.dropEffect).toBeUndefined();
  });

  it("applies transferred items to the dropzone form controls", async () => {
    await onDrop(createEvent());

    expect(el.formTransferItems.setData).toHaveBeenCalledOnce();
    expect(el.formTransferItems.setData).toHaveBeenCalledWith(
      dataTransfer.items,
    );
  });

  it("dispatches dropcomplete after transferred data has been applied", async () => {
    let resolveSetData: (() => void) | undefined;

    el.formTransferItems.setData.mockImplementation(
      () =>
        new Promise<void>(resolve => {
          resolveSetData = resolve;
        }),
    );

    const result = onDrop(createEvent());

    expect(el.dispatchEvent).not.toHaveBeenCalled();

    resolveSetData!();
    await result;

    expect(el.dispatchEvent).toHaveBeenCalledOnce();
    expect(el.dispatchEvent).toHaveBeenCalledWith(mocks.dropCompleteEvent);
  });

  it("does nothing when dataTransfer is missing", async () => {
    await onDrop(createEvent({ dataTransfer: null }));

    expect(mocks.findDropZone).not.toHaveBeenCalled();
    expect(preventDefault).not.toHaveBeenCalled();
    expect(el.formTransferItems.setData).not.toHaveBeenCalled();
    expect(el.dispatchEvent).not.toHaveBeenCalled();
    expect(el.isDragOver).toBe(true);
    expect(el.isDropping).toBe(true);
    expect(el.allowedDrop).toBe(true);
    expect(el.dropEffect).toBe("move");
  });

  it("does nothing when no dropzone is found", async () => {
    mocks.findDropZone.mockReturnValue(null);

    await onDrop(createEvent());

    expect(mocks.findDropZone).toHaveBeenCalledWith(target);
    expect(preventDefault).not.toHaveBeenCalled();
    expect(el.formTransferItems.setData).not.toHaveBeenCalled();
    expect(el.dispatchEvent).not.toHaveBeenCalled();
    expect(el.isDragOver).toBe(true);
    expect(el.isDropping).toBe(true);
    expect(el.allowedDrop).toBe(true);
    expect(el.dropEffect).toBe("move");
  });

  it("does nothing when the dropzone does not accept the drop", async () => {
    el.allowedDrop = false;

    await onDrop(createEvent());

    expect(mocks.findDropZone).toHaveBeenCalledWith(target);
    expect(preventDefault).not.toHaveBeenCalled();
    expect(el.formTransferItems.setData).not.toHaveBeenCalled();
    expect(el.dispatchEvent).not.toHaveBeenCalled();
    expect(el.isDragOver).toBe(true);
    expect(el.isDropping).toBe(true);
    expect(el.allowedDrop).toBe(false);
    expect(el.dropEffect).toBe("move");
  });

  it("does not dispatch dropcomplete when applying transferred data rejects", async () => {
    const error = new Error("Failed to apply transferred data");
    el.formTransferItems.setData.mockRejectedValue(error);

    await expect(onDrop(createEvent())).rejects.toBe(error);

    expect(el.isDragOver).toBe(false);
    expect(el.isDropping).toBe(false);
    expect(el.allowedDrop).toBe(false);
    expect(el.dropEffect).toBeUndefined();
    expect(el.dispatchEvent).not.toHaveBeenCalled();
  });
});
