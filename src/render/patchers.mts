import { renderEvent } from "../data.mts";
import { attribute } from "../util/attribute.mts";
import { findFirstEquivalentNode } from "../util/findFirstEquivalentNode.mts";
import { disableState } from "./state.mts";

const replaceNode = (left: ChildNode, right: Node) => {
  if (left.nodeName === right.nodeName) {
    left.nodeValue === right.nodeValue || (left.nodeValue = right.nodeValue);

    if (left instanceof Element) {
      disableState(left);

      let i = left.attributes.length;
      let attr;
      while (i--) {
        attr = left.attributes[i]!;
        attribute(right as Element, attr.name) || attribute(left, attr, null);
      }

      for (const { name, value } of (right as Element).attributes) {
        attribute(left, name, value);
      }

      patchers.replaceChildren(left, Array.from(right.childNodes));
    }
  } else {
    left.replaceWith(right);
  }
};

/**
 * DOM operations used to apply incoming nodes while preserving equivalent
 * existing nodes where possible.
 */
export const patchers = {
  /**
   * Inserts nodes immediately after the reference node.
   */
  after(el: ChildNode, nodes: Node[]) {
    el.after(...nodes);
  },

  /**
   * Appends nodes to the element.
   */
  append(el: Element, nodes: Node[]) {
    el.append(...nodes);
  },

  /**
   * Inserts nodes immediately before the reference node.
   */
  before(el: ChildNode, nodes: Node[]) {
    el.before(...nodes);
  },

  /**
   * Inserts nodes at the beginning of the element's children.
   */
  prepend(el: Element, nodes: Node[]) {
    el.prepend(...nodes);
  },

  /**
   * Replaces a node with the supplied nodes.
   *
   * Reuses the first equivalent node from the supplied list when possible,
   * preserving the existing node and updating its contents and attributes.
   * Removes the original node when the list is empty.
   */
  replaceWith(el: ChildNode, nodes: Node[]) {
    const len = nodes.length;

    if (len) {
      const pair = findFirstEquivalentNode(nodes, el);

      let node, i;
      if (pair) {
        [node, i] = pair;
        i && el.before(...nodes.slice(0, i));
        ++i;
      } else {
        node = nodes[0]!;
        i = 1;
      }

      len > i && el.after(...nodes.slice(i));
      replaceNode(el, node);
    } else {
      el.remove();
    }
  },

  /**
   * Reconciles an element's children with the supplied nodes.
   *
   * Reuses equivalent existing nodes where possible, updating their contents
   * and attributes while inserting new nodes and removing obsolete ones.
   */
  replaceChildren(el: ChildNode, nodes: Node[]) {
    const childNodes = el.childNodes;
    const len = nodes.length;
    let len2 = childNodes.length;
    let i = 0;
    let node, pair;

    for (; i < len; ++i) {
      pair = findFirstEquivalentNode(childNodes, (node = nodes[i]!), i);

      if (pair) {
        pair[1] === i || el.insertBefore(pair[0], childNodes[i]!);
        replaceNode(childNodes[i]!, node);
      } else if (i < len2++) {
        el.insertBefore(node, childNodes[i]!);
      } else {
        el.appendChild(node);
      }
    }

    while (len2 > len) {
      el.removeChild(childNodes[--len2]!);
    }
  },
};

/**
 * Applies DOM updates to an element using its `position` attribute.
 *
 * Falls back to `replaceChildren` when the attribute is absent or unrecognized.
 * Dispatches the render event after patching.
 *
 * @param el The element to update.
 * @param nodes The nodes to insert.
 */
export const patch = (el: Element, nodes: Node[]) => {
  (
    patchers[attribute(el, "position")?.value as keyof typeof patchers] ??
    patchers.replaceChildren
  )(el, nodes);
  el.dispatchEvent(renderEvent);
};
