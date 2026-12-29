/**
 * Handles the end of a drag operation.
 *
 * Clears the dragging state of the source element and marks the state
 * as dirty so dependent attributes can be re-evaluated.
 */
export const onDragEnd = ({ target, dataTransfer }: DragEvent) => {
  dataTransfer && target instanceof Element && (target.isDragging = false);
};
