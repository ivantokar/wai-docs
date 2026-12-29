// The build must be servable under the configured base path: every internal href/src starts with it.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const base = process.env.DOCS_BASE ?? "/oss/wai";
const bad = [];
let pages = 0;
const walk = (d) => {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith(".html")) {
      pages++;
      const html = readFileSync(p, "utf8");
      for (const m of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
        if (m[1] !== base && !m[1].startsWith(base + "/") && !m[1].startsWith("//")) bad.push(`${p}: ${m[1]}`);
      }
    }
  }
};
walk("dist");
if (!pages) { console.error("no pages built"); process.exit(1); }
if (bad.length) { console.error("links outside base path:\n" + bad.slice(0, 20).join("\n")); process.exit(1); }
console.log(`check:dist ok (${pages} pages under ${base})`);
