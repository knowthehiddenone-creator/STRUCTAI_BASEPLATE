# Migration Report

Source: single file `index.html` (2,624 lines, 135,609 bytes), commit as
uploaded. Target: this repository.

## Method

1. Read the entire file; catalogued every top-level `const`/`function`
   declaration with its source line range (46 top-level declarations).
2. Checked for inline HTML event handlers (`onclick`/`onchange`/`oninput`)
   that depend on global scope — found 50, which determined the
   classic-scripts decision (see `ARCHITECTURE.md`).
3. Split the file along its existing logical boundaries (the original
   author already grouped related code with `// ====` banner comments —
   those groupings became the new files).
4. Extracted each block **verbatim** by exact line range (`sed -n`), so no
   retyping/transcription errors could occur in equations or clause text.
5. Added a provenance header comment to each new file citing the exact
   original line range.
6. The one exception to "pure extraction": deduplicated the
   bearing/plate-thickness formula block that had been typed twice
   (`runCalculations()` and `generateReport()`) into one shared function.
   Verified with a regression test (see below) before treating this as done.

## Moved functions (source line → new file)

| Function / const | Source lines | New location |
|---|---|---|
| `state` | 626-679 | `frontend/js/state/app-state.js` |
| `IS_SECTIONS`, `AISC_SECTIONS` | 680-716 | `frontend/js/data/sections-database.js` |
| `LOAD_COMBOS` | 717-743 | `frontend/js/data/load-combinations.js` |
| `STEEL_GRADES_IS/AISC`, `CONCRETE_IS/ACI`, `ANCHOR_GRADES_IS/AISC` | 744-779 | `frontend/js/data/material-grades.js` |
| `STEPS` *(relocated, see ARCHITECTURE.md)* | 780-791 | `frontend/js/components/wizard-controller.js` |
| `initThree`, `animateThree` | 793-926 | `frontend/js/components/three-viz.js` |
| `initLandingAnimations`, `animateCounter`, `openApp`, `backToLanding`, `scrollToFeatures` | 927-1004 | `frontend/js/components/landing-animations.js` |
| `initApp`, `buildProgress`, `buildSidebar`, `goToStep`, `nextStep`, `prevStep`, `renderStep`, `stepCard` | 1005-1112 | `frontend/js/components/wizard-controller.js` |
| `renderStep1` | 1113-1181 | `frontend/js/pages/step1-code-project.js` |
| `onCodeChange`, `updateCodeUnitLabel`, `setUnits` | 1182-1227 | `frontend/js/forms/code-and-units.js` |
| `renderStep2`, `extractParams` ⚠ | 1228-1306 | `frontend/js/pages/step2-nl-input.js` |
| `renderStep3` | 1307-1401 | `frontend/js/pages/step3-materials.js` |
| `switchMaterialTab`, `onColGradeChange`, `onPlateGradeChange`, `onConcGradeChange` | 1402-1439 | `frontend/js/forms/material-handlers.js` |
| `renderStep4` | 1440-1575 | `frontend/js/pages/step4-geometry.js` |
| `toggleSectionLock`, `onColTypeChange`, `onSectionChange`, `confirmSectionOverride`, `applySectionProps`, `onDimEdit`, `validatePlateN`, `validatePlateB`, `validateTp`, `validatePedestal`, `overridePlateSize` | 1576-1657 | `frontend/js/forms/section-geometry-handlers.js` |
| `renderStep5` | 1658-1745 | `frontend/js/pages/step5-loads.js` |
| `onPInput`, `selectCombo`, `updateCombos` | 1746-1773 | `frontend/js/forms/load-handlers.js` |
| `renderStep6` | 1774-1861 | `frontend/js/pages/step6-anchors.js` |
| `onAnchorGradeChange` | 1862-1869 | `frontend/js/forms/anchor-handlers.js` |
| `renderStep7` | 1870-1985 | `frontend/js/pages/step7-bearing.js` |
| `renderStep8` | 1986-2070 | `frontend/js/pages/step8-plate.js` |
| `renderStep9` | 2071-2178 | `frontend/js/pages/step9-anchor-check.js` |
| `buildAnchorChecks` ⚠ | 2179-2219 | `frontend/js/components/anchor-checks.js` |
| `renderStep10` | 2220-2362 | `frontend/js/pages/step10-summary.js` |
| `runCalculations` *(deduplicated)* | 2363-2397 | `calculations/shared/baseplate-design.js` + `frontend/js/calculations/baseplate-design.js` |
| `updateRightPanel`, `updateQuickInfo` | 2398-2491 | `frontend/js/components/right-panel.js` |
| `openModal`, `closeModal` | 2492-2501 | `frontend/js/components/modals.js` |
| `generateReport` *(deduplicated)* | 2502-2604 | `reports/generators/text-report-generator.js` |
| `showInlineWarn` | 2609-2612 | `frontend/js/utils/helpers.js` |
| `DOMContentLoaded` bootstrap | 2617-2620 | `frontend/js/main.js` |
| Tailwind config | 26-61 | `frontend/js/config/tailwind-config.js` |
| `<style>` block | 63-248 | `frontend/css/styles.css` |
| Body markup | 250-621 | `frontend/html/_body.html` |

