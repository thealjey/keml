import "@red-asuka/vitepress-plugin-tabs/dist/style.css";
import "monaco-editor/min/vs/editor/editor.main.css";
import type { Theme } from "vitepress";
import DefaultTheme from "vitepress/theme";
import { defineAsyncComponent, h } from "vue";
import Browser from "./components/Browser.vue";
import Playground from "./components/Playground.vue";

// @ts-ignore
import { Tab, Tabs } from "vue3-tabs-component";

export default {
  extends: DefaultTheme,

  async enhanceApp({ app }) {
    app.component("Tab", Tab);
    app.component("Tabs", (props, ctx) =>
      h(
        Tabs,
        { navClass: "tabs-component-tabs vp-raw", ...ctx.attrs, ...props },
        ctx.slots,
      ),
    );

    app.component(
      "MonacoEditor",
      defineAsyncComponent(() => import("monaco-editor-vue")),
    );
    app.component("Playground", Playground);
    app.component("Browser", Browser);

    if (typeof window !== "undefined") {
      const { setupMonacoEnvironment } = await import("monaco-editor-vue/vite");

      setupMonacoEnvironment();
    }
  },
} satisfies Theme;
