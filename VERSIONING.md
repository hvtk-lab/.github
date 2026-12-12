# Heroes Have Souls release policy

## Which version changes?

| Repository | Version covers | When to tag |
| --- | --- | --- |
| hero-ai-contract | Maven artifacts and matching fixtures | A consumer needs a new contract build |
| hero-ai-server | Server distribution | A server fix or feature is ready for integration |
| game-bridge | One Heroes Have Souls Workshop ZIP including Bridge and Social UI | A new player-facing bundle is ready to test or ship |

Each line advances independently. A Linear wave groups work. Its number has no effect on versions.
For example, Workshop `v0.2.0-alpha01` targeted 0.2.0 and bundled Server 0.1.0.
A subsequent alpha can pin Server 0.1.1 and retain Contract 0.1.0.
Publishing Server alone leaves installed Workshop copies unchanged.

Use [release/inputs.json](https://github.com/hvtk-lab/game-bridge/blob/main/release/inputs.json)
at the **tagged commit** for the exact versions, commits and checksums. Check protocol and fixture
compatibility before changing a pin. Use the Workshop tag to identify a bundle in bug reports.
Individual DLL metadata may differ.

## Choose a tag

Use `vMAJOR.MINOR.PATCH` with an optional lowercase `-alphaNN`, `-betaNN` or `-rcNN`.
Use 01 through 99 per stage and target. Increment for each replacement build and restart
at 01 when changing stage. Never move or reuse a tag.

- Compatible fixes to a released version bump patch. Compatible features bump minor and reset patch.
- Before 1.0, incompatible changes bump minor. Document migration and affected consumers.
- Declare 1.0 when the supported compatibility surface is explicit. Breaking changes thereafter bump major.
- While testing a target, keep its base number. A fix to alpha01 becomes alpha02 if still in alpha.

## Workshop promotion checklist

Record scope, target, tested ZIP digest, environment and remaining blockers in Linear.
The release owner checks these gates before tagging. CI checks tag syntax and artifacts.
It cannot determine gameplay readiness.

| Example | Required evidence |
| --- | --- |
| `v0.2.0-alpha01` | A testable slice with named gaps and a focused test plan. Scope may change. |
| `v0.2.0-beta01` | Scope complete. Pass the smoke checks below. Freeze features and focus on fixes. |
| `v0.2.0-rc01` | Pass private Workshop install, update and removal checks. Resolve release blockers. Only blocker fixes qualify for another RC. |
| `v0.2.0` | Owner accepts the RC. Tag the accepted source, verify the final ZIP and provenance, repeat the smoke checks and approve distribution separately. |

For 0.2.0, smoke-test the packaged runtime on Windows without a separately installed Java.
Check automatic server startup and shutdown, campaign sync, F10 access and shortcut conflicts.
On the Lỗ Hưng save, search Lo Tuc, confirm the sworn relationship and compare all four
native scores at the same instant. Check journal filters and all six UI languages.

With explicit Steam approval, subscribe privately on a clean setup with documented prerequisites,
upgrade from the previous test build, then unsubscribe and restart. Check for duplicate plugins,
orphan processes, save integrity and retained user data. Record any manual steps.

## Distribution

Contract and Server publish automatically on valid release tags after checks pass.
Workshop creates a GitHub **draft** even for stable tags. The prerelease flag describes maturity.
Draft status controls visibility. Publishing a GitHub release and uploading to Steam are separate decisions.
