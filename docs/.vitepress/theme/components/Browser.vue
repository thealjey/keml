<script setup lang="ts">
/// <reference types="vite/client" />
/// <reference types="../../../../src/global" />

import { computed, onMounted, onUnmounted, type Ref, ref, watch } from "vue";
import { snippets } from "../utils/snippets.mts";

const props = withDefaults(
  defineProps<{
    href?: string;
    ext?: "html" | "mts";
    console?: boolean;
    sources?: Ref<string>[];
  }>(),
  { href: "about:blank", ext: "html", console: false },
);

const consoleOpen = ref(props.console);
const entries = ref<string[]>([]);
const stack = ref<{ url: URL; full: boolean }[]>([]);
const index = ref(-1);
const html = ref("");

const cur = computed<{ url: URL; full: boolean } | undefined>(
  () => stack.value[index.value],
);
const url = computed<URL | undefined>(() => cur.value?.url);
const backPossible = computed(() => index.value > 0);
const forwardPossible = computed(() => index.value < stack.value.length - 1);

if (props.href !== "about:blank") {
  stack.value.push({ url: new URL(props.href), full: true });
  index.value = 0;
}

if (import.meta.hot) {
  import.meta.hot.accept("../utils/snippets", () => {
    render(cur.value?.full ?? true);
  });
}

function log(...args: any[]) {
  entries.value.push(args.map(sanitize).join(" "));
}

function resolvePath(paths: string[], path: string): string | undefined {
  if (paths.includes(path)) return path;

  const slash = path.lastIndexOf("/");
  const directory = path.slice(0, slash + 1);

  return paths.find(
    key =>
      key.startsWith(directory) &&
      /^\[[^\]]+\]$/.test(key.slice(directory.length)),
  );
}

async function render(full: boolean) {
  if (!full) {
    if (typeof window !== "undefined") {
      window.fireNavigate();
    }
  } else if (url.value) {
    const path = url.value.pathname.replace(/^\/+|\/+$/g, "");

    if (props.ext === "html") {
      const registry = snippets.html.live;
      const key = resolvePath(Object.keys(registry), path);
      const code = key && registry[key];

      if (code == null) {
        throw new Error(`Browser: no snippet "${path}".`);
      }

      html.value = code;
    } else {
      const registry = snippets.mts.live;
      const key = resolvePath(Object.keys(registry), path);
      const resolver = key && registry[key];

      if (!resolver) {
        throw new Error(`Browser: no resolver "${path}".`);
      }

      const response = await resolver(new Request(url.value));
      html.value = "";
      html.value = await response.text();
    }
  }
}

watch(
  () => props.sources?.map(source => source.value),
  () => render(cur.value?.full ?? true),
);

function replace(url: URL, full: boolean) {
  stack.value.length = index.value + 1;
  stack.value[index.value] = { url, full };
  render(full);
}

function assign(url: URL, full: boolean) {
  ++index.value;
  replace(url, full);
}

function back() {
  render(stack.value[--index.value]!.full);
}

function forward() {
  render(stack.value[++index.value]!.full);
}

const api = {
  log,
  url,
  assign(url: URL) {
    assign(url, true);
  },
  replace(url: URL) {
    replace(url, true);
  },
  pushState(_a: any, _b: any, url: URL) {
    assign(url, false);
  },
  replaceState(_a: any, _b: any, url: URL) {
    replace(url, false);
  },
};

const extractProperties = (obj: Record<any, any>) => {
  const result: Record<any, any> = {};
  let current = obj;
  let i = 0;

  while (++i < 3 && current && current !== Object.prototype) {
    for (const key of Object.getOwnPropertyNames(current)) {
      if (key in result) continue;

      try {
        if (obj[key] === current[key]) continue;
      } catch {}

      try {
        result[key] = obj[key];
      } catch {}
    }

    current = Object.getPrototypeOf(current);
  }

  return result;
};

const sanitize = (value: any) => {
  if (value instanceof Node) return `[${value.nodeName}]`;
  const seen = new WeakSet();

  return JSON.stringify(value, (_key, val) => {
    if (typeof val === "function" || typeof val === "undefined") {
      return undefined;
    }

    if (typeof val === "object" && val !== null) {
      if (seen.has(val)) return undefined;
      seen.add(val);
      return Array.isArray(val) ? [...val] : extractProperties(val);
    }

    return val;
  });
};

onMounted(() => {
  window.kemlBrowser = api;
});

onUnmounted(() => {
  // @ts-ignore
  if (globalThis.kemlBrowser === api) {
    // @ts-ignore
    delete globalThis.kemlBrowser;
  }
});
</script>

