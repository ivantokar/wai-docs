---
title: Investigating changes
description: How to read changes, claims and gaps.
---

`wai changes` compares your working tree with Git and attaches the strongest supported claim to each hunk.

| Claim | Status | Meaning |
| --- | --- | --- |
| `content_match` | observed | The hunk's removed and added lines exactly match a recorded edit. |
| `current_attribution` | inferred | The match is with a provider-reported patch (CP-03), or an edit request with no reported effect matched exactly and uniquely (CP-07). It is not proof of who changed the file. |
| `file_candidate` | candidate | The file was mentioned, targeted by a reported patch not in the diff (CP-04), written by an ambiguous repeat (CP-06) or named as the target of a shell write (CP-08). |

Rules to remember:

- **Inferred never becomes observed**, however many hops away it is.
- **Shell writes are conservative.** Wai parses literal redirects, `tee`, `sed -i`, `mv`, `cp`, `rm`, `touch`, heredocs and similar. Dynamic targets (variables, globs, `~`, backticks) are never guessed, and failed commands are ignored. Scripts such as `python3 - <<EOF` that write files cannot be attributed.
- **Unknown is a valid answer.** A hunk with no evidence is shown as such. Absence in retained evidence does not mean absence of an edit.
- Evidence is retained only for registered, collected checkouts and is bounded by size limits; truncation is visible.

`wai sessions` lists recorded sessions (prompts and edit actions) for the checkout.
