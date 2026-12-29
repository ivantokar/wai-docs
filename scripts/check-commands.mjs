// Every `wai <command>` named in the CLI reference must exist in the real binary's help.
// Set WAI_BIN to a built binary. Without it the check is skipped loudly rather than passing silently.
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

const bin = process.env.WAI_BIN;
if (!bin) {
  console.log("check:commands skipped: set WAI_BIN to a built wai binary to verify the reference");
  process.exit(0);
}
const help = execFileSync(bin, ["--help"], { encoding: "utf8" });
const real = new Set([...help.matchAll(/^  (\w+)\s/gm)].map((m) => m[1]));
const doc = readFileSync("src/content/docs/reference/cli.md", "utf8");
const named = new Set([...doc.matchAll(/`wai (\w+)/g)].map((m) => m[1]));
const missing = [...named].filter((c) => !real.has(c));
if (missing.length) {
  console.error("documented but not in the binary:", missing.join(", "));
  process.exit(1);
}
const undocumented = [...real].filter((c) => c !== "help" && !named.has(c));
if (undocumented.length) {
  console.error("in the binary but not documented:", undocumented.join(", "));
  process.exit(1);
}
console.log(`check:commands ok (${named.size} commands)`);
