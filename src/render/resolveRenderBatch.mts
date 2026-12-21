import { renderElements } from "../data.mts";
import { attribute } from "../util/attribute.mts";
import { hasToken } from "../util/hasToken.mts";
import { log } from "../util/log.mts";
import { selectNodes } from "./selectNodes.mts";

/**
 * Builds a batch of DOM updates from a completed operation's documents.
 *
 * Selects elements whose `render` attribute matches an action declared by
 * the source element's `success` or `failure` attribute, together with its
 * `result` attribute.
 *
 * For each matching element, selects nodes from every supplied document
 * using its `select` attribute. Defaults to `/html/body/node()` when no
 * selector is specified.
 *
 * Tracks previously selected nodes so they can be cloned when selected
 * more than once.
 */
export const resolveRenderBatch = (
  { el, isFailure, docs }: RenderPayload,
  cache: Set<Node>,
) => {
  const actions =
    (attribute(el, isFailure ? "failure" : "success")?.value ?? "") +
    " " +
    (attribute(el, "result")?.value ?? "");
  const batch: [Element, Node[]][] = [];

  for (const renderEl of renderElements) {
    if (hasToken(actions, attribute(renderEl, "render")?.value)) {
      /**
       * @see {@link https://www.w3schools.com/xml/xpath_syntax.asp} for
       * explanation of selector syntax 😢
       */
      const select =
        attribute(renderEl, "select")?.value ?? "/html/body/node()";

      for (const doc of docs) {
        log(renderEl, "select/result", select, doc);
        batch.push([renderEl, selectNodes(doc, select, cache)]);
      }
    }
  }

  return batch;
};
