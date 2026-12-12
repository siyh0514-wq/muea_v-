---
name: evidence-debugging
description: "Find and repair reproducible code errors, unexpected behavior, failed tests and regressions without removing existing functionality."
---

# Evidence-driven repair

1. Pin repository, branch, commit, failing input and exact symptom. Read the related module and test. Separate environment failures from code defects.
2. Create a small isolated reproducer using safe fixture data. Observe the failure before patching when possible; record the actual output.
3. Identify the first invalid state and the causal code path. Use focused comparison and change one mechanism at a time. Do not bypass failed assertions or silently drop behavior.
4. Add a regression test, implement the smallest effective change, and execute the targeted test. Run the existing suite afterward. If the complete source or runtime is unavailable, explicitly report the scope and never claim full success.
5. Commit through a non-force update to the review branch, compare file changes, and check CI on that exact commit.
6. For runner allocation failures use the existing CI repair skill. Do not rewrite working code as a substitute for missing infrastructure evidence.

Output: symptom, evidence, root cause or unknown, changed files, test results with scope, remaining blocker.
Reference: [benchmark and provenance](../../../docs/SKILL_BENCHMARK_2026-12-12.md).
