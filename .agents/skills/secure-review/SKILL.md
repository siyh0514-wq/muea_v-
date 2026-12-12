---
name: secure-review
description: "Review authorized repository code for security boundaries, unsafe input handling, file loss, secrets exposure and dependency risks; repair verified issues."
---

# Defensive security review

Review only repositories and systems the owner authorizes. Do not test unrelated live targets. Use harmless synthetic inputs and isolated fixtures.
1. Inventory entry points, data sources, trust boundaries, storage, subprocesses and outbound connections. Trace untrusted values to HTML, paths, network, SQL and execution sinks.
2. Classify each finding as confirmed, candidate or blocked. Record source location, affected resource, safe reproduction, impact and scope. Redact credentials and identifiers not needed for diagnosis.
3. Verify the behavior in a local harness; fix with context-appropriate escaping, schema validation, least privilege, bounded state, exclusive file creation and explicit failure status. Avoid logging raw API bodies.
4. Keep existing tests and add focused regressions. Pin GitHub Actions to verified official commit SHAs; do not relax workflow permissions. Do not introduce remote script execution.
5. Report residual risks (dependency audit, deployed settings, real APIs, concurrency, CI) separately from verified fixes.

Output: file and boundary, observed behavior, correction, regression evidence, residual uncertainty.
See [review checklist](references/checklist.md) only when doing a full review.