<template>
  <div class="browser">
    <div class="browser-toolbar">
      <button
        aria-label="Back"
        :disabled="!backPossible"
        @click="back"
      ></button>
      <button
        aria-label="Forward"
        :disabled="!forwardPossible"
        @click="forward"
      ></button>
      <div class="browser-address">{{ url?.href ?? "about:blank" }}</div>
    </div>

    <div
      class="browser-main"
      v-html="html"
    ></div>

    <div class="console-toggle">
      <button
        :aria-expanded="consoleOpen"
        title="Console"
        aria-label="Toggle console"
        @click="consoleOpen = !consoleOpen"
      >
        {{ consoleOpen ? "▼" : "▲" }}
      </button>
    </div>

    <div
      v-if="consoleOpen"
      class="browser-console"
    >
      <div class="console-toolbar">
        <button
          aria-label="Clear console"
          class="clear-button"
          @click="entries = []"
        ></button>
      </div>
      <div class="console-main">
        <p
          v-for="(entry, i) in entries"
          :title="entry"
          :key="i"
        >
          {{ entry }}
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.browser {
  height: 550px;
  display: flex;
  flex-direction: column;
  overflow: hidden;

  .browser-toolbar {
    flex: 0 0 44px;
    display: flex;
    align-items: center;
    gap: 8px;
    height: 44px;
    padding: 6px 10px;
    background: var(--vp-c-bg-soft);
    border-bottom: 1px solid var(--vp-c-divider);

    button {
      width: 28px;
      height: 28px;
      border: 0;
      padding: 0;
      background: transparent;
      border-radius: 0.2rem;
      display: grid;
      place-items: center;
      color: var(--vp-c-text-2);
      cursor: default;

      &::before {
        content: "";
        width: 9px;
        height: 9px;
        display: block;
        transform-origin: center;
      }

      &:first-of-type::before {
        border-left: 2px solid currentColor;
        border-bottom: 2px solid currentColor;
        transform: rotate(45deg);
        position: relative;
        left: 2px;
      }

      &:nth-of-type(2)::before {
        border-right: 2px solid currentColor;
        border-top: 2px solid currentColor;
        transform: rotate(45deg);
        position: relative;
        right: 2px;
      }

      &:hover:not(:disabled) {
        background: var(--vp-c-default-soft);
      }

      &:active:not(:disabled) {
        background: var(--vp-c-default-soft-hover);
      }

      &:disabled {
        color: var(--vp-c-text-3);
        pointer-events: none;
      }
    }

    .browser-address {
      flex: 1;
      min-width: 0;
      height: 32px;
      display: flex;
      align-items: center;
      padding: 0 14px;
      border-radius: 999px;
      background: var(--vp-c-bg);
      border: 1px solid var(--vp-c-divider);
      cursor: default;
      user-select: none;
      font-size: 13px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      box-shadow: inset 0 1px 1px rgb(0 0 0 / 8%);
    }
  }

  .browser-main {
    flex: 1 1 auto;
    min-height: 0;
    padding: 1rem;
    overflow: auto;
  }

  .console-toggle {
    flex: 0 0 20px;
    display: flex;
    justify-content: flex-end;
    align-items: center;
    padding: 0 6px;

    button {
      width: 18px;
      height: 18px;
      display: grid;
      place-items: center;
      border: 1px solid var(--vp-c-divider);
      border-radius: 50%;
      padding: 0;
      background: var(--vp-c-bg);
      cursor: pointer;
      font-size: 11px;
      line-height: 1;

      &:hover {
        background: var(--vp-c-bg-soft);
      }
    }
  }

  .browser-console {
    flex: 0 0 10rem;
    min-height: 0;
    display: flex;
    flex-direction: column;
    border-top: 1px solid var(--vp-c-divider);

    .console-toolbar {
      flex: 0 0 1.6rem;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 1.6rem;
      background: var(--vp-c-bg-soft);
      border-bottom: 1px solid var(--vp-c-divider);

      button {
        all: unset;
        cursor: pointer;
        gap: 0.25rem;
        letter-spacing: 0.01em;
        height: 1.6rem;
        padding: 0 0.5rem;
        display: flex;
        align-items: center;
        justify-content: center;
        line-height: 1;

        &:hover {
          background: var(--vp-c-default-soft);
        }

        &:active {
          transform: translateY(1px);
        }
      }

      .clear-button::before {
        content: "🧹";
        opacity: 0.85;
      }

      .clear-button::after {
        content: "Clear";
        opacity: 0.85;
      }
    }

    .console-main {
      flex: 1 1 auto;
      min-height: 0;
      overflow-y: auto;
      overflow-x: hidden;
      padding: 0.15rem 1rem;
      line-height: 1.35;
      font-family: var(--vp-font-family-mono);
      text-overflow: ellipsis;

      > p {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        margin: 0;

        &:hover {
          background: var(--vp-c-default-soft);
        }
      }
    }
  }
}
</style>
