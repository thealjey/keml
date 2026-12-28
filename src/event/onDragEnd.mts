import { markStateDirty } from "../data.mts";
import { attribute } from "../util/attribute.mts";

/**
 * Handles the end of a drag operation.
 *
 * Clears the dragging state of the source element and marks the state
 * as dirty so dependent attributes can be re-evaluated.
 */
export const onDragEnd = ({ target, dataTransfer }: DragEvent) => {
  if (
    dataTransfer &&
    target instanceof Element &&
    attribute(target, "if:dragging")
  ) {
    target.isDragging = false;
    markStateDirty();
  }
};
