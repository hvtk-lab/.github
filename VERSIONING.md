# HVTK Lab versioning

Version each independently released component or product separately.
Tag releases in Git as `vMAJOR.MINOR.PATCH` and never move or reuse a tag.
Omit the `v` prefix in player-facing headings, changelogs, and UI (`1.4.0`, not `v1.4.0`); keep `v` only on Git tags and GitHub tag URLs (`releases/tag/v1.4.0`).

- **Patch** for compatible fixes.
- **Minor** for compatible features and for breaking changes before 1.0.
- **Major** for breaking changes from 1.0 onward.

## Release stages

- **Default (trunk-based):** Cut `vMAJOR.MINOR.PATCH` directly from a reviewed `main` commit. Mark the GitHub Release as a **Pre-release** while verifying, then promote it to **Latest** once verified.
- **Optional pre-release suffixes (`-betaNN`, `-rcNN`):** Reserved for private mod-package test builds (e.g., `game-bridge` Workshop betas) when iterating before a stable release. Count from `01` to `99` per target version.
