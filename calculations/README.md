# calculations/

- `shared/baseplate-design.js` — ✅ real, the single formula engine used by
  both the browser app and the report generator.
- `american/`, `indian/`, `validation/` — reserved. The current engine does
  not actually branch its formulas by design code (see repo-root README →
  Audit Finding #3), so there is no genuine "American calculations" vs.
  "Indian calculations" split to migrate today.
