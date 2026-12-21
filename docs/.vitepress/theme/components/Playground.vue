<script setup lang="ts">
/// <reference types="vite/client" />
/// <reference types="../../../../src/global" />

import * as esbuild from "esbuild-wasm";
import wasmURL from "esbuild-wasm/esbuild.wasm?url";
import { useData } from "vitepress";
import { onMounted, onUnmounted, ref, watch } from "vue";
import { snippets } from "../utils/snippets.mts";

const props = defineProps<{ snippet: string }>();
const code = defineModel<string>();
const { isDark } = useData();
const loading = ref(true);

const extension = props.snippet.split(".").pop();
const isCss = extension === "css";
const isMts = extension === "mts";
const isHtml = extension === "html";

if (extension !== "html" && extension !== "css" && extension !== "mts") {
  throw new Error(`Playground: unsupported extension "${extension}".`);
}

const language = isMts ? "typescript" : extension;
const resolverName = props.snippet.slice(0, -extension.length - 1);
const original = snippets[extension].original[resolverName];
let revision = 0;
let mounted = false;

if (original === undefined) {
  throw new Error(`Playground: snippet "${props.snippet}" was not found.`);
}

code.value = original;

let esbuildReady: Promise<void> | undefined = import.meta.hot?.data
  .esbuildReady;

if (import.meta.hot) {
  import.meta.hot.dispose(data => {
    data.esbuildReady = esbuildReady;
  });
}

async function compile(source: string) {
  const current = ++revision;

  try {
    await (esbuildReady ??= esbuild.initialize({ wasmURL }));

    const result = await esbuild.transform(source, {
      loader: "ts",
      target: "esnext",
      format: "esm",
    });

    if (current !== revision) return;

    const url = URL.createObjectURL(
      new Blob([result.code], { type: "text/javascript" }),
    );

    try {
      const module = await import(/* @vite-ignore */ url);

      if (current !== revision) return;

      const resolver = Reflect.get(module, "default");

      if (typeof resolver === "function") {
        snippets.mts.live[resolverName] = resolver;
      }
    } finally {
      URL.revokeObjectURL(url);
    }
  } catch {
    // Invalid or incomplete code: keep the previous resolver.
  }
}

watch(code, source => {
  if (isHtml) {
    snippets.html.live[resolverName] = source ?? original;
  } else if (isMts && mounted) {
    compile(source ?? original);
  }
});

onMounted(() => {
  if (isMts) {
    mounted = true;
    compile(original);
  }
});

onUnmounted(() => {
  mounted = false;
  revision++;
});
</script>

<template>
  <div>
    <div
      v-if="loading"
      class="editor-loading lh-copy"
    >
      <span class="spinner"></span>
      Initializing editor...
    </div>
    <div
      v-if="!loading"
      class="flex justify-end"
    >
      <button
        :disabled="code === original"
        class="btn ma2"
        @click="code = original"
      >
        Reset
      </button>
    </div>

    <ClientOnly>
      <MonacoEditor
        v-model="code"
        @mount="loading = false"
        :language="language"
        :theme="isDark ? 'vs-dark' : 'vs'"
        height="500px"
      />
    </ClientOnly>
  </div>

  <component
    v-if="isCss"
    :is="'style'"
    :textContent="code"
  />
</template>

<style scoped>
.spinner {
  display: inline-block;
  width: 1rem;
  height: 1rem;
  border: 2px solid var(--vp-c-border);
  border-top-color: var(--vp-c-brand-1);
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
