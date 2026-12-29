# Documentation ownership

Start with the question that changed. Follow the corresponding row, update that source once and link to it from other audiences. A change can touch several rows. A new page needs a question that no existing page answers and an incoming link.

## Where to write

| Question | Owner | Update when |
|---|---|---|
| What do we value and protect? | [Constitution](CONSTITUTION.md) | A shared principle or boundary changes |
| How do we contribute or release? | [Workflow](WORKFLOW.md) and [Versioning](VERSIONING.md) | Review rules or publication mechanics change |
| How do I use, build and verify this component? | Its README for orientation and `AGENTS.md` for local commands and constraints | Entrypoint, dependency, check or invariant changes |
| Why would players care? | [Product vision](https://github.com/hvtk-lab/hero-ai-contract/blob/main/docs/vision/README.md) | The intended experience changes |
| How do responsibilities and concepts fit? | [Suite architecture](https://github.com/hvtk-lab/hero-ai-contract/blob/main/docs/README.md) | Ownership, interactions or boundaries change |
| What behavior must hold? | `hero-ai-contract/openspec/specs/<capability>/spec.md` | A reviewed delta is synchronized. State whether it covers design or runtime. |
| Why choose this approach? | Change `design.md` for tradeoffs, short ADR for a lasting architectural decision | The decision changes. Link superseding ADRs both ways. |
| How does this work in code? | Implementation and tests, with a maintained technical design for complex mappings or migrations | The implementation or wire shape changes |
| What supports the claim? | Build-specific evidence and procedures in the integration repo, shared interpretation in contract research | A finding changes or a new build alters its scope |
| What shipped? | Component release and tagged source, [feature map](https://github.com/hvtk-lab/hero-ai-contract/blob/main/docs/architecture/feature-map.md) for the documented release, companion for player material | A release changes behavior. Keep older walkthroughs explicitly versioned. |

## Pick the smallest workflow

- **Correction or measurement.** Fix a typo, broken link or evidence within an existing plan in the owning document. For a regression, link the issue and add a reproducer or test. Keep the current requirement if the expected behavior is unchanged.
- **Local work.** A local feature with no shared requirement can use issue acceptance checks, local docs and PR verification. Other products keep their own requirements with their owner.
- **Hero AI shared change.** A new or changed shared capability, behavior or design decision uses one named change in `hero-ai-contract/openspec/`. A cross-repo documentation migration can use the same workflow. Follow the [OpenSpec guide](https://github.com/hvtk-lab/hero-ai-contract/blob/main/openspec/README.md). Keep the issue for the need, priority and review links. Track execution and the next session in the change.
- **Durable decision.** Follow [Workflow §3](WORKFLOW.md#3-design-records-short-adrs). Keep a separate technical design only when future maintainers will need implementation detail after the change closes.

## When an engineering reference earns its place

Shared Hero AI requirements and acceptance scenarios live in OpenSpec. Propose changes in the active delta and link the accepted spec from engineering documents. Keep tradeoffs and rollout steps for the current change in its `design.md`.

- Record a lasting architectural choice in an ADR when a future team might reconsider the alternatives. Explain the constraint, rejected options and consequences.
- Keep a technical design only when maintainers need help tracing an implemented mechanism across code, tests or repositories. Document mappings, failure modes, version limits and verification entry points.
- Update an existing reference first. Link to the owner of a rule, command or observation. Archiving a change never automatically creates an ADR or technical design.

## Review the difference

Before editing, list the expected destinations and why each changes. At review, compare the actual paths with that list across repositories. Explain any expansion. For shared changes link the issue, proposal or archive, affected capability and companion PRs. Coordinate merges before release. A published spec establishes expectations. Verify delivery separately against code, tests and the tagged package.

| Example | Update | Leave alone |
|---|---|---|
| A bridge warning gains a diagnostic | Bridge troubleshooting and its check | Product vision and behavior specs |
| A native observation acquires a new meaning on the wire | Change delta, contract, fixtures, affected readers, design and tests | Unrelated mechanics |
| An agency principle changes how heroes can respond | Vision if intent changes, agency delta, relevant diagrams | Release claims until shipped |
| A release changes a player setting | Tagged feature coverage, affected release and player material | Prior release walkthroughs |

## Evidence and writing

Write engineering guidance in English and player content in the target language. Use concrete scenarios for requirements and diagrams for useful flows. Link maintained instructions to stable paths and historical evidence to tags or commits. Keep same-repository links relative. Use repository-qualified links across repos and indicate local paths for unpublished changes.

Distinguish **confirmed**, **inferred** and **unknown**. Give the build, date, scenario, reproduction and evidence limits where available. Keep native identifiers, offsets and tooling with the integration. Retest native changes in game, including reload for persistent effects. Link curated findings or tests. Keep private conversations, untracked dumps and raw game files out of published evidence.

Before retiring a page, move unique content to its owner, update inbound links and check the destination. Leave generated files, executable workflows, licenses and historical change records under their own maintenance rules.
