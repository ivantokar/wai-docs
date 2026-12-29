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

"Supported" means these combinations were exercised by the automated tests. Other versions may work but are not claimed. Performance, memory and hook latency have not been measured, so no such claims are made.

Not available: file-state snapshots, a verification trail, historical state replay, packaged releases.
