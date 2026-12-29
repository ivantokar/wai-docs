---
title: Compatibility
description: Supported platforms and tested versions.
---

| Component | Supported | Tested with |
| --- | --- | --- |
| macOS | yes | local macOS (arm64); CI `macos-latest` |
| Linux | yes | CI `ubuntu-latest` (x86_64) |
| Windows | no | not attempted |
| Git | required | 2.52.0 locally; CI runner default |
| Claude Code | history import; live hooks | 2.1.353 |
| Codex | history import; live hooks (after you trust the hook) | 0.178.0; fork and subagent sessions not validated |

"Supported" means these combinations were exercised by the automated tests. Other versions may work but are not claimed. Performance, memory, database size and hook latency were measured once on macOS arm64 with synthetic data (see `docs/benchmarks.md` in the Wai repository): about 4,000 to 5,000 records/s ingest, `wai capture` about 3 ms median, search tens of milliseconds up to roughly 100,000 events. These are measurements, not guarantees; Linux was not measured, and `wai changes` loads every retained event of a checkout into memory (about 1.1 GB at 400,000 events).

Released binaries: macOS arm64, macOS x86_64 (cross-built, not run in CI) and Linux x86_64, ad-hoc signed and not notarized. Not available: file-state snapshots, a verification trail, historical state replay, Linux arm64 and Windows builds.
