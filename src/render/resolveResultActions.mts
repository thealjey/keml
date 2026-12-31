import { attribute } from "../util/attribute.mts";

/**
 * Resolves the action names associated with a render payload.
 *
 * Combines the element's `success` or `failure` actions, depending on the
 * payload outcome, with its `result` actions.
 *
 * @param payload The render payload.
 * @returns The space-separated action names.
 */
export const resolveResultActions = ({ el, isFailure }: RenderPayload) =>
  (attribute(el, isFailure ? "failure" : "success")?.value ?? "") +
  " " +
  (attribute(el, "result")?.value ?? "");
