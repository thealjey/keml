import { beforeEach, describe, expect, it, vi } from "vitest";

type DropZone = HTMLElement & {
  isDragOver: boolean;
  isDropping: boolean;
  allowedDrop: boolean;
  dropEffect: DataTransfer["dropEffect"];
  formTransferItems: { items: unknown[]; accept: ReturnType<typeof vi.fn> };
};

const mocks = vi.hoisted(() => ({
  MutationType: { FORM_TRANSFER_ITEMS: Symbol("FORM_TRANSFER_ITEMS") },
  findDropZone: vi.fn(),
  FormTransferItemList: vi.fn(),
  traverseAttributes: vi.fn(),
  attribute: vi.fn(),
  log: vi.fn(),
  formTransferItems: undefined as unknown,
}));

vi.mock("../data.mts", () => ({ MutationType: mocks.MutationType }));

vi.mock("../runtime/FormTransferItemList.mts", () => ({
  FormTransferItemList: mocks.FormTransferItemList,
}));

vi.mock("../runtime/traverseAttributes.mts", () => ({
  traverseAttributes: mocks.traverseAttributes,
}));

vi.mock("../util/attribute.mts", () => ({ attribute: mocks.attribute }));

vi.mock("../util/findDropZone.mts", () => ({
  findDropZone: mocks.findDropZone,
}));

vi.mock("../util/log.mts", () => ({ log: mocks.log }));

import { onDragEnter } from "./onDragEnter.mts";

describe("onDragEnter", () => {
  let el: DropZone;
  let target: EventTarget;
  let dataTransfer: DataTransfer;
  let formTransferItems: { items: unknown[]; accept: ReturnType<typeof vi.fn> };

  beforeEach(() => {
    vi.clearAllMocks();

    formTransferItems = { items: [], accept: vi.fn().mockReturnValue(true) };

    mocks.formTransferItems = formTransferItems;

    mocks.FormTransferItemList.mockImplementation(function () {
      return formTransferItems;
    });
    el = {
      isDragOver: false,
      isDropping: false,
      allowedDrop: false,
      dropEffect: "move",
    } as DropZone;

    target = document.createElement("div");

    dataTransfer = {
      items: [] as unknown as DataTransferItemList,
    } as DataTransfer;

    mocks.findDropZone.mockReturnValue(el);
    mocks.attribute.mockReturnValue({ value: "" });
  });

  it("does nothing without dataTransfer", () => {
    onDragEnter({ target, dataTransfer: null } as DragEvent);

    expect(mocks.findDropZone).not.toHaveBeenCalled();
  });

  it("does nothing when no dropzone is found", () => {
    mocks.findDropZone.mockReturnValue(null);

    onDragEnter({ target, dataTransfer } as DragEvent);

    expect(mocks.findDropZone).toHaveBeenCalledWith(target);
    expect(mocks.attribute).not.toHaveBeenCalled();
    expect(mocks.FormTransferItemList).not.toHaveBeenCalled();
    expect(mocks.traverseAttributes).not.toHaveBeenCalled();
  });

  it("does nothing when the dropzone is already being dragged over", () => {
    el.isDragOver = true;

    onDragEnter({ target, dataTransfer } as DragEvent);

    expect(mocks.attribute).not.toHaveBeenCalled();
    expect(mocks.FormTransferItemList).not.toHaveBeenCalled();
    expect(mocks.traverseAttributes).not.toHaveBeenCalled();
    expect(mocks.log).not.toHaveBeenCalled();
  });

  it("collects transferable items and accepts compatible data", () => {
    onDragEnter({ target, dataTransfer } as DragEvent);

    expect(el.isDragOver).toBe(true);
    expect(el.formTransferItems).toBe(formTransferItems);
    expect(el.allowedDrop).toBe(true);
    expect(el.isDropping).toBe(true);
    expect(el.dropEffect).toBe("move");

    expect(mocks.findDropZone).toHaveBeenCalledWith(target);
    expect(mocks.attribute).toHaveBeenCalledWith(el, "dropzone");
    expect(mocks.FormTransferItemList).toHaveBeenCalledOnce();

    expect(mocks.traverseAttributes).toHaveBeenCalledWith(
      mocks.MutationType.FORM_TRANSFER_ITEMS,
      [el],
      { formTransferItems },
    );

    expect(formTransferItems.accept).toHaveBeenCalledWith(dataTransfer.items);

    expect(mocks.log).toHaveBeenCalledWith(
      el,
      "allowed drop",
      true,
      dataTransfer.items,
      formTransferItems.items,
    );
  });

  it("sets the configured dropEffect", () => {
    mocks.attribute.mockReturnValue({ value: "copy" });

    onDragEnter({ target, dataTransfer } as DragEvent);

    expect(el.dropEffect).toBe("copy");
    expect(el.allowedDrop).toBe(true);
    expect(el.isDropping).toBe(true);
  });

  it("rejects incompatible incoming data", () => {
    formTransferItems.accept.mockReturnValue(false);
    mocks.attribute.mockReturnValue({ value: "copy" });

    onDragEnter({ target, dataTransfer } as DragEvent);

    expect(el.isDragOver).toBe(true);
    expect(el.allowedDrop).toBe(false);
    expect(el.isDropping).toBe(false);
    expect(el.dropEffect).toBe("none");

    expect(formTransferItems.accept).toHaveBeenCalledWith(dataTransfer.items);
  });

  it("rejects all incoming data when dropEffect is none", () => {
    mocks.attribute.mockReturnValue({ value: "none" });

    onDragEnter({ target, dataTransfer } as DragEvent);

    expect(el.isDragOver).toBe(true);
    expect(el.dropEffect).toBe("none");
    expect(el.allowedDrop).toBe(false);
    expect(el.isDropping).toBe(false);

    expect(formTransferItems.accept).not.toHaveBeenCalled();
    expect(mocks.traverseAttributes).toHaveBeenCalledOnce();
    expect(mocks.log).toHaveBeenCalledOnce();
  });

  it("preserves the existing dropEffect when no value is configured", () => {
    el.dropEffect = "link";

    onDragEnter({ target, dataTransfer } as DragEvent);

    expect(el.dropEffect).toBe("link");
    expect(el.allowedDrop).toBe(true);
    expect(el.isDropping).toBe(true);
  });

  it("sets dropEffect to none when data is rejected without a configured effect", () => {
    formTransferItems.accept.mockReturnValue(false);

    onDragEnter({ target, dataTransfer } as DragEvent);

    expect(el.dropEffect).toBe("none");
    expect(el.allowedDrop).toBe(false);
    expect(el.isDropping).toBe(false);
  });
});
