# design_modules/baseplate/ — the one implemented design module

Base plate design is the only calculator that exists in the source app. In
this static, no-backend architecture, the "module" is the combination of:

- **Calculation engine**: `calculations/shared/baseplate-design.js`
  (`computeBasePlateDesign`) — bearing, plate thickness, anchor tension.
- **Browser adapter**: `frontend/js/calculations/baseplate-design.js`
  (`runCalculations`) — reads `state`, calls the engine, writes
  `state.results`.
- **UI flow (10 wizard steps)**: `frontend/js/pages/step1-code-project.js`
  through `step10-summary.js`, wired together by
  `frontend/js/components/wizard-controller.js`.
- **Anchor checklist rendering**: `frontend/js/components/anchor-checks.js`
  (⚠ partially hardcoded — see repo-root `README.md` → Audit Finding #2).
- **Report**: `reports/generators/text-report-generator.js`.

Support type is a flag within this module (`state.supportType`:
`'PEDESTAL'` or slab), not a separate calculator — see
`design_modules/pedestal_design/README.md`.
