# AI Tooling Setup — Global + IRON LINE

This setup separates reusable personal capabilities from project-specific game-development guidance.

## Current status
- Project branch: `dev/v0.21.0-ai-development-skills`
- Project-level AI rules and two lightweight Codex skills are committed in this branch.
- This GitHub integration can edit the repository, but it cannot execute commands on the user's Mac or install software into the user's global Codex directory. Therefore, global installation and local runtime setup remain pending until run in the local development environment.
- No third-party executable, package, browser extension, account integration, or credential was installed by this commit.

## Global Codex setup (run locally)
From a terminal:

```bash
npx skills add vercel-labs/skills --skill find-skills -g -a codex -y
npx skills add shuo4476-ship-it/muse-active-learning --skill muse-active-learning -g -a codex -y
npx skills add larashero3-dotcom/lieflat-less-ai-tone -g -a codex -y
```

After installation, inspect the installed skill directories before using them. The Muse skill is adapted conceptually for Codex; its original global Muse AGENTS routing instructions must not be copied blindly into unrelated agent configuration.

## IRON LINE project setup (run locally from the repository root)
```bash
npx skills add vercel-labs/skills --skill find-skills -a codex -y
npx skills add shuo4476-ship-it/muse-active-learning --skill muse-active-learning -a codex -y
```

This branch already includes project-specific equivalents under `.agents/skills/`; do not create duplicate copies. Use `npx skills check` after setup to inspect recognized skills.

## Research and video tools — staged, not auto-installed

### Agent Reach (recommended research connector)
Upstream: https://github.com/Panniantong/Agent-Reach

Useful for public-source research across supported platforms, including GitHub, Reddit, YouTube, X, Bilibili, and Xiaohongshu. It is a separate local CLI/tooling installation, not merely a Codex prompt skill. Before installation, inspect the current README and installer, then choose only the platforms actually needed. Some sources may require local browser login or additional dependencies. Keep cookies and session state local; never paste them into chat or commit them. Respect platform terms, rate limits, privacy, and copyright.

### Muse XKit (optional X-only alternative)
Upstream: https://github.com/Jonnyhlkw/muse-xkit

This overlaps with Agent Reach on X reading/search. Do not install both initially. Prefer Agent Reach for multi-platform research; consider XKit only if Agent Reach's X coverage proves insufficient. Review its current code and network behavior before use.

### Lieflat Less AI Tone
Upstream: https://github.com/larashero3-dotcom/lieflat-less-ai-tone

The skill's workflow depends on its accompanying scripts and reference files. Install the complete upstream skill package rather than copying only its SKILL.md. Its public repository describes a staged workflow: detect and report first, then wait for user approval before rewriting. Respect its stated licensing terms, especially for commercial writing or product integration.

### Muse Video Prompt Skill
Upstream: https://github.com/masonmosen/muse-video-prompt-skill

This is tailored to Muse's built-in video-generation workflow, not a generic Codex video-generation integration. Keep it out of the default Codex installation unless the user has the relevant Muse video capability and explicitly wants that workflow.

### Remotion
Upstream: https://github.com/remotion-dev/remotion

Use as a separate video-production project/toolchain, not as a dependency of the IRON LINE game. Start a separate project with `npx create-video@latest` when needed. Review the current license before commercial use; Remotion has eligibility-based free and company-license terms.

## Safety and acceptance checklist
- Confirm the exact Codex installation scope (global vs project).
- Read skill files and inspect scripts before execution.
- Review package lifecycle scripts and transitive dependencies.
- Do not install browser extensions or configure account cookies automatically.
- Do not enable posting, messaging, account mutation, or write scopes for research connectors.
- Test one low-risk public read operation per enabled source.
- Record exact versions and test outcomes only after successful verification.
