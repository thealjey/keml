import { build } from "esbuild";
import { createReadStream } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import { createInterface } from "node:readline/promises";
import { promisify } from "node:util";
import { gzip as gzipWithCallbacks } from "node:zlib";
import pkg from "../package.json" with { type: "json" };
import { exec } from "./exec.mts";

const { description, homepage, license, main, name, repository, version } = pkg;
const environment = process.env["NODE_ENV"] ?? "production";

const banner = `/*!
 * ${name} ${version} ${description}
 * Docs: ${homepage}
 * Repo: ${repository.url.slice(4, -4)}/
 * ${license} (see LICENSE)
 */`;

await exec("npm run typecheck");

await build({
  banner: { js: banner },
  bundle: true,
  define: { "process.env.NODE_ENV": JSON.stringify(environment) },
  entryPoints: ["src/index.mts"],
  inject: environment === "docs" ? ["docs/inject.mts"] : [],
  logLevel: "info",
  minify: true,
  outfile: environment === "docs" ? `docs/public/${main}` : main,
});

if (environment === "production") {
  const gzip = promisify(gzipWithCallbacks);
  const contents = await readFile(main, "utf8");
  const { length } = await gzip(contents.slice(banner.length + 1));

  let size = (length / 1024).toFixed(1);
  if (size.endsWith(".0")) {
    size = size.slice(0, -2);
  }

  let found = false;
  let output = "";
  for await (let line of createInterface({
    input: createReadStream("README.md"),
  })) {
    if (!found && line.startsWith("![min+gzip]")) {
      line = line.replace(/-\d+(?:\.\d+)?kb-/, `-${size}kb-`);
      found = true;
    }
    output += line + "\n";
  }
  await writeFile("README.md", output);
}
