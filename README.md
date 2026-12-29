# Wai documentation

Standalone Astro + Starlight site with a terminal-style theme (`src/styles/terminal.css`: Space Grotesk for prose, JetBrains Mono for code and CLI, both self-hosted; text logo `wai_`) for [Wai](https://github.com/ivantokar/wai). The specification lives in the Wai GitHub Issues; these pages describe only behavior that Wai's automated tests exercise.

```sh
npm ci
npm run dev        # http://localhost:4321/oss/wai/
npm run check      # build + base-path check (+ command check when WAI_BIN is set)
```

Set `WAI_BIN=/path/to/wai` so `check:commands` verifies the CLI reference against the real binary. `DOCS_BASE` and `DOCS_SITE` override the base path (default `/oss/wai`) and origin.

Not done yet: the pinned submodule in `ivantokar.com`, its deploy workflow and CloudFront verification. Ukrainian translation is a proposed follow-up.
