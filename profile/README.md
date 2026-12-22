# HVTK Lab

Fan-made tools, mods, and engineering experiments for ***Heroes' Vow: Three Kingdoms***.

> **Disclaimer**: Independent community project. Not affiliated with, endorsed by, or sponsored by FreeWing. All mods are 100% free and distribute zero copyrighted game assets or binaries.

## Projects

### Hero AI Suite (Social, Memory & Advisor Mind)
- [`hero-ai-contract`](https://github.com/hvtk-lab/hero-ai-contract) — Kotlin Multiplatform wire DTOs, golden JSON fixtures, and Hero AI architecture docs.
- [`hero-ai-server`](https://github.com/hvtk-lab/hero-ai-server) — Local Kotlin (`Ktor` + `Room 3` `@Fts5` + optional Rust `UniFFI`) sidecar running hero social simulation, mind/suggestions, and independent SQLite memory DB.
- [`hero-ai-dashboard`](https://github.com/hvtk-lab/hero-ai-dashboard) — On-demand Compose Multiplatform (Desktop/Web) UI for inspecting hero memories, hierarchy chain, and suggestions.

### Game Bridge & Standalone Mods
- [`game-bridge`](https://github.com/hvtk-lab/game-bridge) — Thin C# BepInEx 6 (IL2CPP / Harmony) plugin forwarding game events and applying commands.
- [`tweaks`](https://github.com/hvtk-lab/tweaks) — Standalone pure-JSON balance tweaks (`GameValue`, `Ci_Building`, `HeroTitle`).

## Organization Governance
- [Constitution](../CONSTITUTION.md) — Why HVTK Lab exists and non-negotiable boundary rules.
- [Workflow](../WORKFLOW.md) — GitHub Issues, PR slicing, protected `main`, and verification rules.
- [Documentation](../DOCUMENTATION.md) — Document ownership, types, and the lightweight specification workflow.
- [Contributing](../CONTRIBUTING.md) — Onboarding: from first clone to first PR.
- [Versioning](../VERSIONING.md) — Version numbers, compatibility, and release policy.
