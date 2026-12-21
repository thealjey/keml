import { renderQueue } from "../data.mts";

/**
 * Creates a function that invokes the named method on the supplied object.
 * The returned function forwards its arguments to that method and returns
 * its result.
 *
 * The method is invoked with the supplied object as its `this` context.
 */
export const bind =
  <A extends string>(a: A) =>
  <B extends { [C in A]: (this: any, ...c: any[]) => any }>(b: B) =>
  (...c: Parameters<B[A]>): ReturnType<B[A]> =>
    b[a](...c);

export const add = bind("add");
export const del = bind("delete");
export const push = bind("push");
export const observe = bind("observe");
export const unobserve = bind("unobserve");

export const pushRenderPayload = push(renderQueue);
