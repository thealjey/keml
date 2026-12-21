import { MutationType } from "../data.mts";
import { attribute } from "../util/attribute.mts";
import { forEach } from "../util/call.mts";
import { executeRules } from "./executeRules.mts";
import { traverseAttributes } from "./traverseAttributes.mts";

/**
 * Processes a mutation record and executes the corresponding attribute rules.
 *
 * Traverses removed and added nodes, invoking rules for their attributes.
 * For attribute mutations, determines whether the attribute was added,
 * changed, or removed, then executes the matching rules.
 *
 * When multiple records affect the same attribute, considers subsequent
 * records to determine its final mutation type.
 */
export const onMutate = (
  { addedNodes, attributeName, oldValue, removedNodes, target }: MutationRecord,
  i: number,
  records: MutationRecord[],
) => {
  traverseAttributes(
    MutationType.REMOVED | MutationType.REMOVED_NODE,
    removedNodes,
  );
  traverseAttributes(MutationType.ADDED | MutationType.ADDED_NODE, addedNodes);
  if (target instanceof Element && attributeName) {
    if (oldValue == null) {
      executeRules(
        MutationType.ADDED | MutationType.ADDED_ATTR,
        target,
        attributeName,
      );
    } else {
      let next;
      for (let j = i + 1, l = records.length; j < l; ++j) {
        next = records[j]!;
        if (next.target === target && next.attributeName === attributeName) {
          break;
        }
        next = null;
      }
      executeRules(
        (
          next ? next.oldValue != null : attribute(target, attributeName)
        ) ?
          MutationType.CHANGED
        : MutationType.REMOVED | MutationType.REMOVED_ATTR,
        target,
        attributeName,
      );
    }
  }
};

export const mutationObserver = new MutationObserver(forEach(onMutate));
