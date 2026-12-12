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
- `main` is protected on every repo via GitHub Ruleset (`Main Protection`): no deletion, no force-push, PR required, **squash-merge only**, linear history.
- **One PR = one reviewable slice** (~≤ 400 changed lines excluding generated files/fixtures).
- Every PR fills **What & Why**, **What Could Break?**, and **Verification** from the org PR template.
- Agents may commit on feature branches, and push only when explicitly asked. Agents never merge into `main`.

## 3. Design Records (Short ADRs)
- Record durable product architectural decisions in `<product-root>/docs/engineering/adr/NNNN-<slug>.md` (≤ 40 lines: `Context` → `Decision` → `Outcomes`).
- Skip ADRs for localized fixes, refactors, or routine maintenance.

## 4. Repo-Specific Instructions
- Every repository keeps its own `<repo>/AGENTS.md` describing that repo's stack, build/test commands, and module boundaries.

## 5. Releases
Follow the [release policy](VERSIONING.md) to choose a target version, check readiness and decide when to distribute a build.
