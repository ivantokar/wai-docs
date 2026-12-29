---
title: Privacy and data
description: What Wai stores, how to pause, clear or remove it, and the limits of redaction.
---

## What is stored

Everything is stored locally in a SQLite database under Wai's data directory (override with `WAI_DATA_ROOT`). The directory and database files are created owner-only. There is no telemetry and no network access.

Stored for registered checkouts only: prompts, agent statements, tool calls and results, shell commands, and reported edits and patches, each bounded in size (long text is truncated and marked). Reasoning content is never stored. Wai does not store file-state snapshots.

## Control

```sh
wai pause            # stop all new collection, keep data
wai resume
wai history off      # stop importing history
wai live --off       # stop live capture
wai clear --yes      # delete everything collected for this checkout; registration kept
wai remove --yes     # unregister and delete everything collected for it
```

## Limits you should know

- **Redaction is best effort.** Known credential fields and recognizable secret patterns are redacted before anything is stored, including in search indexes and diagnostics. It cannot find arbitrary secrets in code or prose, so stored text may still contain secrets.
- **Deletion is logical.** Deleting rows is not forensic erasure on SSDs, journaled file systems or backups.
- Git is run through a hardened allowlist with configured filters and the global Git config disabled, so inspecting a repository does not execute its clean or smudge filters.
- No at-rest encryption is provided; use OS disk encryption.
