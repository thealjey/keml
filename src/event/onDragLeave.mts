import { markStateDirty } from "../data.mts";
import { attribute } from "../util/attribute.mts";
import { findDropZone } from "../util/findDropZone.mts";

/**
 * Handles a drag leaving a dropzone.
 *
 * Resets the dropzone's drag-over, dropping, and drop-compatibility states
 * when the pointer leaves the dropzone itself.
 *
 * If the dropzone has an `if:dropping` attribute, marks the state as dirty
 * so dependent attributes can be re-evaluated.
 */
export const onDragLeave = ({
  target,
  dataTransfer,
  relatedTarget,
}: DragEvent) => {
  if (dataTransfer) {
    const el = findDropZone(target);

    if (
      el &&
      el.isDragOver &&
      !(relatedTarget && el.contains(relatedTarget as Node))
    ) {
      el.isDragOver = el.isDropping = el.allowedDrop = false;
      el.dropEffect = undefined;
      attribute(el, "if:dropping") && markStateDirty();
    }
  }
};
