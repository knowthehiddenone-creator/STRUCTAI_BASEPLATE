# codes/ — reference data that exists, clause logic that doesn't

What's real: section property tables, steel/concrete/anchor material grade
tables, and load-combination factor tables, migrated to
`frontend/js/data/`. These act as the closest thing to a "clause database"
in the current app.

What's referenced only as text (not executable logic): AISC DG1 Eq.2.1,
Eq.2.6; IS 800:2007 Cl.7.4.1, Cl.7.4.3; IS 456:2000 Cl.34.4; AISC 360-22
J8.1; ACI 318-19 Ch.17 (§17.5.1, 17.5.2, 17.5.4, 17.5.5, 17.7.1, 17.7.2,
17.7.4, 17.8.3), §26.2. These clause numbers appear as labels in the report
template (`reports/generators/text-report-generator.js`) and in the anchor
checklist (`frontend/js/components/anchor-checks.js`) — several of the
ACI 318-19 checks are hardcoded, not computed (see repo-root README →
Audit Finding #2).

Not present at all, in any form: ASCE 7-16, ASCE 7-22, AWS D1.1, IS 875,
IS 1893, IS 816, IS 9595. These are listed in the app's meta description
but have zero corresponding code, data, or clause text in the source.

`american/`, `indian/`, and `clause_database/` subfolders are reserved
structure for real, code-specific implementations.
