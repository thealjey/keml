const emptyResolver: Resolver = () => new Response();

const resolvePath = (paths: string[], path: string): string | undefined => {
  if (paths.includes(path)) return path;

  const slash = path.lastIndexOf("/");
  const directory = path.slice(0, slash + 1);

  return paths.find(
    key =>
      key.startsWith(directory) &&
      /^\[[^\]]+\]$/.test(key.slice(directory.length)),
  );
};

export const fetch: Resolver = req => {
  const path = new URL(req.url).pathname.replace(/^\/+|\/+$/g, "");
  const registry = window.fetchResolver;
  const key = resolvePath(Object.keys(registry), path);
  return ((key ? registry[key] : emptyResolver) ?? emptyResolver)(req);
};

export const addEventListener = (
  type: string,
  listener: EventListener,
  options?: boolean | AddEventListenerOptions,
) =>
  type === "popstate" ?
    (window.fireNavigate = listener as () => void)
  : globalThis.addEventListener(type, listener, options);

export { ResolverSource as EventSource } from "../src/network/ResolverSource.mts";

const marker = Symbol.for("keml.docs.baseURI");

if (!(marker in Node.prototype)) {
  const descriptor = Object.getOwnPropertyDescriptor(
    Node.prototype,
    "baseURI",
  )!;
  const nativeGetter = descriptor.get!;

  Object.defineProperty(Node.prototype, marker, { value: true });

  Object.defineProperty(Node.prototype, "baseURI", {
    ...descriptor,
    get(this: Node) {
      const href = window.kemlBrowser?.url.value?.href;

      return href && this instanceof Element && this.closest(".browser") ?
          href
        : nativeGetter.call(this);
    },
  });
}

const delegate = (name: string, host: Record<string, any>) => {
  const original = host[name].bind(host);

  return (...args: any[]) =>
    window.kemlBrowser ?
      (window.kemlBrowser[name as keyof typeof window.kemlBrowser] as Function)(
        ...args,
      )
    : original(...args);
};

export const console = { log: delegate("log", globalThis.console) };

export const location = {
  assign: delegate("assign", globalThis.location),
  replace: delegate("replace", globalThis.location),
};

export const history = {
  pushState: delegate("pushState", globalThis.history),
  replaceState: delegate("replaceState", globalThis.history),
};
