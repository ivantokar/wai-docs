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
- **What `clear` and `remove` guarantee, and what they do not.** They delete the rows, overwrite freed database pages (`secure_delete`), merge away the old search-index segments, rewrite the database file (`VACUUM`) and truncate the write-ahead log. A test stores a canary phrase, deletes, and scans every file in the data directory for it. They are not forensic erasure: SSD wear levelling, APFS or Time Machine snapshots and backups may still hold earlier copies, and `clear` on a large database takes a moment because the file is rewritten.
- **Agents' own history is untouched.** Wai never modifies `~/.claude` or `~/.codex`. After `clear`, history import and live capture stay off for that checkout until you turn them on again; if you do, the same sessions are read again.
- Git is run through a hardened allowlist with configured filters and the global Git config disabled, so inspecting a repository does not execute its clean or smudge filters.
- No at-rest encryption is provided; use OS disk encryption.
