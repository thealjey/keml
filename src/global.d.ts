/** Additional runtime properties attached to DOM elements. */
interface Element {
  timeoutId: ReturnType<typeof setTimeout> | undefined;
  noValidate: boolean;
  formNoValidate: boolean;
  checkValidity?: () => boolean;
  resolverQueue?: {
    isLoading: boolean;
    isFailure: boolean;
    isTimeout: boolean;
    push(): void;
    abort(): void;
  };
  reset?: () => void;
  sizeEntry: ResizeObserverEntry;
  observedIntersection: boolean;
  isIntersecting: boolean;
  isDragging: boolean;
  isDragOver: boolean;
  isDropping: boolean;
  dropEffect: DataTransfer["dropEffect"] | undefined;
  formTransferItems: { setData(list: DataTransferItemList): Promise<void[]> };
}

interface Node {
  cloneNode(subtree?: boolean): this;
}

/** Additional properties and methods exposed on the browser window. */
interface Window {
  [key: symbol]: boolean;
  fetchResolver: Record<string, Resolver>;
  kemlBrowser:
    | (Pick<typeof console, "log"> &
        Pick<typeof location, "assign" | "replace"> &
        Pick<typeof history, "pushState" | "replaceState"> & {
          url: { value: URL | undefined };
        })
    | undefined;
  fireNavigate(): void;
}

interface DataTransferAccept extends Pick<DataTransferItem, "kind" | "type"> {
  name: string;
  file?: File | null;
}

/** Optional data available while processing an attribute rule. */
interface AttrContext {
  formData?: FormData;
  formTransferItems?: { push(el: Element): void };
}

/** Matches an attribute name using a string, regular expression, or alternatives. */
type Matcher = string | RegExp | Matcher[];

/** Handles a particular attribute mutation or serialization operation. */
type Handler = (el: Element, name: string, context?: AttrContext) => any;

/** Listener for an SSE event, accepting either a generic event or a message event. */
type SseEventListener = EventListener | ((event: MessageEvent) => void);

/** Resolves a request and produces its response. */
type Resolver = (req: Request) => Response | Promise<Response>;

/**
 * Defines the conditions and handlers associated with a set of attribute names.
 *
 * Each handler corresponds to a particular element, attribute, or node
 * mutation, or to form-data serialization.
 */
interface AttrRule {
  match?: Matcher;
  gate?: Handler;
  added?: Handler;
  addedAttr?: Handler;
  addedNode?: Handler;
  removed?: Handler;
  removedAttr?: Handler;
  removedNode?: Handler;
  changed?: Handler;
  serialize?: Handler;
  collectFormTransferItems?: Handler;
}

/** Contains the documents and status flags produced by a completed operation. */
interface RenderPayload {
  el: Element;
  isFailure: boolean;
  isTimeout: boolean;
  results: string[];
}

/** HTML results associated with result actions. */
interface RenderResults {
  /** Space-separated result action names. */
  actions: string;
  /** HTML documents associated with the result actions. */
  results: string[];
}
