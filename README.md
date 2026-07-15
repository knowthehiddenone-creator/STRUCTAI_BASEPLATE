# StructAI BasePlate

AI-branded structural steel base plate design tool (wizard UI covering code
selection, materials, geometry, loads, anchors, bearing, plate thickness, and
a summary report), originally built as a single 2,624-line `index.html` file.
This repository is that same application, refactored into maintainable
modules with **zero changes to any engineering equation, codal clause
reference, or feature**.

Run it: open `frontend/index.html` in a browser, or serve the repo root with
any static file server (`npx serve .`, `python3 -m http.server`, etc.) so the
relative script paths into `calculations/` and `reports/` resolve correctly.

---

## ⚠️ Audit findings (read this before you demo or ship this app)

As part of this refactor I read every line of the original source. Four
things are worth knowing — none of them were changed, all of them were
already true of the app before this refactor:

1. **The "AI Parameter Extraction" feature (Step 2) does not call an AI, an
   LLM, or any API.** `extractParams()` (now in
   `frontend/js/pages/step2-nl-input.js`) ignores whatever text the user
   types into the box. After an artificial `setTimeout` (1200ms, to *look*
   like it's processing), it returns one fixed, hardcoded JSON object every
   time. There is no `fetch()`, `XMLHttpRequest`, or API call anywhere in
   the original codebase — confirmed by grep across the entire file.

2. **6 of the 12 anchor design checks shown in Step 9 are hardcoded to
   pass.** In `buildAnchorChecks()` (now
   `frontend/js/components/anchor-checks.js`), the checks for Pullout
   (ACI 318-19 §17.5.4), Side-Face Blowout (§17.5.5), Concrete Breakout —
   Shear (§17.7.2), Pryout (§17.7.4), Concrete Breakout — Tension on the
   slab path (§17.5.2), and Bearing on Slab (§26.2) all use
   `pass: true` with a fixed cosmetic utilization number (e.g. `0.62`,
   `0.45`). They do not read `state` and do not depend on the anchor
   diameter, embedment, edge distance, or loads entered by the user.

3. **The calculation engine does not actually change formulas by design
   code.** Selecting "AISC 360-22 LRFD/ASD" vs. "IS 800:2007" swaps section
   databases, material grade tables, anchor grade tables, load-combination
   factors, and report label text — but the bearing check
   (`0.45 × fck × CF`) and plate-thickness check (`0.9 × Fy`) in
   `runCalculations()` are IS 800:2007/IS 456:2000-style formulas that run
   **unconditionally**, regardless of which code is selected. There is one
   shared calculation path, not separate American/Indian engines.

4. **No unit conversion exists.** The "SI / US" toggle
   (`setUnits()`) only changes a button's highlight color and a label
   string. Internally, every dimension stays in mm/kN/MPa at all times, even
   when "US units" is selected.

None of the above were altered in this refactor — per your instruction not
to touch equations or codal logic, I preserved every one of them exactly.
I'm flagging them because they materially affect what "AI-powered" and
"multi-code compliant" mean for this app today, and because a Principal
Engineer sign-off would be incomplete without saying so.

The one thing this refactor *did* change, safely: `runCalculations()` and
`generateReport()` used to type out the same bearing/plate-thickness
formulas twice. They're now both callers of one shared function
(`calculations/shared/baseplate-design.js`). See
`tests/regression/baseplate-design.test.js` — it proves, against a copy of
the original inline formulas, that the numeric output is unchanged.

---

## What's real vs. what's requested-but-not-present

The requested target architecture (backend/, ai_engine/, optimization/,
full multi-code `codes/`, full `units/` converters, multiple `design_modules/`)
describes a much larger system than what exists in the source file. I did
not fabricate code for parts of that architecture that have no counterpart
in the original app — doing so would mean inventing a backend, inventing an
AI engine, and inventing engineering logic that was never written, none of
which is "refactoring." Instead, every top-level folder below contains
either (a) real migrated code, or (b) a short README stating plainly that
nothing exists yet, so the repo layout is ready for that work without
pretending it's already done.

| Folder | Status |
|---|---|
| `frontend/` | ✅ Real — the entire app, modularized |
| `calculations/shared/` | ✅ Real — the one true calc engine |
| `reports/` | ✅ Real — the one plain-text report generator that exists |
| `design_modules/baseplate/` | ✅ Real — cross-links to the code above |
| `tests/` | ✅ Real — regression tests + fixtures |
| `codes/` | 📄 Data-only — see `codes/README.md` |
| `units/` | 📄 Documentation-only — no converters exist to migrate |
| `design_modules/{footing,anchor_design,moment_connection,shear_connection,pedestal_design}/` | 📄 Roadmap only — not separate modules in source (pedestal is a support-type flag inside the base plate flow, not its own calculator) |
| `backend/` | 📄 Roadmap only — app is 100% static/client-side, no server exists |
| `ai_engine/` | 📄 Roadmap only — no LLM integration exists (see finding #1) |
| `optimization/` | 📄 Roadmap only — no optimizer exists |
| `calculations/american/`, `calculations/indian/`, `calculations/validation/` | 📄 Roadmap only — see finding #3; there is currently one shared path, not separate code-specific engines |

See `ARCHITECTURE.md` for the full reasoning and `MIGRATION_REPORT.md` for a
complete function-by-function move list.

## Requirements / running tests

No build step, no npm install required to run the app — it's static
HTML/CSS/JS loaded via `<script src>` tags, same as the original.

To run the regression tests (Node.js, no dependencies):
```
node tests/regression/baseplate-design.test.js
```
