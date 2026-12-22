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
| `hero-ai-dashboard` | On-demand desktop/web UI for memories and suggestions |
| `game-bridge` | Thin BepInEx plugin: read game state, forward events, apply commands |
| `game-companion` | Player guide (all locales) and player-facing application |

## 3. Making a Change

1. **Issue first** (except tiny chores). Cross-repo issues for the Hero AI
   Suite live in `hero-ai-contract`. Use the feature/bug issue forms and
   pick the size class — it determines how much design documentation is
   required ([Documentation §4](./DOCUMENTATION.md#4-lightweight-specification-workflow)).
2. **Branch** from `main` using the naming rule in WORKFLOW §1. Agents
   may commit on feature branches and push only when explicitly asked;
   nobody merges into `main` directly.
3. **Implement one reviewable slice** (WORKFLOW §2: ~≤ 400 changed lines
   excluding generated files/fixtures). Conventional Commits with the
   required `Signed-off-by:` trailer (`git commit -s`) and
   `Assisted-by:` when AI-assisted.
4. **Verify.** Run the repo's tests from its `AGENTS.md`. For changes
   touching native game behavior, follow the runtime verification
   protocol in `game-bridge/docs/native/relationship-verification.md` —
   automated tests passing is not evidence that the game applied a change.
5. **Open the PR** from the org template: release-note-ready title, one
   release label (`enhancement`, `change`, `bug`, or `skip-changelog`),
   and honest **What & Why / What Could Break? / Verification** sections,
   including any check still pending.
6. If the change alters required behavior, update the canonical spec in
   `hero-ai-contract/docs/specs/` in the same PR.
