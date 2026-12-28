import { markStateDirty, MutationType } from "../data.mts";
import { FormTransferItemList } from "../runtime/FormTransferItemList.mts";
import { traverseAttributes } from "../runtime/traverseAttributes.mts";
import { attribute } from "../util/attribute.mts";

/**
 * Handles the start of a drag operation.
 *
 * Updates the source element's dragging state when it has an `if:dragging`
 * attribute, collects its transferable form items, and adds them to the
 * `DataTransfer` object.
 *
 * Configures the allowed drag effects and, when a `drag-image` attribute
 * is present, sets the custom drag image and its position.
 */
export const onDragStart = ({ target, dataTransfer }: DragEvent) => {
  if (dataTransfer && target instanceof Element) {
    if (attribute(target, "if:dragging")) {
      target.isDragging = true;
      markStateDirty();
    }

    const formTransferItems = new FormTransferItemList();
    traverseAttributes(MutationType.FORM_TRANSFER_ITEMS, [target], {
      formTransferItems,
    });
    formTransferItems.add(dataTransfer.items);

    let value = attribute(target, "effect-allowed")?.value;
    value &&
      (dataTransfer.effectAllowed = value as DataTransfer["effectAllowed"]);

    value = attribute(target, "drag-image")?.value;
    const image = value && document.getElementById(value);
    image &&
      dataTransfer.setDragImage(
        image,
        +(attribute(target, "drag-image-x")?.value ?? ""),
        +(attribute(target, "drag-image-y")?.value ?? ""),
      );
  }
};
