---
title: Terminal UI
description: The interactive view, search screen and graph view.
---

Run `wai` with no command in a Git checkout to open the interactive view of changes and their evidence. In a checkout that is not registered yet, a short guided setup runs first (see Getting started). Without a terminal (a pipe or a script), `wai` prints the help instead.

Three views, switched with Tab / Shift+Tab, `[` `]` or `1` `2` `3`:

- **Changes**: the working tree (staged, unstaged, untracked) with each hunk's evidence. Diffs are syntax highlighted for many languages and long diffs scroll. A file with no hunk-level match but recorded edit requests or shell commands shows **file context**, clearly labelled as not tied to a hunk.
- **Commits**: the latest 200 commits of the current branch. Enter opens a commit and shows its changes. Evidence reported *after* the commit was made is dropped, and what remains is a `historical_candidate`: compatible in time and content, never proof of causality. The graph (`g`) describes the commit on screen.
- **Sessions**: what the agent did, one entry per prompt, with the edits, commands and statements that followed it.

New agent evidence is picked up automatically (and with `r`); the top right shows what is being collected for this checkout (history, live, pause, event count).

| Key | Action |
| --- | --- |
| Tab / Shift+Tab, `[` `]`, `1` `2` `3` | Switch view |
| Up / Down, `j` / `k` | Move |
| PgUp / PgDn, Ctrl+U / Ctrl+D | Scroll the evidence pane |
| `s` | Open the selected change in the session that holds its evidence |
| `g` | Evidence graph of the selection; Ctrl+G from a search hit |
| `/` or Ctrl+F | Search (also `wai search QUERY --tui`) |
| `r` | Refresh now |
| Enter | Open a commit, explore a graph node, or run the query (search) |
| Esc | Go back one level; leaves the app at the top |
| `?` | Key help overlay |
| `q` / Ctrl+C | Quit |

On narrow terminals (under 100 columns) the panes stack vertically.

Search and graph state is kept when you switch views. The TUI searches the current checkout with plain terms; use the CLI for filters, groups or JSON.

Limitations: a commit's evidence uses the same exact-content matching as the working tree, so a commit whose lines were later rewritten, squashed or produced outside a recorded session shows `unknown`. In the maintainer's own repositories hunk-level matches were rare (4 of 2,993 hunks) while file-level context was common, which is why the file-to-session jump exists. Colour is decoration; every status is also written out as text, there is no branch collapse or jump-to-diff in the graph view yet, and accessibility testing with screen readers has not been done.
