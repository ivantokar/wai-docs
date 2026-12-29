---
title: Troubleshooting
description: Missing history, unknown attribution and other common situations.
---

**`wai changes` shows no evidence for a hunk.** That is expected when the edit was made by a script or an inline interpreter, by a person, or in a session that was not imported. Run `wai import`, then `wai search PATH --kind path` to see what Wai holds about the file.

**Search finds nothing.** Search is lexical and covers retained evidence only. Try fewer terms, check `--from/--to` (events without a known time are excluded), or run with `--reindex`.

**No Codex live events.** Codex has to trust the hook first. Historical import does not need it.

**Records outside registered checkouts.** `wai import` reports them as metadata only; nothing from them is stored.

**Older Codex events lack a session id** in `--session` filters until the history is cleared and re-imported (`wai clear --yes`, then `wai import`).

**Unsupported or changed provider formats.** Unknown record kinds are skipped and counted in the import summary. Provider history formats are internal to those tools and can change.

**Stale comparison.** `wai changes` reads the working tree each time; the printed `comparison` id changes when the diff changes.
