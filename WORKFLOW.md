# HVTK Lab — Organization Workflow (Idea → Merged `main`)

*Shared Git, Issue, and PR rules across all HVTK Lab repositories.*

## 1. Issues & Branch Naming
- Track work in **GitHub Issues** in the relevant repository (cross-repo issues for the Hero AI Suite live in `hero-ai-contract`).
- Skip creating an issue for tiny chores (typos, dependency bumps). For shared Hero AI work, link the named OpenSpec change to the issue when the [documentation workflow](DOCUMENTATION.md#pick-the-smallest-workflow) calls for one. Keep detailed tasks and handoff in OpenSpec.
- **Branch name**: `<type>/<issue>-<short-slug>` (e.g. `feat/12-session-sync`, `docs/governance`).
- **Commit message**: Conventional Commit + optional `(#<issue>)`, with required trailers:
  - `Signed-off-by:` via `git commit -s` (DCO sign-off)
  - `Assisted-by: <Model Name>` (when AI assisted)

## 2. Pull Requests & `main` Protection
- `main` is protected on every repo via GitHub Ruleset (`Main Protection`): no deletion, no force-push, PR required, **merge commit only**.
- **One PR = one reviewable slice** (~≤ 400 changed lines excluding generated files/fixtures).
- **PR title**: Write a clear, capitalized imperative sentence suitable for GitHub release notes — **no** conventional-commit prefix (`feat:`, `refactor:`, `build:`) and **no** ticket suffix (`(HVTK-XX)`).
- **PR label (required by callers with `require_changelog_label: true`, including game-companion)**: Apply exactly one release-note category label: `enhancement` (**New**), `change` (**Changed**), `bug` (**Fixed**), or `skip-changelog` (internal maintenance, CI, docs, version pins).
- Every PR fills **What & Why**, **What Could Break?**, and **Verification** from the org PR template.
- For consequential behavior changes, challenge one high-risk assumption before requesting review. Describe the failure in **What Could Break?** and connect it to a test or observation in **Verification**. State any remaining runtime limits.
- Write each paragraph or list item on one source line in PR descriptions. Let GitHub wrap to the reader's screen. Separate paragraphs with blank lines. Use Markdown blocks for tables, quotes and code, or an explicit line break when the layout requires one.
- Agents may commit on feature branches, and push only when explicitly asked. Agents never merge into `main`.

## 3. Design Records (Short ADRs)
- Record durable product architectural decisions in `<product-root>/docs/engineering/adr/NNNN-<slug>.md` (≤ 40 lines: `Context` → `Decision` → `Outcomes`).
- Skip ADRs for localized fixes, refactors, or routine maintenance.

## 4. Repo-Specific Instructions
- Every application repository keeps its own `<repo>/AGENTS.md` describing that repo's stack, build/test commands, and module boundaries.

## 5. Releases
- See [Versioning](VERSIONING.md) for version numbers, tags and release stages.
- **Trunk-based releases**: Keep `main` releasable and cut release tags directly from reviewed `main` commits (no long-lived `dev` branch; cut `hotfix/*` from a release tag only when patching a shipped version).
- **Pre-tag PR label cleanup**: Before cutting a release tag, audit merged PRs since the previous stable tag and re-label superseded, reverted, or dev-only PRs within the same unreleased milestone as `skip-changelog` (and fix misclassified `bug` / `enhancement` / `change` labels).
- **Component vs. player release notes (multi-mod aware)**: Each independently versioned component (`hero-ai-contract`, `hero-ai-server`, and each mod package hosted inside `game-bridge`) publishes its own technical GitHub Release. Player-facing changelogs, Workshop descriptions, screenshots, and known issues are unified **per mod** in `game-companion` (authored in English as SSOT first, then synced across all supported locales).
- **Steam Workshop Change Notes**: Follow `game-companion/docs/CHANGELOG_STANDARD.md` as the single source of truth for BBCode format, fixed sections, length budgets, and version-heading style (no `v` prefix in player-facing headings; link to the full GitHub Release tag URL).
- **Executable Runbook**: Follow `game-companion/docs/RELEASE_RUNBOOK.md` for step-by-step release commands, stale-asset checks, and review prompts.
