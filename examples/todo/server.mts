import { serve } from "@hono/node-server";
import { serveStatic } from "@hono/node-server/serve-static";
import { type Context, Hono } from "hono";
import { fileURLToPath } from "node:url";
import { route } from "./remote.mts";

const handle =
  (pattern: string) =>
  async ({ req }: Context) =>
    route[pattern]?.[req.method]?.[
      req.header("X-Requested-With") === "XMLHttpRequest" ? "partial" : "full"
    ]?.(req.raw) ?? new Response(null, { status: 404 });

const app = new Hono()
  .use(
    "/keml.js",
    serveStatic({
      path: fileURLToPath(new URL("../../keml.js", import.meta.url)),
    }),
  )
  .use(
    "/tachyons.css",
    serveStatic({
      path: fileURLToPath(
        new URL("../../docs/public/tachyons.css", import.meta.url),
      ),
    }),
  )
  .use(
    "*",
    serveStatic({ root: fileURLToPath(new URL("./public", import.meta.url)) }),
  );

for (const pattern in route) {
  app.use(pattern, handle(pattern));
}

serve(app, ({ port }) => console.log(`Listening on http://localhost:${port}`));
