import { isElement } from "../util/isElement.mts";
import {
  ADDED,
  ADDED_ATTR,
  CHANGED,
  CREATED,
  DESTROYED,
  executeRules,
  REMOVED,
  REMOVED_ATTR,
} from "./executeRules.mts";
import { traverseAttributes } from "./traverseAttributes.mts";

/**
 * Handles DOM mutation records and dispatches corresponding lifecycle updates.
 *
 * Processes added and removed nodes by traversing their attribute trees and
 * applying the appropriate lifecycle dispatchers. Also handles attribute
 * changes on mutated elements by selecting the correct lifecycle action
 * based on previous and current attribute state.
 *
 * @param records - Array of MutationObserver records describing DOM changes.
 */
export const onMutation = (records: MutationRecord[]) => {
  for (
    let i = 0,
      l = records.length,
      addedNodes,
      attributeName,
      oldValue,
      removedNodes,
      target,
      j,
      next;
    i < l;
    ++i
  ) {
    ({ addedNodes, attributeName, oldValue, removedNodes, target } =
      records[i]!);
    traverseAttributes(REMOVED | DESTROYED, removedNodes);
    traverseAttributes(ADDED | CREATED, addedNodes);

    if (isElement(target) && attributeName) {
      if (oldValue == null) {
        executeRules(ADDED | ADDED_ATTR, target, attributeName);
      } else {
        for (j = i + 1; j < l; ++j) {
          next = records[j]!;
          if (next.target === target && next.attributeName === attributeName) {
            break;
          }
          next = null;
        }
        executeRules(
          (
            next ? next.oldValue != null : target.hasAttribute(attributeName)
          ) ?
            CHANGED
          : REMOVED | REMOVED_ATTR,
          target,
          attributeName,
        );
      }
    }
  }
};

export const mutationObserver = new MutationObserver(onMutation);
