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
      const monaco = await import("monaco-editor");

      setupMonacoEnvironment();

      monaco.typescript.typescriptDefaults.addExtraLib(
        `
interface URLPatternInit {
  baseURL?: string;
  hash?: string;
  hostname?: string;
  password?: string;
  pathname?: string;
  port?: string;
  protocol?: string;
  search?: string;
  username?: string;
}

type URLPatternInput = string | URLPatternInit;

interface URLPatternOptions {
  ignoreCase?: boolean;
}

interface URLPatternComponentResult {
  groups: Record<string, string | undefined>;
  input: string;
}

interface URLPatternResult {
  hash: URLPatternComponentResult;
  hostname: URLPatternComponentResult;
  inputs: URLPatternInput[];
  password: URLPatternComponentResult;
  pathname: URLPatternComponentResult;
  port: URLPatternComponentResult;
  protocol: URLPatternComponentResult;
  search: URLPatternComponentResult;
  username: URLPatternComponentResult;
}

interface URLPattern {
  readonly hasRegExpGroups: boolean;
  readonly hash: string;
  readonly hostname: string;
  readonly password: string;
  readonly pathname: string;
  readonly port: string;
  readonly protocol: string;
  readonly search: string;
  readonly username: string;
  exec(input?: URLPatternInput, baseURL?: string | URL): URLPatternResult | null;
  test(input?: URLPatternInput, baseURL?: string | URL): boolean;
}

declare var URLPattern: {
  prototype: URLPattern;
  new(input: URLPatternInput, baseURL: string | URL, options?: URLPatternOptions): URLPattern;
  new(input?: URLPatternInput, options?: URLPatternOptions): URLPattern;
};
`,
        "file:///url-pattern.d.ts",
      );
    }
  },
} satisfies Theme;
