/**
 * Creates a function that calls the named method on the supplied object.
 * The arguments provided when creating the function are passed to that method
 * whenever the returned function is called.
 */
export const call =
  <A extends string>(a: A) =>
  <B extends any[]>(...b: B) =>
  <C,>(c: { [D in A]: (...b: B) => C }): C =>
    c[a](...b);

export const forEach = call("forEach");
export const map = call("map");
