# HVTK Lab

Fan-made mods, player guides, and companion tools for ***Heroes' Vow: Three Kingdoms***.

> **Disclaimer**: Independent community project. Not affiliated with, endorsed by, or sponsored by FreeWing. All mods are 100% free and distribute zero copyrighted game assets or binaries.

## Featured Mod — Heroes Have Souls

- **[Steam Workshop](https://steamcommunity.com/sharedfiles/filedetails/?id=3855394991)** — Autonomous officer visits, conflicts, battlefield bonds, proposals (confession, marriage, sworn siblings), love rivals, and an in-game Social Journal (**Alt+U** / **F10** in TKManager).
- **[Player Guide](https://hvtk-lab.github.io/game-companion/)** — Static multilingual guide covering rules, thresholds, screenshots, settings, and technical source links.
- **Languages:** English · 简体中文 · 繁體中文 · 日本語 · 한국어 · Tiếng Việt

## Repositories

### Heroes Have Souls
- [`game-bridge`](https://github.com/hvtk-lab/game-bridge) — Single-entrypoint C# BepInEx 6 (IL2CPP / Harmony) plugin, sidecar host, and thin in-game Social UI (`Alt+U` / `F10`).
- [`hero-ai-server`](https://github.com/hvtk-lab/hero-ai-server) — Local Kotlin (`Ktor` + `Room 3` `@Fts5`) sidecar running the social simulation engine and SQLite memory DB.
- [`hero-ai-contract`](https://github.com/hvtk-lab/hero-ai-contract) — Pure Kotlin Multiplatform wire DTOs, golden JSON fixtures, and the shared [OpenSpec workflow](https://github.com/hvtk-lab/hero-ai-contract/blob/main/openspec/README.md).
- [`game-companion`](https://github.com/hvtk-lab/game-companion) — Multilingual static player guide (GitHub Pages), Steam Workshop descriptions/changelogs/raw screenshots/cover art, and Compose Multiplatform companion dashboard.

### Standalone Mods
- [`tweaks`](https://github.com/hvtk-lab/tweaks) — Standalone pure-JSON balance tweaks (`GameValue`, `Ci_Building`, `HeroTitle`).

## Organization Governance
- [Constitution](../CONSTITUTION.md) — Why HVTK Lab exists and non-negotiable boundary rules.
- [Workflow](../WORKFLOW.md) — GitHub Issues, PR slicing, protected `main`, and release rules.
- [Documentation](../DOCUMENTATION.md) — Where to write and when to use OpenSpec.
- [Contributing](../CONTRIBUTING.md) — Onboarding: from first clone to first PR.
- [Versioning](../VERSIONING.md) — Semantic version tags and release stages.
