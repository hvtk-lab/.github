# HVTK Lab versioning

Version each independently released component or product separately.
Tag releases in Git as `vMAJOR.MINOR.PATCH` and never move or reuse a tag.
Omit the `v` prefix in player-facing headings, changelogs, and UI (`1.4.0`, not `v1.4.0`); keep `v` only on Git tags and GitHub tag URLs (`releases/tag/v1.4.0`).

- **Patch** for compatible fixes.
- **Minor** for compatible features and for breaking changes before 1.0.
- **Major** for breaking changes from 1.0 onward.

For `hero-ai-contract` (internal suite contract compiled from pinned versions by `hero-ai-server` and `game-bridge`), compatibility is judged by JSON wire payloads and Kotlin source usage:

- **Minor** covers wire- and source-compatible additive changes, including new optional defaulted fields on `data class` DTOs even when JVM constructor or `copy` bytecode signatures change.
- **Major** is reserved for wire-breaking or source-breaking changes (removing or renaming fields or enum values, changing wire types, or breaking legacy JSON decoding).

## Release stages

The [contract](https://github.com/hvtk-lab/hero-ai-contract/blob/main/.github/workflows/publish.yml), [server](https://github.com/hvtk-lab/hero-ai-server/blob/main/.github/workflows/publish.yml) and [Workshop](https://github.com/hvtk-lab/game-bridge/blob/main/.github/workflows/workshop-release.yml) workflows check that a tag points into `main` history. Optional `-alphaNN`, `-betaNN` and `-rcNN` suffixes use 01–99 and mark prereleases. Package versions omit the tag prefix.

| Output | On a valid tag after checks |
|---|---|
| Contract and server | Publish a GitHub Release automatically. Unsuffixed tags publish stable releases. |
| Workshop package | Stage a draft, retaining the prerelease flag for suffixed tags. Verify the package before manual publication and Steam upload. |

Follow the [release runbook](https://github.com/hvtk-lab/game-companion/blob/main/docs/RELEASE_RUNBOOK.md) for dependency order and checks.
