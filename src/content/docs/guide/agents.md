---
title: Agent integrations
description: Historical import and opt-in live capture for Claude Code and Codex.
---

## Historical import

`wai import` reads the local history that Claude Code (`~/.claude`) and Codex (`~/.codex`) already keep. It only keeps records whose working directory is inside a registered checkout. Records elsewhere are counted as metadata only and not stored.

```sh
wai import                    # both providers
wai import --provider claude
wai history off               # stop importing for this checkout
```

Unknown record kinds are skipped and counted, never stored. Claude Code subagent transcripts are imported too; their prompts are labeled as delegated by the parent agent.

## Live capture (opt-in)

Live capture uses each agent's native hooks. It is off until you turn it on, per checkout.

```sh
wai live                       # enable for this checkout
wai hooks install claude --yes # adds Wai's hook entries to the agent's user-level hook config
wai hooks uninstall claude
wai live --off
```

`wai hooks install --config FILE` edits a file you name instead of the default. Installation is explicit and reversible.

The hook entry point (`wai capture`) stores a bounded record and **always answers neutrally**: a Wai failure must never interrupt or alter the agent. Records for unregistered or paused checkouts are rejected rather than widened to a nearby match.

:::note[Codex]
Codex only runs hooks after you trust them in Codex itself. Until then Wai receives nothing live from Codex; historical import still works.
:::

## What is read from each provider

Prompts, the agent's own statements, tool calls and results, shell commands and their outcome, and structured edits or patches that the provider reported. Reasoning content is never stored.
