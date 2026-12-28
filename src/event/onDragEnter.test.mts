import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  markStateDirty: vi.fn(),
  MutationType: { FORM_TRANSFER_ITEMS: 1 },
  FormTransferItemList: vi.fn(),
  formTransferItems: { items: [], accept: vi.fn() },
  traverseAttributes: vi.fn(),
  attribute: vi.fn(),
  findDropZone: vi.fn(),
  log: vi.fn(),
}));

vi.mock("../data.mts", () => ({
  markStateDirty: mocks.markStateDirty,
  MutationType: mocks.MutationType,
}));

vi.mock("../runtime/FormTransferItemList.mts", () => ({
  FormTransferItemList: class {
    constructor() {
      mocks.FormTransferItemList();
      return mocks.formTransferItems;
    }
  },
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
  let el: HTMLDivElement;
  let dataTransfer: DataTransfer;

  beforeEach(() => {
    vi.clearAllMocks();

    el = document.createElement("div");
    el.isDragOver = false;

    dataTransfer = {
      items: [] as unknown as DataTransferItemList,
      dropEffect: "copy",
    } as DataTransfer;

    mocks.findDropZone.mockReturnValue(el);
    mocks.formTransferItems.accept.mockReturnValue(true);

    mocks.attribute.mockImplementation((_el, name) => {
      if (name === "dropzone") {
        return { value: "move" };
      }

      return null;
    });
  });

  it("does nothing when dataTransfer is missing", () => {
    onDragEnter({ target: el, dataTransfer: null } as any);

    expect(mocks.findDropZone).not.toHaveBeenCalled();
    expect(mocks.FormTransferItemList).not.toHaveBeenCalled();
    expect(mocks.traverseAttributes).not.toHaveBeenCalled();
    expect(mocks.markStateDirty).not.toHaveBeenCalled();
  });

  it("does nothing when no dropzone is found", () => {
    mocks.findDropZone.mockReturnValue(null);

    onDragEnter({ target: el, dataTransfer } as any);

    expect(mocks.findDropZone).toHaveBeenCalledWith(el);
    expect(mocks.FormTransferItemList).not.toHaveBeenCalled();
    expect(mocks.traverseAttributes).not.toHaveBeenCalled();
    expect(mocks.markStateDirty).not.toHaveBeenCalled();
  });

  it("does nothing when the dropzone is already being dragged over", () => {
    el.isDragOver = true;

    onDragEnter({ target: el, dataTransfer } as any);

    expect(mocks.findDropZone).toHaveBeenCalledWith(el);
    expect(mocks.attribute).not.toHaveBeenCalled();
    expect(mocks.FormTransferItemList).not.toHaveBeenCalled();
    expect(mocks.traverseAttributes).not.toHaveBeenCalled();
    expect(mocks.markStateDirty).not.toHaveBeenCalled();
  });

  it("collects transferable items and activates dropping when accepted", () => {
    mocks.attribute.mockImplementation((_el, name) => {
      if (name === "dropzone") return { value: "move" };
      if (name === "if:dropping") return {};
      return null;
    });

    onDragEnter({ target: el, dataTransfer } as any);

    expect(el.isDragOver).toBe(true);
    expect(el.allowedDrop).toBe(true);
    expect(el.isDropping).toBe(true);
    expect(el.dropEffect).toBe("move");
    expect(dataTransfer.dropEffect).toBe("copy");

    expect(mocks.FormTransferItemList).toHaveBeenCalledOnce();
    expect(el.formTransferItems).toBe(mocks.formTransferItems);

    expect(mocks.traverseAttributes).toHaveBeenCalledWith(
      mocks.MutationType.FORM_TRANSFER_ITEMS,
      [el],
      { formTransferItems: mocks.formTransferItems },
    );

    expect(mocks.formTransferItems.accept).toHaveBeenCalledWith(
      dataTransfer.items,
    );
    expect(mocks.markStateDirty).toHaveBeenCalledOnce();
    expect(mocks.log).toHaveBeenCalledWith(
      el,
      "allowed drop",
      true,
      dataTransfer.items,
      mocks.formTransferItems.items,
    );
  });

  it("does not mark state dirty when the dropping attribute is absent", () => {
    onDragEnter({ target: el, dataTransfer } as any);

    expect(el.isDragOver).toBe(true);
    expect(el.allowedDrop).toBe(true);
    expect(el.isDropping).toBeUndefined();
    expect(el.dropEffect).toBe("move");
    expect(mocks.markStateDirty).not.toHaveBeenCalled();
  });

  it("rejects incompatible data and sets dropEffect to none", () => {
    mocks.formTransferItems.accept.mockReturnValue(false);

    onDragEnter({ target: el, dataTransfer } as any);

    expect(el.isDragOver).toBe(true);
    expect(el.allowedDrop).toBe(false);
    expect(el.dropEffect).toBe("none");
    expect(dataTransfer.dropEffect).toBe("copy");
    expect(mocks.markStateDirty).not.toHaveBeenCalled();
    expect(mocks.log).toHaveBeenCalledWith(
      el,
      "allowed drop",
      false,
      dataTransfer.items,
      mocks.formTransferItems.items,
    );
  });

  it("rejects all data when the dropzone value is none", () => {
    mocks.attribute.mockReturnValue({ value: "none" });

    onDragEnter({ target: el, dataTransfer } as any);

    expect(el.isDragOver).toBe(true);
    expect(el.allowedDrop).toBe(false);
    expect(el.dropEffect).toBe("none");
    expect(dataTransfer.dropEffect).toBe("copy");
    expect(mocks.formTransferItems.accept).not.toHaveBeenCalled();
    expect(mocks.markStateDirty).not.toHaveBeenCalled();
  });

  it("does not set a dropEffect when the dropzone value is empty", () => {
    mocks.attribute.mockReturnValue({ value: "" });

    onDragEnter({ target: el, dataTransfer } as any);

    expect(el.isDragOver).toBe(true);
    expect(el.allowedDrop).toBe(true);
    expect(el.dropEffect).toBeUndefined();
    expect(dataTransfer.dropEffect).toBe("copy");
    expect(mocks.formTransferItems.accept).toHaveBeenCalledWith(
      dataTransfer.items,
    );
  });
});
