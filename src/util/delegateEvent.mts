const cache = new Map<EventListener, Set<string>>();

/**
 * Registers an event listener through event delegation.
 *
 * Each listener is registered only once per event type, using
 * a capturing listener on the document.
 */
export const delegateEvent = <T extends string>(
  name: T,
  listener: T extends keyof GlobalEventHandlersEventMap ?
    (event: GlobalEventHandlersEventMap[T]) => void
  : EventListener,
) => {
  let entry = cache.get(listener);
  entry || cache.set(listener, (entry = new Set()));

  if (!entry.has(name)) {
    entry.add(name);
    document.addEventListener(name, listener, true);
  }
};
