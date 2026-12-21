/// <reference types="vite/client" />
/// <reference types="../../../../src/global" />

const name = (path: string, ext: string) =>
  path.slice("/snippets/".length, -ext.length);

const originalMTS = import.meta.glob<string>("/snippets/**/*.mts", {
  eager: true,
  query: "?raw",
  import: "default",
});

const liveMTS = import.meta.glob<{ default: Resolver }>("/snippets/**/*.mts", {
  eager: true,
});

const html = import.meta.glob<string>("/snippets/**/*.html", {
  eager: true,
  query: "?raw",
  import: "default",
});

const css = import.meta.glob<string>("/snippets/**/*.css", {
  eager: true,
  query: "?raw",
  import: "default",
});

const entries = (modules: Record<string, string>, ext: string) =>
  Object.fromEntries(
    Object.entries(modules).map(([path, content]) => [
      name(path, ext),
      content,
    ]),
  );

export const snippets = {
  mts: {
    original: Object.freeze(entries(originalMTS, ".mts")),
    live: Object.fromEntries(
      Object.entries(liveMTS)
        .filter(([, module]) => typeof module.default === "function")
        .map(([path, module]) => [name(path, ".mts"), module.default]),
    ),
  },
  html: {
    original: Object.freeze(entries(html, ".html")),
    live: entries(html, ".html"),
  },
  css: {
    original: Object.freeze(entries(css, ".css")),
    live: entries(css, ".css"),
  },
};

if (typeof window !== "undefined") {
  window.fetchResolver = snippets.mts.live;
}
