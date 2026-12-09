# hvtk-lab — Organization Constitution

*Honest "why" and boundary rules shared across all `hvtk-lab` repositories. Changes only via deliberate PR.*

## 1. Core Purpose

> **Build genuinely fun, reliable, free community mods for *Heroes' Vow: Three Kingdoms* with real players — while mastering C# Unity IL2CPP modding, Kotlin Multiplatform / Compose Multiplatform, Rust ↔ Kotlin FFI (`UniFFI`), and Local AI.**

Success means two things together:
1. **Players actually enjoy and trust the mods** (stable, low RAM/CPU overhead, zero save corruption, clear install & fallback).
2. **I deeply own the engineering** — understanding game hooks, event-driven sync, independent memory DBs, and cross-language FFI rather than treating generated code as a black box.

## 2. Boundary Rules

- **Free & Clean**: All mods are 100% free (no paywalls, no gated features). Never redistribute FreeWing game DLLs, 3D models, art, or raw game JSON files. Voluntary donations only.
- **Thin Game Bridge, Rich Local Server**: Keep C# BepInEx plugins minimal (read state, forward events, apply commands, run sync-critical hooks). Keep heavy business logic, persistence, and rich UI outside the Unity process.
- **Respect Player Hardware**: Never block the Unity main thread with network I/O, never corrupt save files, and keep background services lightweight (target `-Xmx128m` on 16 GB machines).
- **Verify Before Shipping**: Every core engine invariant (save/load rewind, campaign isolation, hierarchy capability routing) must have deterministic automated tests before testing in-game.
