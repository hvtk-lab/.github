# Contributing to HVTK Lab

Welcome. This file gets you from clone to first PR. Rules that already
have a canonical home are linked, not repeated.

## 1. Read First (in order)

1. [Constitution](./CONSTITUTION.md) — why the project exists and the
   boundary rules every change must respect.
2. [Workflow](./WORKFLOW.md) — issues, branch naming, PR rules, labels,
   releases.
3. [Documentation](./DOCUMENTATION.md) — where documents live and how
   specs evolve.
4. The target repo's `AGENTS.md` — stack, build/test commands, and module
   boundaries for that repo. This is the canonical source for build
   commands; do not copy them elsewhere.

## 2. Repositories

| Repo | Role |
|---|---|
| `.github` (this repo) | Organization governance, PR template, shared `pr-lint` workflow |
| `hero-ai-contract` | Wire DTOs, golden JSON fixtures, cross-repo design docs, cross-repo issues |
| `hero-ai-server` | Local sidecar: social simulation, memory DB, optional LLM |
| `tweaks` | JSON balance changes for game values, buildings and titles |
| `game-bridge` | Thin BepInEx plugin: read game state, forward events, apply commands |
| `game-companion` | Player guide (all locales) and player-facing application |

## 3. Making a Change

1. Follow [Workflow](./WORKFLOW.md) for issue placement, branches, commits
   and PR requirements. Use the bug or feature form when applicable.
2. Check [Documentation §4](./DOCUMENTATION.md#4-lightweight-specification-workflow)
   for the design and verification requirements that apply to the change.
3. Implement one reviewable slice and run the target repo’s tests.
4. Open a PR using the org template. Include verification evidence, pending
   checks and links to related implementation or spec PRs.
