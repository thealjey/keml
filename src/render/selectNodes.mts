/**
 * Selects nodes from a document using an XPath expression.
 *
 * Returns the selected nodes in document order. Tracks nodes in the supplied
 * cache so that the first selection returns each original node, while
 * subsequent selections return deep clones instead.
 */
export const selectNodes = (
  doc: Document,
  select: string,
  cache: Set<Node>,
) => {
  const result = doc.evaluate(select, doc, null, 7);
  const nodes: Node[] = [];

  for (let i = 0, l = result.snapshotLength, node; i < l; ++i) {
    node = result.snapshotItem(i)!;
    if (cache.has(node)) {
      node = node.cloneNode(true);
    } else {
      cache.add(node);
    }
    nodes.push(node);
  }

  return nodes;
};
