import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

const base = process.env.DOCS_BASE ?? "/oss/wai";

export default defineConfig({
  site: process.env.DOCS_SITE ?? "https://ivantokar.com",
  base,
  integrations: [
    starlight({
      title: "wai",
      customCss: ["./src/styles/terminal.css"],
      expressiveCode: {
        themes: ["github-dark-default", "github-light"],
        styleOverrides: {
          codeFontFamily: '"JetBrains Mono Variable", ui-monospace, "SF Mono", Menlo, Consolas, monospace',
          codeFontSize: "0.86rem",
          borderRadius: "4px",
          codeBackground: { dark: "#10161c", light: "#eef2f4" },
          borderColor: { dark: "#232c34", light: "#cfd7dd" },
          codeForeground: { dark: "#d6e0e8", light: "#1c252d" },
          frames: { frameBoxShadowCssValue: "none" },
        },
      },
      description: "See why the code changed: a local-first inspector linking Git changes to coding-agent evidence.",
      social: [{ icon: "github", label: "GitHub", href: "https://github.com/ivantokar/wai" }],
      sidebar: [
        { slug: "index" },
        { label: "Getting started", items: ["guide/getting-started", "guide/projects"] },
        { label: "Using Wai", items: ["guide/agents", "guide/investigating", "guide/search-graph", "guide/tui"] },
        { label: "Trust", items: ["guide/privacy", "guide/troubleshooting"] },
        { label: "Reference", items: ["reference/cli", "reference/compatibility"] },
      ],
    }),
  ],
});
