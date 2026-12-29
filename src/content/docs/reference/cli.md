---
title: CLI reference
description: Commands and flags of the wai binary.
---

Global options: `-C DIR` runs as if started in `DIR`; `-h/--help`; `-V/--version`. Commands exit non-zero on error; the hook entry point `capture` always exits neutrally.

## Collection

| Command | Purpose |
| --- | --- |
| `wai register --yes` | Register the current checkout. Never implicit. |
| `wai status` | List registered checkouts. |
| `wai import [--provider codex\|claude] [--file FILE]` | Import existing local agent history (idempotent, incremental). |
| `wai discover PATH [--depth N]` | List Git checkouts below a folder (bounded scan, depth ≤ 4). Registers nothing. |
| `wai pause` / `wai resume` | Stop or resume all collection without deleting anything. |
| `wai history on\|off` | Toggle historical import for this checkout. |
| `wai live [--off]` | Toggle live capture for this checkout. |
| `wai hooks install\|uninstall <codex\|claude> [--config FILE] [--yes]` | Add or remove Wai's hook entries. |
| `wai capture --provider <codex\|claude>` | Hook entry point (called by the agent). |
| `wai clear --yes` | Delete everything collected for this checkout; keep registration. |
| `wai remove --yes` | Unregister and delete everything collected for it. |

## Inspection

| Command | Purpose |
| --- | --- |
| `wai changes [--json] [--group G]` | Git changes with evidence-qualified claims. |
| `wai sessions` | Recorded sessions for this checkout. |
| `wai search [QUERY…] [--group G] [--provider P] [--session S] [--file F] [--kind K] [--from D] [--to D] [--limit N] [--offset N] [--reindex] [--json] [--tui]` | Lexical search over retained evidence. |
| `wai graph (--file F [--hunk N] \| --event KEY) [--depth N] [--json] [--group G]` | Bounded evidence graph. |
| `wai` | Interactive view; guided setup on first run in a checkout. |
| `wai init [--yes]` | Guided setup: register, import history, optional live capture. `--yes` registers and imports without prompts and never edits agent configuration. |

## Groups

`wai group create NAME`, `wai group delete NAME`, `wai group add NAME [PATH…] [--register --yes]`, `wai group remove NAME [PATH…]`, `wai group list`.

## Output contract

Text output is for people and may change. `--json` output is for programs. Free text taken from agent records is sanitized for the terminal before it is printed.
