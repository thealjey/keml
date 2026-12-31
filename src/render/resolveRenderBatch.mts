import { renderElements } from "../data.mts";
import { attribute } from "../util/attribute.mts";
import { hasToken } from "../util/hasToken.mts";
import { log } from "../util/log.mts";
import { parseResults } from "../util/parseHTML.mts";
import { selectNodes } from "./selectNodes.mts";

/**
 * Resolves render results into a batch of DOM updates.
 *
 * For each render element whose `render` attribute matches a result action,
 * selects nodes from every parsed result document using its `select`
 * attribute, defaulting to `/html/body/node()`.
 *
 * @param param0 The result actions and their associated HTML documents.
 * @param cache Nodes already processed during selection.
 * @returns The elements and selected nodes to update.
 */
export const resolveRenderBatch = (
  { actions, results }: RenderResults,
  cache: Set<Node>,
) => {
  const batch: [Element, Node[]][] = [];
  const docs = parseResults<Document[]>(results);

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
