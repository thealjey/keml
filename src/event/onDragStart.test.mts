import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  markStateDirty: vi.fn(),
  MutationType: { FORM_TRANSFER_ITEMS: 1 },
  FormTransferItemList: vi.fn(),
  formTransferItems: { add: vi.fn() },
  traverseAttributes: vi.fn(),
  attribute: vi.fn(),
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

import { onDragStart } from "./onDragStart.mts";

describe("onDragStart", () => {
  let target: HTMLDivElement;
  let dataTransfer: DataTransfer;
  let setDragImage: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    vi.clearAllMocks();

    target = document.createElement("div");
    setDragImage = vi.fn();

    dataTransfer = {
      items: [] as unknown as DataTransferItemList,
      effectAllowed: "uninitialized",
      setDragImage,
    } as unknown as DataTransfer;

    mocks.attribute.mockReturnValue(null);
  });

  const createEvent = (
    eventTarget: EventTarget | null = target,
    transfer: DataTransfer | null = dataTransfer,
  ) => ({ target: eventTarget, dataTransfer: transfer }) as DragEvent;

  it("does nothing when dataTransfer is missing", () => {
    onDragStart(createEvent(target, null));

    expect(mocks.attribute).not.toHaveBeenCalled();
    expect(mocks.FormTransferItemList).not.toHaveBeenCalled();
    expect(mocks.traverseAttributes).not.toHaveBeenCalled();
    expect(mocks.markStateDirty).not.toHaveBeenCalled();
  });

  it("does nothing when the event target is not an Element", () => {
    onDragStart(createEvent(document.createTextNode("text")));

    expect(mocks.attribute).not.toHaveBeenCalled();
    expect(mocks.FormTransferItemList).not.toHaveBeenCalled();
    expect(mocks.traverseAttributes).not.toHaveBeenCalled();
    expect(mocks.markStateDirty).not.toHaveBeenCalled();
  });

  it("sets dragging state and marks state dirty when if:dragging exists", () => {
    mocks.attribute.mockImplementation((_el, name) =>
      name === "if:dragging" ? {} : null,
    );

    onDragStart(createEvent());

    expect(target.isDragging).toBe(true);
    expect(mocks.attribute).toHaveBeenCalledWith(target, "if:dragging");
    expect(mocks.markStateDirty).toHaveBeenCalledOnce();
  });

  it("does not mark state dirty when if:dragging is absent", () => {
    onDragStart(createEvent());

    expect(target.isDragging).toBeUndefined();
    expect(mocks.attribute).toHaveBeenCalledWith(target, "if:dragging");
    expect(mocks.markStateDirty).not.toHaveBeenCalled();
  });

  it("collects transferable items and adds them to dataTransfer", () => {
    onDragStart(createEvent());

    expect(mocks.FormTransferItemList).toHaveBeenCalledOnce();
    expect(mocks.traverseAttributes).toHaveBeenCalledWith(
      mocks.MutationType.FORM_TRANSFER_ITEMS,
      [target],
      { formTransferItems: mocks.formTransferItems },
    );
    expect(mocks.formTransferItems.add).toHaveBeenCalledWith(
      dataTransfer.items,
    );
  });

  it("sets effectAllowed when the effect-allowed attribute exists", () => {
    mocks.attribute.mockImplementation((_el, name) =>
      name === "effect-allowed" ? { value: "copyMove" } : null,
    );

    onDragStart(createEvent());

    expect(dataTransfer.effectAllowed).toBe("copyMove");
    expect(mocks.attribute).toHaveBeenCalledWith(target, "effect-allowed");
  });

  it("does not change effectAllowed when the effect-allowed attribute is absent", () => {
    onDragStart(createEvent());

    expect(dataTransfer.effectAllowed).toBe("uninitialized");
  });

  it("sets the custom drag image and its position when drag-image exists", () => {
    const image = document.createElement("img");
    image.id = "preview";
    document.body.append(image);

    mocks.attribute.mockImplementation((_el, name) => {
      switch (name) {
        case "drag-image":
          return { value: "preview" };
        case "drag-image-x":
          return { value: "12" };
        case "drag-image-y":
          return { value: "34" };
        default:
          return null;
      }
    });

    onDragStart(createEvent());

    expect(setDragImage).toHaveBeenCalledOnce();
    expect(setDragImage).toHaveBeenCalledWith(image, 12, 34);

    image.remove();
  });

  it("uses zero offsets when drag-image position attributes are absent", () => {
    const image = document.createElement("img");
    image.id = "preview";
    document.body.append(image);

    mocks.attribute.mockImplementation((_el, name) =>
      name === "drag-image" ? { value: "preview" } : null,
    );

    onDragStart(createEvent());

    expect(setDragImage).toHaveBeenCalledOnce();
    expect(setDragImage).toHaveBeenCalledWith(image, 0, 0);

    image.remove();
  });

  it("does not set a drag image when the referenced element does not exist", () => {
    mocks.attribute.mockImplementation((_el, name) =>
      name === "drag-image" ? { value: "missing" } : null,
    );

    onDragStart(createEvent());

    expect(setDragImage).not.toHaveBeenCalled();
  });

  it("does not look up a drag image when drag-image is absent", () => {
    const getElementById = vi.spyOn(document, "getElementById");

    onDragStart(createEvent());

    expect(getElementById).not.toHaveBeenCalled();
    expect(setDragImage).not.toHaveBeenCalled();

    getElementById.mockRestore();
  });
});
