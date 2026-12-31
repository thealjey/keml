import tabsPlugin from "@red-asuka/vitepress-plugin-tabs";
import { isAbsolute, relative, resolve, sep } from "node:path";
import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vitepress";
import pkg from "../../package.json" with { type: "json" };

const { description, name, repository } = pkg;

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: name.toUpperCase(),
  description,
  base: "/keml/",
  markdown: {
    lineNumbers: true,
    config(md) {
      tabsPlugin(md);
    },
  },
  head: [
    ["link", { rel: "icon", href: "/keml/favicon.ico" }],
    ["link", { rel: "stylesheet", href: "/keml/tachyons.css" }],
    ["link", { rel: "stylesheet", href: "/keml/animate.css" }],
    ["link", { rel: "stylesheet", href: "/keml/style.css" }],
    ["script", { src: "/keml/keml.js" }],
  ],
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    logo: "/logo.svg",
    nav: [
      { text: "Concepts", link: "/concepts/" },
      { text: "API", link: "/api/" },
      { text: "News", link: "/news" },
    ],

    sidebar: {
      "/concepts/": [
        {
          text: "Concepts",
          link: "/concepts/",
          items: [
            { text: "Installation", link: "/concepts/installation" },
            { text: "Working with KEML", link: "/concepts/working-with-keml" },
            { text: "Demos", link: "/concepts/demos" },
          ],
        },
      ],
      "/api/": [
        {
          text: "API",
          link: "/api/",
          items: [
            {
              text: "Event",
              link: "/api/event/",
              collapsed: true,
              items: [
                {
                  text: "on:*",
                  link: "/api/event/on-colon/",
                  collapsed: true,
                  items: [
                    {
                      text: "event:*",
                      link: "/api/event/on-colon/event-colon",
                    },
                    {
                      text: "allow:*",
                      link: "/api/event/on-colon/allow-colon",
                    },
                    {
                      text: "Parent Handler",
                      link: "/api/event/on-colon/parent",
                    },
                  ],
                },
                {
                  text: "fetch",
                  link: "/api/event/fetch/",
                  collapsed: true,
                  items: [
                    {
                      text: "URL",
                      link: "/api/event/fetch/url/",
                      collapsed: true,
                      items: [
                        {
                          text: "Endpoint",
                          link: "/api/event/fetch/url/endpoint",
                        },
                        {
                          text: "Endpoint & Method",
                          link: "/api/event/fetch/url/both",
                        },
                        { text: "method", link: "/api/event/fetch/url/method" },
                        {
                          text: "timeout",
                          link: "/api/event/fetch/url/timeout",
                        },
                        {
                          text: "about:blank",
                          link: "/api/event/fetch/url/blank",
                        },
                        {
                          text: "javascript:*",
                          link: "/api/event/fetch/url/javascript-colon",
                        },
                      ],
                    },
                    { text: "Headers", link: "/api/event/fetch/headers" },
                    {
                      text: "FormData",
                      link: "/api/event/fetch/form-data/",
                      collapsed: true,
                      items: [
                        {
                          text: "Form",
                          link: "/api/event/fetch/form-data/form",
                        },
                        {
                          text: "Field",
                          link: "/api/event/fetch/form-data/field",
                        },
                        {
                          text: "Element",
                          link: "/api/event/fetch/form-data/element",
                        },
                      ],
                    },
                    { text: "Request", link: "/api/event/fetch/request" },
                    { text: "once", link: "/api/event/fetch/once" },
                    {
                      text: "Rate Limiting",
                      link: "/api/event/fetch/rate-limiting",
                    },
                    { text: "multiplex", link: "/api/event/fetch/multiplex" },
                    { text: "Streaming", link: "/api/event/fetch/streaming" },
                  ],
                },
                { text: "cancel", link: "/api/event/cancel" },
                { text: "abort", link: "/api/event/abort" },
                { text: "reset", link: "/api/event/reset" },
                {
                  text: "navigate",
                  link: "/api/event/navigate/",
                  collapsed: true,
                  items: [
                    { text: "assign", link: "/api/event/navigate/assign" },
                    { text: "replace", link: "/api/event/navigate/replace" },
                    {
                      text: "pushState & replaceState",
                      link: "/api/event/navigate/history",
                    },
                  ],
                },
                {
                  text: "scroll",
                  link: "/api/event/scroll/",
                  collapsed: true,
                  items: [
                    { text: "behavior", link: "/api/event/scroll/behavior" },
                    { text: "relative", link: "/api/event/scroll/relative" },
                    { text: "top", link: "/api/event/scroll/top" },
                    { text: "left", link: "/api/event/scroll/left" },
                  ],
                },
              ],
            },
            { text: "SSE", link: "/api/sse" },
            {
              text: "Result",
              link: "/api/result/",
              collapsed: true,
              items: [
                { text: "success", link: "/api/result/success" },
                { text: "failure", link: "/api/result/failure" },
                { text: "broadcast", link: "/api/result/broadcast" },
                {
                  text: "render",
                  link: "/api/result/render/",
                  collapsed: true,
                  items: [
                    { text: "position", link: "/api/result/render/position" },
                    { text: "select", link: "/api/result/render/select" },
                    { text: "key", link: "/api/result/render/key" },
                    {
                      text: "transition",
                      link: "/api/result/render/transition",
                    },
                  ],
                },
              ],
            },
            {
              text: "State",
              link: "/api/state/",
              collapsed: true,
              items: [
                { text: "loading", link: "/api/state/loading" },
                { text: "failure", link: "/api/state/failure" },
                { text: "timeout", link: "/api/state/timeout" },
                { text: "invalid", link: "/api/state/invalid" },
                { text: "value", link: "/api/state/value" },
                { text: "intersects", link: "/api/state/intersects" },
                { text: "dragging", link: "/api/state/dragging" },
                { text: "dropping", link: "/api/state/dropping" },
              ],
            },
            {
              text: "Reference",
              link: "/api/reference/",
              collapsed: true,
              items: [
                {
                  text: "ref:*",
                  link: "/api/reference/ref-colon/",
                  collapsed: true,
                  items: [
                    {
                      text: "measure",
                      link: "/api/reference/ref-colon/measure",
                    },
                  ],
                },
                { text: "link:*", link: "/api/reference/link-colon" },
              ],
            },
            { text: "log", link: "/api/log" },
            {
              text: "Drag and Drop",
              link: "/api/dnd/",
              collapsed: true,
              items: [
                {
                  text: "draggable",
                  link: "/api/dnd/draggable/",
                  collapsed: true,
                  items: [
                    { text: "accept", link: "/api/dnd/draggable/accept" },
                    {
                      text: "effect-allowed",
                      link: "/api/dnd/draggable/effect-allowed",
                    },
                    {
                      text: "drag-image",
                      collapsed: true,
                      link: "/api/dnd/draggable/drag-image/",
                      items: [
                        {
                          text: "drag-image-x",
                          link: "/api/dnd/draggable/drag-image/drag-image-x",
                        },
                        {
                          text: "drag-image-y",
                          link: "/api/dnd/draggable/drag-image/drag-image-y",
                        },
                      ],
                    },
                  ],
                },
                {
                  text: "dropzone",
                  link: "/api/dnd/dropzone/",
                  collapsed: true,
                  items: [{ text: "accept", link: "/api/dnd/dropzone/accept" }],
                },
              ],
            },
          ],
        },
        {
          text: "Recipes",
          link: "/api/recipes/",
          items: [
            { text: "Confirmation", link: "/api/recipes/confirmation" },
            { text: "Prompt", link: "/api/recipes/prompt" },
            { text: "Polling", link: "/api/recipes/polling" },
            { text: "Chart", link: "/api/recipes/chart" },
            { text: "Virtualization", link: "/api/recipes/virtualization" },
            { text: "Kanban Board", link: "/api/recipes/kanban" },
          ],
        },
        { text: "Attributes", link: "/api/attributes" },
        { text: "Migration v3 -> v4", link: "/api/migrate-v4" },
      ],
    },

    search: { provider: "local" },

    footer: {
      message: `
        Released under the MIT License.
        <span class="footer-links">
          <a href="/keml/llms.txt">llms.txt</a> ·
          <a href="/keml/llms-full.txt">llms-full.txt</a>
        </span>
      `,
      copyright: "Copyright © 2024-present Eugene Kuzmenko",
    },

    socialLinks: [{ icon: "github", link: repository.url.slice(4, -4) }],
  },

  vite: {
    optimizeDeps: { exclude: ["monaco-editor"] },
    build: { chunkSizeWarningLimit: 3000 },
    resolve: {
      alias: {
        "monaco-editor/min/vs/editor/editor.main.css": fileURLToPath(
          new URL(
            "../../node_modules/monaco-editor/min/vs/editor/editor.main.css",
            import.meta.url,
          ),
        ),
      },
    },
    worker: { format: "es" },
    plugins: [
      {
        name: "reload-public",
        configureServer(server) {
          const publicDir = server.config.publicDir;
          if (!publicDir) return;

          server.watcher.on("change", file => {
            const path = relative(resolve(publicDir), resolve(file));

            if (
              path === ".." ||
              path.startsWith(`..${sep}`) ||
              isAbsolute(path)
            ) {
              return;
            }

            server.ws.send({ type: "full-reload" });
          });
        },
      },
    ],
  },
});
