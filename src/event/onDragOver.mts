import { findDropZone } from "../util/findDropZone.mts";

/**
 * Handles a drag operation over a dropzone.
 *
 * Prevents the browser's default handling when the dropzone accepts
 * the transferred data, allowing the drop to proceed.
 */
export const onDragOver = (e: DragEvent) => {
  const { target, dataTransfer } = e;
  dataTransfer && findDropZone(target)?.allowedDrop && e.preventDefault();
};
