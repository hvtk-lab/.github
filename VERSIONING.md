# HVTK Lab versioning

Version each independently released component or product separately.
Tag releases as `vMAJOR.MINOR.PATCH`. Never move or reuse a tag.

- **Patch** for compatible fixes.
- **Minor** for compatible features and for breaking changes before 1.0.
- **Major** for breaking changes from 1.0 onward.

Default release cycle: **Alpha → Beta → Stable**.

| Suffix | Stage |
| --- | --- |
| `-alphaNN` | Testable, scope may change. |
| `-betaNN` | Freeze milestone features. Test and fix bugs only. |
| None | Stable, approved for release. |

Count from 01 to 99 per stage and target version. CI also accepts an optional `-rcNN` before stable.
