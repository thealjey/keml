import { markStateDirty } from "../data.mts";
import { ResolverQueue } from "../network/ResolverQueue.mts";
import { forEach } from "../util/call.mts";

/**
 * Creates a stateful property definition for a class.
 *
 * The defined property is backed by an instance-specific symbol property.
 * Its getter returns a boolean, and its setter calls `markStateDirty()` only
 * when the truthiness of the assigned value differs from the current state.
 *
 * The symbol key is shared by property name across classes, but the stored
 * state belongs to each instance.
 *
 * @param Cls - The class whose prototype receives the property.
 * @returns A function that defines a stateful property by name.
 */
export const defineStatefulItem =
  (Cls: new (...args: any) => any) => (name: string) => {
    const key = Symbol.for(`KEML_state_${name}`);

    return Object.defineProperty(Cls.prototype, name, {
      get() {
        return !!this[key];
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
