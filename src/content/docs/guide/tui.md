---
title: Terminal UI
description: The interactive view, search screen and graph view.
---

Run `wai` with no command in a Git checkout to open the interactive view of changes and their evidence. In a checkout that is not registered yet, a short guided setup runs first (see Getting started). Without a terminal (a pipe or a script), `wai` prints the help instead.

| Key | Action |
| --- | --- |
| Up / Down | Move |
| Ctrl+F | Search screen (also `wai search QUERY --tui`) |
| `g` | Graph of the selected change; Ctrl+G from a search hit |
| Enter | Explore the selected node (graph) or run the query (search) |
| Esc | Go back; leaves the view when at the top |
| `?` | Help |
| `q` / Ctrl+C | Quit |

Search and graph state is kept when you switch views. The TUI searches the current checkout with plain terms; use the CLI for filters, groups or JSON.

Limitations: output is text only (no color-only meaning is intended), there is no branch collapse or jump-to-diff in the graph view yet, and accessibility testing with screen readers has not been done.
