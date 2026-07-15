# Architecture

## System reality check

Before refactoring, I audited the original `index.html` (2,624 lines) for
what it actually does, not what its branding/UI copy implies:

- **Runtime**: 100% static client-side. No server, no build step, no
  bundler. Libraries loaded from CDN (Tailwind, Three.js, GSAP,
  Font Awesome).
- **No backend calls**: zero `fetch()`, `XMLHttpRequest`, or WebSocket
  usage anywhere in the file.
- **No persistence**: no `localStorage`, no `sessionStorage`, no database.
- **No authentication.**
- **One design module**: base plate design (with an internal
  pedestal-vs-slab support-type toggle). Footing, standalone anchor design,
  and connection design are not implemented as separate calculators.
- **One calculation path**: `runCalculations()` implements a single
  bearing/plate-thickness/anchor-tension formula set. The design-code
  selector changes reference data and labels, not the formulas themselves.
  See README.md → Audit Findings #3.

This is why the delivered structure below is much thinner than the
originally requested target architecture in several branches — those
branches had nothing to migrate. Full reasoning per folder is in
`README.md`.

## Delivered dependency tree

```
StructAI/
├── frontend/
│   ├── index.html                  # shell: <head>, CDN libs, markup, script tags
│   ├── html/_body.html             # source-of-truth markup (included into index.html)
│   ├── css/styles.css              # extracted <style> block, verbatim
│   └── js/
│       ├── config/tailwind-config.js
│       ├── state/app-state.js               # `state` — read/written by nearly everything below
│       ├── data/
│       │   ├── sections-database.js         # IS_SECTIONS, AISC_SECTIONS
│       │   ├── load-combinations.js         # LOAD_COMBOS
│       │   └── material-grades.js           # STEEL_/CONCRETE_/ANCHOR_GRADES_*
│       ├── components/
│       │   ├── three-viz.js                 # initThree, animateThree
│       │   ├── landing-animations.js        # GSAP hero animations
│       │   ├── wizard-controller.js         # STEPS, initApp, buildProgress/Sidebar, goToStep, nextStep, prevStep, renderStep, stepCard
│       │   ├── anchor-checks.js             # buildAnchorChecks (⚠ see Audit Finding #2)
│       │   ├── right-panel.js               # updateRightPanel, updateQuickInfo (calls calculations/)
│       │   └── modals.js
│       ├── pages/step1..step10-*.js         # renderStep1() .. renderStep10() — one file per wizard step
│       ├── forms/*.js                       # input/change handlers grouped by the step they serve
│       ├── calculations/baseplate-design.js # browser adapter → calls calculations/shared/
│       └── utils/helpers.js
│       (main.js is the bootstrap entry point, loaded last)
│
├── calculations/
│   └── shared/baseplate-design.js  # ✅ single source of truth for the bearing/plate/anchor formulas
│       (american/, indian/, validation/ — roadmap only, see README)
│
├── reports/
│   └── generators/text-report-generator.js  # generateReport() — the one report format that exists
│
├── design_modules/baseplate/README.md       # cross-links calculations/ + frontend/js/pages/*
│
├── codes/README.md, units/README.md, backend/README.md,
│   ai_engine/README.md, optimization/README.md            # documented-empty roadmap folders
│
└── tests/
    ├── regression/baseplate-design.test.js  # proves the dedup refactor is byte-identical
    └── fixtures/baseplate-cases.json
```

## Load order (`frontend/index.html`)

All app scripts are **classic scripts** (`<script src="...">`, not
`type="module"`), loaded in the same order the original monolith defined
them, top to bottom:

```
state → data (sections, combos, grades) → three-viz → landing-animations →
wizard-controller → [step1 → forms → step2 → step3 → forms → step4 → forms →
step5 → forms → step6 → forms → step7 → step8 → step9 → anchor-checks →
step10] → calculations/shared → calculations/baseplate-design (adapter) →
right-panel → modals → reports/generator → utils/helpers → main.js (bootstrap)
```

### Why classic scripts, not ES modules

The markup contains **40 `onclick=` + 10 `onchange`/`oninput=`** inline
handlers (e.g. `onclick="goToStep(2)"`, `onclick="runCalculations()"`),
including many generated dynamically inside `renderStepN()` template
strings. Inline handlers resolve function names against the **global
(`window`) scope**.

`<script type="module">` gives each file its own module scope — top-level
`function`/`const` declarations are *not* attached to `window`. Converting
to ES modules would silently break every inline handler unless each
referenced function were explicitly exported and re-attached
(`window.goToStep = goToStep`, etc.) — a change with real regression risk
for a "do not break functionality" refactor.

Classic scripts loaded in sequence reproduce **exactly** the original
single-`<script>` global-scope behavior — this was the byte-for-byte-safe
choice. Migrating the markup to `addEventListener`-based wiring and the
scripts to ES modules is a legitimate follow-up, but is new work
(behavioral risk to inline handlers), not a pure refactor, so it's called
out in `MIGRATION_REPORT.md` under "Recommended, not performed."

## The one intentional reordering

`STEPS` (the wizard step-label array) was moved from its original position
(top-level, before the Three.js section) into `wizard-controller.js`,
directly beside the two functions that read it (`buildProgress`,
`buildSidebar`). This is a pure data constant with no execution-order
dependency (only read inside function bodies, always after all scripts have
loaded) — safe to relocate, and it's the only reordering performed in this
migration. Everything else keeps its original relative order.

## The one intentional deduplication

`runCalculations()` and `generateReport()` each independently typed out the
same bearing/plate-thickness formula block. They now both call
`calculations/shared/baseplate-design.js::computeBasePlateDesign()`.
Verified byte-identical against the original inline math in
`tests/regression/baseplate-design.test.js` (5/5 fixture cases pass).
