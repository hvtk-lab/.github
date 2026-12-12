# HVTK Lab versioning

Version each independently released component or product separately.
Tag releases as `vMAJOR.MINOR.PATCH`. Never move or reuse a tag.

- **Patch** for compatible fixes.
- **Minor** for compatible features and for breaking changes before 1.0.
- **Major** for breaking changes from 1.0 onward.

| Suffix | Stage |
| --- | --- |
| `-alphaNN` | Testable, scope may change. |
| `-betaNN` | Feature complete, focus on fixes. |
| `-rcNN` | Ready to ship pending final checks. Fix only release blockers. |
| None | Stable, approved for release. |

Count from 01 to 99 per stage and target version. Keep product-specific checks in the owning repository.
