import { executeRules } from "./executeRules.mts";

/**
 * Executes attribute rules for every attribute on the elements contained
 * in the supplied nodes.
 *
 * Traverses each node's descendant elements, including the node itself
 * when it is an element, and passes the mutation mask and context to
 * {@link executeRules}.
 */
export const traverseAttributes = (
  mask: number,
  nodes: ArrayLike<Node>,
  context?: AttrContext,
) => {
  for (let i = 0, node, it, attr, l = nodes.length; i < l; ++i) {
    it = document.createNodeIterator(nodes[i]!, NodeFilter.SHOW_ELEMENT);
    while ((node = it.nextNode() as Element | null)) {
      for (attr of node.attributes) {
        executeRules(mask, node, attr.name, context);
      }
    }
  }
};
