export const enum MutationType {
  ADDED = 1,
  ADDED_ATTR = 2,
  ADDED_NODE = 4,
  REMOVED = 8,
  REMOVED_ATTR = 16,
  REMOVED_NODE = 32,
  CHANGED = 64,
  SERIALIZE = 128,
  FORM_TRANSFER_ITEMS = 256,
}

export const abortElements = new Set<Element>();
export const cancelElements = new Set<Element>();
export const fetchElements = new Set<Element>();
export const ifColonElements = new Set<Element>();
export const ifElements = new Set<Element>();
export const linkElements = new Set<Element>();
export const navigateElements = new Set<Element>();
export const onNavigateElements = new Set<Element>();
export const refElements = new Set<Element>();
export const renderElements = new Set<Element>();
export const resetElements = new Set<Element>();
export const scrollElements = new Set<Element>();
export const sseElements = new Set<Element>();

export const concealEvent = new Event("conceal");
export const discoverEvent = new Event("discover");
export const failureEvent = new Event("failure");
export const navigateEvent = new Event("navigate");
export const resultEvent = new Event("result");
export const revealEvent = new Event("reveal");
export const successEvent = new Event("success");
export const renderEvent = new Event("render");
export const timeoutEvent = new Event("timeout");
export const dropCompleteEvent = new Event("dropcomplete");

export const attrEventQueue: [Element, string][] = [];
export const discoverQueue: Element[] = [];
export const renderQueue: RenderPayload[] = [];
export const broadcastQueue: RenderResults[] = [];
export const resetQueue: Element[] = [];
export const scrollQueue: Element[] = [];

let stateDirty = false;
let refDirty = false;
let focusEl: Element | undefined;
let needsSse = false;
let transitioning = false;
let broadcastChannel: BroadcastChannel;
let onEvt: EventListener;
let onDrgStart: (event: DragEvent) => void;
let onDrgEnter: (event: DragEvent) => void;

/** Marks the state as dirty. */
export const markStateDirty = () => (stateDirty = true);

/** Returns whether the state is dirty. */
export const isStateDirty = () => stateDirty;

/** Clears the state dirty flag. */
export const clearStateDirty = () => (stateDirty = false);

/** Marks references as dirty. */
export const markRefDirty = () => (refDirty = true);

/** Returns whether references are dirty. */
export const isRefDirty = () => refDirty;

/** Clears the reference dirty flag. */
export const clearRefDirty = () => (refDirty = false);

/** Marks both state and references as dirty. */
export const markStateRefDirty = () => (stateDirty = refDirty = true);

/** Sets the element to receive focus. */
export const setFocusElement = (el: Element) => (focusEl = el);

/** Returns the element designated to receive focus. */
export const getFocusElement = () => focusEl;

/** Clears the designated focus element. */
export const clearFocusElement = () => (focusEl = undefined);

/** Marks the SSE connection pool for reconciliation. */
export const setNeedsSse = () => (needsSse = true);

/** Returns whether the SSE connection pool needs reconciliation. */
export const getNeedsSse = () => needsSse;

/** Clears the SSE connection pool reconciliation flag. */
export const clearNeedsSse = () => (needsSse = false);

/** Marks a transition as active. */
export const setTransitioning = () => (transitioning = true);

/** Returns whether a transition is active. */
export const getTransitioning = () => transitioning;

/** Clears the active transition flag. */
export const clearTransitioning = () => (transitioning = false);

/** Sets the listener used to handle events. */
export const setOnEvent = (onEvent: EventListener) => (onEvt = onEvent);

/** Returns the current event listener. */
export const getOnEvent = () => onEvt;

/** Sets the listener used to handle dragstart events. */
export const setOnDragStart = (onDragStart: (event: DragEvent) => void) =>
  (onDrgStart = onDragStart);

/** Returns the current dragstart listener. */
export const getOnDragStart = () => onDrgStart;

/** Sets the listener used to handle dragenter events. */
export const setOnDragEnter = (onDragEnter: (event: DragEvent) => void) =>
  (onDrgEnter = onDragEnter);

/** Returns the current dragenter listener. */
export const getOnDragEnter = () => onDrgEnter;

/** Queues an attribute event for the given element. */
export const pushAttrEvent = (el: Element, name: string) =>
  attrEventQueue.push([el, name]);

const onMessage = ({ data }: MessageEvent) => broadcastQueue.push(data);

/**
 * Creates the shared KEML broadcast channel and registers its message
 * listener.
 */
export const createBroadcastChannel = () => {
  broadcastChannel = new BroadcastChannel("KEML");
  broadcastChannel.addEventListener("message", onMessage);
};

/**
 * Returns the shared KEML broadcast channel.
 */
export const getBroadcastChannel = () => broadcastChannel;
