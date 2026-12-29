---
title: Getting started
description: Install, register a checkout, import history and inspect a change.
---

## Prerequisites

- macOS or Linux, and Git on `PATH`.

## Install

Wai is pre-release. With Homebrew:

```sh
brew install ivantokar/tap/wai
wai --version
```

Or download an archive (macOS arm64 or x86_64, Linux x86_64) from the [releases page](https://github.com/ivantokar/wai/releases) and check it against the `.sha256` file next to it. macOS binaries are ad-hoc signed but not notarized, so a browser download may be blocked by Gatekeeper until you allow it; Homebrew installs are not affected.

To build from source you need a stable Rust toolchain:

```sh
git clone https://github.com/ivantokar/wai
cd wai
cargo build --release   # target/release/wai
```

## First run

Registration is always explicit and per checkout. Wai never reads agent history for a repository you did not register.

```sh
cd path/to/your/repo
wai
```

`wai` with no command is the main tool: an interactive view of the changes and their evidence. The first time you run it in a checkout it asks, step by step: register this checkout, import existing Claude Code and Codex history, and (default no) capture new Claude Code sessions live. Nothing is collected before you say yes. To run the same setup again, or without prompts, use `wai init` or `wai init --yes` (registration and import only; it never edits agent configuration).

For scripts and plain output, the commands underneath are available separately:

```sh
wai register --yes
wai import          # reads ~/.claude and ~/.codex history for registered checkouts only
wai changes
```

Example, using a small synthetic session in which an agent annotated `add` in `src/calc.py` (output of the real binary; the path is shortened):

```text
$ wai register --yes
registered /path/to/repo
project a3877252-751e-437f-9f6b-69fc6cf413fb
worktree d19c1979-de4f-4d91-85c9-46f65360f3e2

$ wai import --file session.jsonl
files 2, new records 12, new events 8, outside registered checkouts (metadata only) 0

$ wai changes
comparison 39f462be9d513440
src/calc.py (unstaged)
  hunk 1 at old line 1 (-1 +1)
    content_match [observed; exact-lines] exact_removed_added_lines
        source: claude-code file.edit.completed (toolu_01NgtozfdNy7Hq7TaQE5Csc1)
    current_attribution [inferred; CP-03] exact_removed_added_lines, provider_reported_patch_not_independent_state
        source: claude-code file.edit.completed (toolu_01NgtozfdNy7Hq7TaQE5Csc1)
        prompt: In src/calc.py, add type annotations (a: int, b: int) -> int to the add function using the Edit tool. Change nothing else.
```

`wai import` is idempotent and incremental: running it again only reads what is new.

## Machine-readable output

`wai changes --json` prints the same comparison as JSON. `wai status` lists registered checkouts.
