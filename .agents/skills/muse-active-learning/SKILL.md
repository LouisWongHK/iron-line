---
name: muse-active-learning
description: Use when a task is blocked, a result fails acceptance, or the current approach appears unsuitable. Research alternatives, seek approval before new dependencies or permissions, validate the selected method, and record verified lessons.
---

# Active Learning (Codex adaptation)

1. Diagnose the actual failure and inspect this repository's code, tests, documentation, and history before searching externally.
2. Search existing project notes and skills before looking for a new solution.
3. If needed, research the most relevant official documentation or maintained GitHub project. Remove credentials, personal information, private paths, and internal URLs from all external queries.
4. Verify source reputation, maintenance, license, compatibility, dependencies, install scripts, network behavior, and required permissions.
5. Recommend one best-fit approach and state its limitations. Ask the user before adding dependencies, installing tools, granting permissions, or using paid services.
6. After approval, implement the smallest safe change and test it against the user's acceptance criteria. Report exactly what was and was not tested.
7. Record a lesson only after it has been verified. Include the problem, root cause, chosen solution, evidence, limitations, and date in the relevant project documentation. Do not store secrets or personal data.
8. Do not claim that the agent autonomously learns model weights. This workflow improves reusable project instructions and methods; it does not retrain the underlying model.

## Promotion to a dedicated skill
Suggest extracting a repeated method into a new skill only after it has been successfully reused at least five times and improved at least twice. Ask before creating or routing a new skill.