⚠ = flagged in README.md Audit Findings; preserved exactly as-is.

## Dependency mapping

- Every `pages/step*.js` and `forms/*.js` file depends on `state/app-state.js`
  (read/write) and, for rendering, the DOM (`document.getElementById`, etc.)
  and `data/*.js` lookup tables.
- `right-panel.js` depends on `calculations/baseplate-design.js`
  (`runCalculations()`), which depends on `calculations/shared/baseplate-design.js`
  and `data/material-grades.js` (`ANCHOR_GRADES_*`).
- `reports/generators/text-report-generator.js` depends on the same shared
  calc module, `state/app-state.js`, and `components/modals.js` (`openModal`).
- `components/wizard-controller.js` depends on every `pages/step*.js`
  (`renderStep()` dispatches to `renderStep1..10`).
- No circular references were found — the original file's linear structure
  (data → render helpers → step renderers → calc → report) has no back-edges,
  and the split preserves that.

## Files requiring manual review

1. `frontend/js/pages/step2-nl-input.js` — `extractParams()` is a hardcoded
   demo stub, not a working AI feature. If genuine LLM-backed extraction is
   wanted, this needs real (new) implementation work, not refactoring.
2. `frontend/js/components/anchor-checks.js` — 6 of 12 rendered ACI 318-19
   checks are hardcoded `pass: true` with fixed cosmetic percentages, not
   computed from actual inputs. Needs engineering implementation if these
   are meant to be real checks.
3. `calculations/shared/baseplate-design.js` — does not vary its formulas by
   design code (`IS800` vs `AISC_LRFD`/`AISC_ASD`) despite the UI implying
   full multi-code support. Needs a PE decision on whether/how to implement
   code-specific formula paths.
4. `frontend/js/forms/code-and-units.js` — `setUnits()` is cosmetic only; no
   unit conversion exists. Needs real conversion logic if the SI/US toggle
   is meant to affect displayed or stored values.
5. `frontend/index.html` markup still relies on inline event-handler
   attributes throughout `frontend/html/_body.html` and template strings in
   `pages/*.js`. Recommended (not performed, to avoid regression risk):
   migrate to `addEventListener` + ES modules in a dedicated follow-up PR
   with its own test pass.

## Verification performed

- `node --check` on every extracted `.js` file — all pass.
- Cross-file scan confirming no duplicate top-level `const`/`function`
  identifiers across split files.
- Cross-file scan confirming every function referenced by an inline
  `onclick`/`onchange`/`oninput` handler in the markup and in every
  `pages/*.js` template string has a definition somewhere in the split
  files — all 23 referenced functions resolved.
- `tests/regression/baseplate-design.test.js`: 5/5 fixture cases produce
  numerically identical output between the original inline formulas and the
  refactored shared function.
- Diffed `frontend/css/styles.css` content against source lines 63-248 —
  identical except for the added header comment.

## Requirements files

- `package.json` — no runtime dependencies (static app, no build step).
  Included for consistency with the requested structure and to host a
  `test` script.
- `requirements.txt` — intentionally not created. There is no Python code
  anywhere in the source or in this refactor; a requirements.txt with no
  real dependencies would be misleading. It should be added when/if a real
  Python backend (per `backend/README.md`) is implemented.
