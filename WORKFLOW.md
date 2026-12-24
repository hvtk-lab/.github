# HVTK Lab — Organization Workflow (Idea → Merged `main`)

*Shared Git, Issue, and PR rules across all HVTK Lab repositories.*

## 1. Issues & Branch Naming
- Track work in **GitHub Issues** in the relevant repository (cross-repo issues for the Hero AI Suite live in `hero-ai-contract`).
- Skip creating an issue for tiny chores (typos, dependency bumps).
- **Branch name**: `<type>/<issue>-<short-slug>` (e.g. `feat/12-session-sync`, `docs/governance`).
- **Commit message**: Conventional Commit + optional `(#<issue>)`, with required trailers:
  - `Signed-off-by:` via `git commit -s` (DCO sign-off)
  - `Assisted-by: <Model Name>` (when AI assisted)

## 2. Pull Requests & `main` Protection
- `main` is protected on every repo via GitHub Ruleset (`Main Protection`): no deletion, no force-push, PR required, **merge commit only**.
- **One PR = one reviewable slice** (~≤ 400 changed lines excluding generated files/fixtures).
- **PR title**: Write a clear, capitalized imperative sentence suitable for GitHub release notes — **no** conventional-commit prefix (`feat:`, `refactor:`, `build:`) and **no** ticket suffix (`(HVTK-XX)`).
- **PR label (required when `.github/release.yml` is present)**: Apply exactly one release-note category label: `enhancement` (**New**), `change` (**Changed**), `bug` (**Fixed**), or `skip-changelog` (internal maintenance, CI, docs, version pins).
- Every PR fills **What & Why**, **What Could Break?**, and **Verification** from the org PR template.
- Write each paragraph or list item on one source line in PR descriptions. Let GitHub wrap to the reader's screen. Separate paragraphs with blank lines. Use Markdown blocks for tables, quotes and code, or an explicit line break when the layout requires one.
- Agents may commit on feature branches, and push only when explicitly asked. Agents never merge into `main`.

## 3. Design Records (Short ADRs)
- Record durable product architectural decisions in `<product-root>/docs/engineering/adr/NNNN-<slug>.md` (≤ 40 lines: `Context` → `Decision` → `Outcomes`).
- Skip ADRs for localized fixes, refactors, or routine maintenance.

## 4. Repo-Specific Instructions
- Every repository keeps its own `<repo>/AGENTS.md` describing that repo's stack, build/test commands, and module boundaries.

## 5. Releases
- See [Versioning](VERSIONING.md) for version numbers, tags and release stages.
- **Pre-release policy**: For `hero-ai-server` and `hero-ai-contract`, tag `vX.Y.Z` directly as a GitHub **Pre-release** while testing and promote it to Latest Release once verified (no `-betaXX` suffix). Reserve `-betaXX` pre-release tags for `game-bridge` only (when iterating on private `[Beta]` Workshop builds).
- **Steam Workshop Change Notes**: Use Steam BBCode (`[b]`, `[list]`, `[*]`) with real newlines (never literal `\n` in VDF), keeping player-facing changelogs concise (3–5 highlights) with a link to the full GitHub Release notes.
