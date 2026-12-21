import { attribute } from "./attribute.mts";

/**
 * Finds the first node equivalent to the supplied node.
 *
 * Nodes are considered equivalent when their `nodeName` and `key` attribute
 * values match. The search begins at the specified index and proceeds forward.
 *
 * Returns the matching node and its index, or `undefined` if no match is found.
 */
export const findFirstEquivalentNode = (
  nodes: ArrayLike<Node>,
  node: Node,
  start: number = 0,
) => {
  for (
    let i = start,
      l = nodes.length,
      item,
      { nodeName } = node,
      key = attribute(node as Element, "key")?.value;
    i < l;
    ++i
  ) {
    if (
      nodeName === (item = nodes[i]!).nodeName &&
      key == attribute(item as Element, "key")?.value
    ) {
      return [item, i] as const;
    }
  }
};
