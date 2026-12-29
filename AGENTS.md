# Organization documentation and GitHub defaults

Read [Constitution](CONSTITUTION.md), [Workflow](WORKFLOW.md) and [Documentation ownership](DOCUMENTATION.md). This repository owns governance, community defaults and reusable PR lint. The organization landing page is [profile/README.md](profile/README.md).

- For Hero AI work use the sibling `hero-ai-contract/openspec/README.md` and run `openspec list` there. Keep this checkout free of a second change catalog.
- Compare [the PR template](PULL_REQUEST_TEMPLATE.md) headings with [PR lint](.github/workflows/pr-lint.yml). Check each consumer's `require_changelog_label` input before changing label guidance. The release category files are separate from the lint callers.
- For [bug](.github/ISSUE_TEMPLATE/bug.yml) and [feature](.github/ISSUE_TEMPLATE/feature.yml) forms, parse YAML, check unique field IDs and verify required fields match the contributor guidance.
- Run `git diff --check` and check links. This repository has no application build. Changes to the constitution go through deliberate PR review.
