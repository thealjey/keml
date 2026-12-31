import { markStateDirty } from "../data.mts";
import { ResolverQueue } from "../network/ResolverQueue.mts";
import { forEach } from "../util/call.mts";

/**
 * Defines a boolean state property on a class prototype.
 *
 * The property stores its value under a symbol keyed by the supplied name
 * and marks application state dirty whenever its truthiness changes.
 *
 * @param Cls The class whose prototype receives the property.
 * @returns A function that defines a state property with the given name.
 */
export const defineStatefulItem =
  (Cls: new (...args: any) => any) => (name: string) => {
    const key = Symbol.for(`KEML_state_${name}`);

    return Object.defineProperty(Cls.prototype, name, {
      get() {
        return this[key];
      },
      set(value: boolean) {
        if (!value !== !this[key]) {
          this[key] = value;
          markStateDirty();
        }
      },
    });
  };

export const defineStatefulElement = forEach(defineStatefulItem(Element));
export const defineStatefulQueue = forEach(defineStatefulItem(ResolverQueue));
