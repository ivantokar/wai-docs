import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

const base = process.env.DOCS_BASE ?? "/oss/wai";

export default defineConfig({
  site: process.env.DOCS_SITE ?? "https://ivantokar.com",
  base,
  integrations: [
    starlight({
      title: "Wai",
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
