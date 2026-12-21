const invalidModifier = /[\.\w$\])]\s*\(|(?<![=!<>])=(?!=)/;
const matchers = new Map<string, Function>();

/**
 * Evaluates an expression against the supplied scope to determine a match.
 *
 * Expressions containing function calls or assignments are rejected.
 * Returns the expression's result, or `undefined` if the expression is
 * rejected or cannot be evaluated.
 */
export const matchesObject = (pattern: string, scope: any) => {
  if (!invalidModifier.test(pattern)) {
    try {
      let matcher = matchers.get(pattern);

      matcher ||
        matchers.set(
          pattern,
          (matcher = new Function("scope", `with(scope){return ${pattern}}`)),
        );

      return matcher(scope);
    } catch {}
  }
};
