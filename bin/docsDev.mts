import { watch } from "node:fs/promises";
import { exec } from "./exec.mts";

let building = false;
let pending = false;
async function build() {
  if (building) {
    pending = true;
    return;
  }
  building = true;

  try {
    await exec("npm run build");
  } catch {}
  building = false;

  if (pending) {
    pending = false;
    await build();
  }
}

let timeoutId: NodeJS.Timeout;
const wd = async (path: string, pattern: RegExp) => {
  for await (const { filename } of watch(path, { recursive: true })) {
    if (filename && pattern.test(filename)) {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(build, 500);
    }
  }
};

await build();

wd("src", /\.mts$/);

await exec("vitepress dev docs --open");
