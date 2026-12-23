# HVTK Lab — Documentation Conventions

*Who owns which document, what question each type answers, and how specs
evolve. Process rules (branches, PRs, releases) stay in [WORKFLOW.md](./WORKFLOW.md);
this file owns documentation structure and writing conventions only.*

## 1. Ownership Map

| Question | Lives in |
|---|---|
| Why does HVTK Lab exist; what are the non-negotiable boundaries? | [`CONSTITUTION.md`](./CONSTITUTION.md) (this repo) |
| How do issues, branches, PRs and releases work? | [`WORKFLOW.md`](./WORKFLOW.md) (this repo) |
| Versioning and compatibility policy? | [`VERSIONING.md`](./VERSIONING.md) (this repo) |
| How is documentation organized and written? | [`DOCUMENTATION.md`](./DOCUMENTATION.md) (this repo) |
| How do I play and configure the mods? | Player guide in `game-companion` |
| What must an agent know before editing a repo? | `<repo>/AGENTS.md` |
| How is the Hero AI system structured end-to-end? | `hero-ai-contract/docs/architecture/` |
| What must the system do (canonical behavior)? | `hero-ai-contract/docs/specs/` (created when a spec is first needed) |
| What did we discover about the native game? | `hero-ai-contract/docs/research/` for cross-repo findings; `<repo>/docs/` near the implementation for repo-specific runtime material |
| Why was one technical decision made? | `hero-ai-contract/docs/engineering/adr/` (rule in WORKFLOW §3) |
| How is a subsystem implemented? | `hero-ai-contract/docs/engineering/technical-designs/` |
| What are we building now / next? | GitHub Issues (cross-repo in `hero-ai-contract`) |

One canonical source per fact. Other documents link to it instead of
copying it; summaries are allowed only when they add context, not rules.

## 2. Document Types

Each type answers exactly one question:

| Type | Question | Typical home |
|---|---|---|
| Vision | Why build this? Where is it going? | `hero-ai-contract/docs/vision/` |
| Architecture | How is the system organized? | `hero-ai-contract/docs/architecture/` |
| Spec | How must the system behave? | `hero-ai-contract/docs/specs/` |
| Research | What did we discover? What is still unknown? | `hero-ai-contract/docs/research/native-social/` |
| ADR | Why was this solution chosen? | `docs/engineering/adr/` (≤ 40 lines, WORKFLOW §3) |
| Technical Design | How will this be implemented? | `docs/engineering/technical-designs/` |
| Issue | What needs to be done, and how will we know it is done? | GitHub Issues |
| PR | What changed, what could break, how was it verified? | PR description (org template) |

## 3. Writing Conventions

- **English** for engineering and governance docs. Player guides and other
  localized content use their target language.
- Specs prefer Given/When/Then scenarios and edge cases over prose.
- Research separates **Confirmed**, **Inferred**, and **Unknown**, and
  records the evidence source (game build, save, log, dump, PR) for
  confirmed claims. Verdicts superseded by later evidence are corrected
  in place, not preserved as parallel truths.
- Architecture pages use Mermaid for data flow and state machines.
- Never create placeholder documents. A document is created when it has
  real content; the target structure can list future homes without
  creating empty files.
- Do not require a design document for every bug fix. Scale ceremony to
  the size classes in §4.

### Evidence and audience

Keep cross-repo research about observable behavior, its scope and implications.
The integration repo owns native identifiers, offsets, binding maps, diagnostic
procedures and dated investigations. Link to those records from product research.
Keep code names that change with a game build out of shared specifications.

For a finding, state what was observed, how to reproduce it and where the
evidence lives. Cite a test, PR, commit or tracked report. Give the game build
when known, date and relevant scenario. Mark missing evidence and limits.
Use a commit link for historical evidence and a maintained page for instructions.
Private chats, agent sessions, temporary branches and untracked files cannot
serve as references. Keep task lists and rollout progress in the issue.

## 4. Lightweight Specification Workflow

Use the issue to propose behavior and track tasks. Verify the implementation
against the acceptance criteria before release.

| Work size | Required |
|---|---|
| Tiny chore | PR only (WORKFLOW §1) |
| Bug fix | Issue + regression verification + PR |
| Small feature | Issue with acceptance criteria + PR |
| Large feature | Issue + Spec + Technical Design + PRs |

Apply each relevant condition independently of size.

- **Durable architectural decision** — record a short ADR per WORKFLOW §3.
- **Native game integration** — document research evidence and verify in
  game. Record the build, save context, expected outcome and actual behavior
  before and after the change. For persistent changes, check save and reload.
- **Cross-repo work** — link all related PRs to the same issue.
- **Changed requirements** — update the canonical spec with the implementation
  when both live in the same repo. Otherwise, link a companion spec PR and
  merge both before release. Hero AI specs live in `hero-ai-contract/docs/specs/`.

## 5. Keeping documentation current

The change author checks the affected documents during PR review. Reviewers
verify the links and evidence alongside the code. If no documented behavior
changes, the existing PR description is enough.

| Change | Update |
|---|---|
| Requirements or visible behavior | Canonical spec per §4. Update the Feature Map and affected player guides for release. |
| Durable decision changes | Add a superseding ADR and link it from the previous decision. |
| Implementation or wire semantics change | Owning technical design, examples and affected onboarding links. |
| Native build or binding changes | Integration binding map and relevant verification cases. Flag findings outside the verified build scope. |
| New evidence changes a conclusion | Update the finding and cite dated evidence. Retain the scope of the historical run. |
| Tasks, rollout or verification progress | Linked issue or PR. Record a completed investigation only when it aids future diagnosis. |

When moving a page, update incoming links in the affected repos and verify
that the destination exists before dropping the old guidance.
