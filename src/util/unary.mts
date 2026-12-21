/**
 * Creates a wrapper that calls the supplied function with a single argument.
 *
 * The returned function accepts one argument and forwards it to the original
 * function, returning its result.
 */
export const unary =
  <A extends (...c: any[]) => any>(a: A) =>
  (b: Parameters<A>[0]): ReturnType<A> =>
    a(b);
