import { dropCompleteEvent, markStateDirty } from "../data.mts";
import { attribute } from "../util/attribute.mts";
import { findDropZone } from "../util/findDropZone.mts";

/**
 * Handles a drop on an accepting dropzone.
 *
 * Prevents the browser's default drop handling, resets the dropzone's
 * drag state, and applies the transferred items to its form controls.
 *
 * Dispatches the `dropcomplete` event after the transferred data has
 * been applied.
 */
export const onDrop = async (e: DragEvent) => {
  const { target, dataTransfer } = e;

  if (dataTransfer) {
    const el = findDropZone(target);

    if (el?.allowedDrop) {
      e.preventDefault();
      el.isDragOver = el.isDropping = el.allowedDrop = false;
      el.dropEffect = undefined;
      attribute(el, "if:dropping") && markStateDirty();

      await el.formTransferItems.setData(dataTransfer.items);
      el.dispatchEvent(dropCompleteEvent);
    }
  }
};
