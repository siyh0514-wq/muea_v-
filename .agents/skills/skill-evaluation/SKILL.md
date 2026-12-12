---
name: skill-evaluation
description: "Create or update reusable Agent Skills with explicit triggers, optional reference files, test cases, provenance and evidence-based evaluation."
---

# Skill quality and release gate

1. Define intended task, non-trigger examples, inputs, outputs, permissions, safe failure path and reproducible verification. Keep SKILL.md focused; put lengthy criteria in references.
2. Use a matching directory/name and a short description with concrete trigger terms. Check the official [Agent Skills specification](https://agentskills.io/specification) and relevant host requirements. Do not assume that one client's extension fields work in every client.
3. Read relevant upstream source and license, record URL and revision, then author only the needed original behavior. Do not import an entire repository or unknown executable as a shortcut. Popularity is not proof of quality or security.
4. Run structural checks and scenario evaluations. Use positive and negative trigger examples, factual accuracy, missing-input handling, safety and actual artifact output. For model-run evaluation compare with/without skill only if such runs really happened.
5. Mark unexecuted scenarios as pending. Publish only after licensing, installation and host compatibility are verified.

Use [eval cases](evals/cases.json) as fixtures; do not report them as completed model evaluations.
