---
name: ci-repair
description: Diagnose failing GitHub Actions checks for this repository using job evidence, reproduce code failures locally, and make targeted verified repairs.
---

# CI repair

Reference: [OpenAI gh-fix-ci](https://github.com/openai/skills/blob/main/skills/.curated/gh-fix-ci/SKILL.md). This repository-specific workflow is an original adaptation, not an installation of the upstream plugin.

1. Resolve the current PR and exact head SHA. Inspect failed Actions run IDs, job IDs, runner assignment, steps, annotations and logs. Use GitHub connector or authenticated gh CLI.
2. If runner_id is 0, runner name is absent, steps are empty and log download returns BlobNotFound, classify the evidence as pre-execution failure. Do not claim a Python test ran. Check workflow state, GitHub status, Actions policy and account restrictions. Escalate to GitHub Support if account restrictions cannot be read. Never assume a billing issue or add a payment method.
3. For an actionable code failure, reproduce the specific issue before changing the smallest relevant code and add a regression test. Preserve main and work on a branch. Do not download and execute arbitrary third-party skills.
4. Offline regression (Python standard library only): `python -m py_compile main.py` then `python -m unittest discover -s tests -v`. Run against the exact checked-out commit. If only a subset was available, label it as isolated testing.
5. Verify the latest commit checks after a fix. Do not suppress failures, remove checks, mark them green manually, merge unverified changes, or confuse Codex review with CI execution.
6. If CI cannot start, record the run and job URLs plus evidence and stop repeated speculative workflow rewrites. Follow [GitHub troubleshooting](https://docs.github.com/en/actions/how-tos/troubleshoot-workflows) and [billing lock guidance](https://docs.github.com/en/billing/how-tos/troubleshooting/locked-account).

Current known incident: run 48926204964, jobs 150477197975 and 150477197991 on 2026-12-12, both failed before runner assignment; logs unavailable. This is not proof of a billing lock. No resolution is recorded until actual checks pass.
