import { MutationType } from "../data.mts";
import { FormTransferItemList } from "../runtime/FormTransferItemList.mts";
import { traverseAttributes } from "../runtime/traverseAttributes.mts";
import { attribute } from "../util/attribute.mts";
import { findDropZone } from "../util/findDropZone.mts";
import { log } from "../util/log.mts";

/**
 * Handles a drag entering a dropzone.
 *
 * Collects the transferable items declared by the dropzone's attributes,
 * checks whether the incoming data is compatible, and updates the dropzone's
 * drag state.
 *
 * If the dropzone accepts the incoming data and has an `if:dropping`
 * attribute, marks its dropping state as dirty so dependent attributes
 * can be re-evaluated.
 */
export const onDragEnter = ({ target, dataTransfer }: DragEvent) => {
  if (dataTransfer) {
    const el = findDropZone(target);

    if (el && !el.isDragOver) {
      el.isDragOver = true;

      const value = attribute(el, "dropzone")!.value;
      value && (el.dropEffect = value as DataTransfer["dropEffect"]);

      const formTransferItems = (el.formTransferItems =
        new FormTransferItemList());
      traverseAttributes(MutationType.FORM_TRANSFER_ITEMS, [el], {
        formTransferItems,
      });

      if (value === "none") {
        el.isDropping = false;
      } else {
        el.isDropping = formTransferItems.accept(dataTransfer.items);
        el.isDropping || (el.dropEffect = "none");
      }

      log(
        el,
        "allowed drop",
        el.isDropping,
        dataTransfer.items,
        formTransferItems.items,
      );
    }
  }
};
