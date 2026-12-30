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
| What shipped? | Component release and tagged source, [feature map](https://github.com/hvtk-lab/hero-ai-contract/blob/main/openspec/feature-map.md) for the documented release, companion for player material | A release changes behavior. Keep older walkthroughs explicitly versioned. |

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

Before editing, list the expected destinations and why each changes. For a design change, review its impact and meaning as described below. Use the existing proposal, issue or PR for the review. A small correction can stay in the [smallest applicable workflow](#pick-the-smallest-workflow).

### Before editing a design

1. Identify the question, its [owner](#where-to-write), the accepted decisions that constrain it and any choices still open. Flag a proposed reversal for an explicit decision before changing the baseline.
2. Search for the old and new terms, incoming links and examples. Follow the affected references across repositories, including diagrams, requirements and release descriptions. Identify which sources need an edit, a link, consolidation or retirement. Note any apparent conflict that depends on version or scope.
3. Keep one authoritative explanation per question. Preserve useful examples for other audiences and link back to the owner. Move unique evidence before retiring a page and check all incoming references, including anchors.

| Example | Update | Leave alone |
|---|---|---|
| A bridge warning gains a diagnostic | Bridge troubleshooting and its check | Product vision and behavior specs |
| A native observation acquires a new meaning on the wire | Change delta, contract, fixtures, affected readers, design and tests | Unrelated mechanics |
| An agency principle changes how heroes can respond | Vision if intent changes, agency delta, relevant diagrams | Release claims until shipped |
| A release changes a player setting | Tagged feature coverage, affected release and player material | Prior release walkthroughs |

### Before closing a design change

Trace a concrete case through the affected sources. Choose a boundary where two answers could diverge. For example, when someone accepts an offer but execution fails, what can the system report? Compare the explanation, diagram and acceptance scenario. Resolve conflicting claims or identify the open decision and leave the affected work pending. Preserve historical findings and versioned behavior even when the future design differs.

Compare the actual paths with the planned scope and explain any expansion. In verification, name the case, the answer, the sources reconciled or retired and anything deferred. Report [structural checks](#documentation-checks) separately. They can catch a broken link while missing a contradiction.

For shared changes link the issue, proposal or archive, affected capability and companion PRs. Coordinate merges before release. A published spec establishes expectations. Verify delivery separately against code, tests and the tagged package.

## Evidence and writing

Write engineering guidance in English and player content in the target language. Use concrete scenarios for requirements and diagrams for useful flows. Link maintained instructions to stable paths and historical evidence to tags or commits. Keep same-repository links relative. Use repository-qualified links across repos and indicate local paths for unpublished changes.

Distinguish **confirmed**, **inferred** and **unknown**. Give the build, date, scenario, reproduction and evidence limits where available. Keep native identifiers, offsets and tooling with the integration. Retest native changes in game, including reload for persistent effects. Link curated findings or tests. Keep private conversations, untracked dumps and raw game files out of published evidence.

Leave generated files, executable workflows, licenses and historical change records under their own maintenance rules.

## Before creating a permanent page

Prefer an existing section. A proposal for a new page must identify the recurring question, why current pages cannot answer it, who maintains it, the update trigger and its incoming index link. A phase alone does not justify a new page. Follow the [impact review](#before-editing-a-design) when merging or retiring pages.

## Shared Hero AI store

The contract owns the [hero-ai store](https://github.com/hvtk-lab/hero-ai-contract/blob/main/openspec/README.md#connect-the-shared-store). Follow that guide to register the checkout once per machine. Bridge, server and companion each track only `store: hero-ai` in `openspec/config.yaml`. Keep this file to one line. The checker rejects local catalogs and duplicate feature maps in consumers. The contract retains its feature map and strict validation.

## Documentation checks

- Every Markdown file under `docs/architecture/` includes a valid Mermaid diagram showing a relationship, boundary or sequence that helps answer the page's main question. Reviewers check its usefulness.
- Each report in `docs/research/` follows the [research template](templates/research.md) with the seven populated sections in order. Use `README.md` for indexes and reference catalogs. Keep short-lived comparisons with their OpenSpec change. Publish reusable interpretations in research and leave build diagnostics with the integration owner.
- The contract's `openspec/feature-map.md` indexes simulation capabilities. Each row links a current spec, states its delivery scope and cites a tagged implementation and test for shipped behavior. A design entry can reference the design alone. Update this index when guarantees or package contents change. Historical walkthroughs retain their release scope.
- The [shared check](.github/workflows/docs-lint.yml) checks maintained root, docs and OpenSpec Markdown, including local links and anchors. Archived changes retain their original context. Review evidence quality, duplication and release claims manually. The contract caller also runs strict OpenSpec validation.

Run the checker locally with Node 24, pnpm and Chrome. From this repository run `pnpm --dir scripts/docs-lint install --frozen-lockfile --ignore-scripts` and `node scripts/docs-lint/check.mjs ../hero-ai-contract`. Run `openspec validate --all --strict` in the contract checkout.
