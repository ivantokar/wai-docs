---
title: Terminal UI
description: The interactive view, search screen and graph view.
---

Run `wai` with no command in a Git checkout to open the interactive view of changes and their evidence. In a checkout that is not registered yet, a short guided setup runs first (see Getting started). Without a terminal (a pipe or a script), `wai` prints the help instead.

Three views, switched with Tab / Shift+Tab, `[` `]` or `1` `2` `3`:

- **Changes**: the working tree (staged, unstaged, untracked) with each hunk's evidence. Diffs are syntax highlighted for many languages.
- **Commits**: the latest 200 commits of the current branch. Enter opens a commit and shows its changes with the same evidence rules; Esc goes back. The graph is only available for current changes.
- **Sessions**: what the agent did, one entry per prompt, with the edits, commands and statements that followed it.

| Key | Action |
| --- | --- |
| Tab / Shift+Tab, `[` `]`, `1` `2` `3` | Switch view |
| Up / Down, `j` / `k` | Move |
| Ctrl+F | Search screen (also `wai search QUERY --tui`) |
| `g` | Graph of the selected change; Ctrl+G from a search hit |
| Enter | Explore the selected node (graph) or run the query (search) |
| Esc | Go back; leaves the view when at the top |
| `?` | Help |
| `q` / Ctrl+C | Quit |

Search and graph state is kept when you switch views. The TUI searches the current checkout with plain terms; use the CLI for filters, groups or JSON.

Limitations: a commit's evidence uses the same exact-content matching as the working tree, so a commit whose lines were later rewritten, squashed or produced outside a recorded session shows `unknown`. Colour is decoration; every status is also written out as text, there is no branch collapse or jump-to-diff in the graph view yet, and accessibility testing with screen readers has not been done.
