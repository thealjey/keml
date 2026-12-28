import { MutationType } from "../data.mts";
import { matchesName } from "../util/matchesName.mts";
import { attrRules } from "./attrRules.mts";

/**
 * Executes the attribute rules matching the supplied name and mutation mask.
 *
 * Skips rules whose gate rejects the element and context. For each remaining
 * rule, invokes the handlers corresponding to the mutation types enabled
 * in the mask.
 */
export const executeRules = (
  mask: number,
  el: Element,
  name: string,
  context?: AttrContext,
) => {
  for (const rule of attrRules) {
    if (
      matchesName.call(name, rule.match) &&
      (!rule.gate || rule.gate(el, name, context))
    ) {
      mask & MutationType.ADDED && rule.added?.(el, name, context);
      mask & MutationType.ADDED_ATTR && rule.addedAttr?.(el, name, context);
      mask & MutationType.ADDED_NODE && rule.addedNode?.(el, name, context);
      mask & MutationType.REMOVED && rule.removed?.(el, name, context);
      mask & MutationType.REMOVED_ATTR && rule.removedAttr?.(el, name, context);
      mask & MutationType.REMOVED_NODE && rule.removedNode?.(el, name, context);
      mask & MutationType.CHANGED && rule.changed?.(el, name, context);
      mask & MutationType.SERIALIZE && rule.serialize?.(el, name, context);
      mask & MutationType.FORM_TRANSFER_ITEMS &&
        rule.collectFormTransferItems?.(el, name, context);
    }
  }
};
