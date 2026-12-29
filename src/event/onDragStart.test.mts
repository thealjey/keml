import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  mutationType: Symbol("FORM_TRANSFER_ITEMS"),
  FormTransferItemList: vi.fn(),
  traverseAttributes: vi.fn(),
  attribute: vi.fn(),
}));

vi.mock("../data.mts", () => ({
  MutationType: { FORM_TRANSFER_ITEMS: mocks.mutationType },
}));

vi.mock("../runtime/FormTransferItemList.mts", () => ({
  FormTransferItemList: mocks.FormTransferItemList,
}));

vi.mock("../runtime/traverseAttributes.mts", () => ({
  traverseAttributes: mocks.traverseAttributes,
}));

vi.mock("../util/attribute.mts", () => ({ attribute: mocks.attribute }));

import { onDragStart } from "./onDragStart.mts";

interface TransferItems {
  add: ReturnType<typeof vi.fn>;
}

type DragSource = Element & { isDragging?: boolean };

describe("onDragStart", () => {
  let target: DragSource;
  let formTransferItems: TransferItems;
  let dataTransfer: DataTransfer;
  let attributes: Map<string, { value: string }>;

  const createEvent = ({
    target: eventTarget = target,
    dataTransfer: transfer = dataTransfer,
  }: {
    target?: EventTarget | null;
    dataTransfer?: DataTransfer | null;
  } = {}) => ({ target: eventTarget, dataTransfer: transfer }) as DragEvent;

  beforeEach(() => {
    mocks.FormTransferItemList.mockReset();
    mocks.traverseAttributes.mockReset();
    mocks.attribute.mockReset();

    target = document.createElement("div");

    formTransferItems = { add: vi.fn() };

    mocks.FormTransferItemList.mockImplementation(function () {
      return formTransferItems;
    });

    attributes = new Map();

    mocks.attribute.mockImplementation((_element: Element, name: string) =>
      attributes.get(name),
    );

    dataTransfer = {
      items: [] as unknown as DataTransferItemList,
      effectAllowed: "uninitialized",
      setDragImage: vi.fn(),
    } as unknown as DataTransfer;
  });

  it("does nothing when dataTransfer is missing", () => {
    onDragStart(createEvent({ dataTransfer: null }));

    expect(target.isDragging).toBeUndefined();
    expect(mocks.FormTransferItemList).not.toHaveBeenCalled();
    expect(mocks.traverseAttributes).not.toHaveBeenCalled();
    expect(mocks.attribute).not.toHaveBeenCalled();
  });

  it("does nothing when the target is not an Element", () => {
    const eventTarget = document.createTextNode("text");

    onDragStart(createEvent({ target: eventTarget }));

    expect(mocks.FormTransferItemList).not.toHaveBeenCalled();
    expect(mocks.traverseAttributes).not.toHaveBeenCalled();
    expect(mocks.attribute).not.toHaveBeenCalled();
  });

  it("sets the dragging state and collects transferable items", () => {
    onDragStart(createEvent());

    expect(target.isDragging).toBe(true);
    expect(mocks.FormTransferItemList).toHaveBeenCalledOnce();
    expect(mocks.traverseAttributes).toHaveBeenCalledWith(
      mocks.mutationType,
      [target],
      { formTransferItems },
    );
    expect(formTransferItems.add).toHaveBeenCalledWith(dataTransfer.items);
  });

  it("sets the configured effectAllowed", () => {
    attributes.set("effect-allowed", { value: "copyMove" });

    onDragStart(createEvent());

    expect(dataTransfer.effectAllowed).toBe("copyMove");
    expect(mocks.attribute).toHaveBeenCalledWith(target, "effect-allowed");
  });

  it("preserves effectAllowed when no value is configured", () => {
    dataTransfer.effectAllowed = "copy";

    onDragStart(createEvent());

    expect(dataTransfer.effectAllowed).toBe("copy");
  });

  it("sets a custom drag image with the configured position", () => {
    const image = document.createElement("img");
    image.id = "drag-preview";
    document.body.append(image);

    attributes.set("drag-image", { value: "drag-preview" });
    attributes.set("drag-image-x", { value: "12" });
    attributes.set("drag-image-y", { value: "24" });

    try {
      onDragStart(createEvent());

      expect(dataTransfer.setDragImage).toHaveBeenCalledWith(image, 12, 24);
    } finally {
      image.remove();
    }
  });

  it("uses zero offsets when drag image coordinates are missing", () => {
    const image = document.createElement("img");
    image.id = "drag-preview";
    document.body.append(image);

    attributes.set("drag-image", { value: "drag-preview" });

    try {
      onDragStart(createEvent());

      expect(dataTransfer.setDragImage).toHaveBeenCalledWith(image, 0, 0);
    } finally {
      image.remove();
    }
  });

  it("does not set a drag image when the referenced element does not exist", () => {
    attributes.set("drag-image", { value: "missing-image" });

    onDragStart(createEvent());

    expect(dataTransfer.setDragImage).not.toHaveBeenCalled();
    expect(mocks.attribute).toHaveBeenCalledWith(target, "drag-image");
  });

  it("does not set a drag image when no drag-image value is configured", () => {
    onDragStart(createEvent());

    expect(dataTransfer.setDragImage).not.toHaveBeenCalled();
  });
});
