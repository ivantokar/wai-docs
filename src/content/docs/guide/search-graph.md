---
title: Search and evidence graph
description: Lexical search and the bounded evidence graph.
---

## Search

```text
$ wai search type annotations
[prompt] claude-code 586f951a 2026-12-19T18:54:42.348Z event:346f79fd0a40
    In src/calc.py, add «type» «annotations» (a: int, b: int) -> int to the…
```

- Documents: prompts, agent statements, commands, paths and patches (SQLite FTS5, `unicode61` with diacritics folded).
- All terms must match; `"quoted text"` matches a phrase. Raw FTS syntax is never accepted, so hostile input cannot change the query.
- Filters: `--provider`, `--session`, `--file`, `--kind prompt|agent|command|path|patch`, `--from`, `--to`, `--limit`, `--offset`, `--group`, `--json`.
- Results come from retained events. An empty result means *no match in retained evidence*, not that something never happened. Events without a known time are excluded by `--from/--to` and counted.
- The index is built on demand, never in the hook path. `--reindex` rebuilds it.

## Evidence graph

`wai graph --file src/calc.py [--hunk N]` or `wai graph --event KEY` (an 8+ character prefix printed by `wai search`) shows the relations around a change as a bounded tree.

```text
$ wai graph --file src/calc.py
Evidence graph  comparison 39f462be9d513440  depth 2
root: file [current] src/calc.py
<- belongs_to [Observed; git-comparison]
   why: hunk_of_file
   o hunk [current] src/calc.py hunk 1 @1 (-1 +1)
  -> content_match [Observed; exact-lines]
     why: exact_removed_added_lines
     o event [historical] file.edit.completed: src/calc.py
…
gap: No before/after file state is recorded, so continuity between the recorded effect and the current change is not proven. Attribution stays inferred.
gap: No verification relation is shown: a successful command is not treated as verifying any state.
```

Edge kinds: `belongs_to`, `completes`, `same_action`, `targets`, `content_match`, `current_attribution` (working tree), `historical_candidate` (existing commits, time-restricted), `file_candidate`, `task_context`. Each edge keeps its own status and a stated limit. Wai creates no `verifies`, causal or `supersedes` edge. `task_context` only means a prompt was the nearest earlier one in the same session.

Bounds: depth 1–4 (default 2), at most 100 nodes, 200 edges and 25 relations per node; truncation is reported.
