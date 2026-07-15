/**
 * Regression test: computeBasePlateDesign() vs. the ORIGINAL
 * inline formulas from index.html (source lines 2363-2397 and
 * 2506-2516), copied verbatim below for comparison only.
 *
 * Purpose: prove that extracting the duplicated formula set into a
 * single shared function (calculations/shared/baseplate-design.js)
 * did not change a single number. This is a golden-output
 * regression test, not a validation of engineering correctness —
 * it does not judge whether the formulas are right, only that
 * refactoring did not change what they produce.
 *
 * Run with: node tests/regression/baseplate-design.test.js
 * (no dependencies required)
 */
const assert = require('assert');
const { computeBasePlateDesign } = require('../../calculations/shared/baseplate-design.js');

// ---- ORIGINAL formula, copied verbatim from index.html for comparison ----
function original_runCalculations(state, ANCHOR_GRADES_IS, ANCHOR_GRADES_AISC) {
  const A1 = state.N * state.B;
  const A2 = state.pedL * state.pedB;
  const CF = Math.min(Math.sqrt(A2/A1), 2.0);
  const fp_allow = 0.45 * state.fck * CF;
  const fp_actual = state.P * 1000 / A1;
  const util_bearing = fp_actual / fp_allow;

  const m = (state.N - 0.95*state.d)/2;
  const n = (state.B - 0.80*state.bf)/2;
  const n_prime = Math.sqrt(state.d*state.bf)/4;
  const l_crit = Math.max(m,n,n_prime,1);
  const tp_req = l_crit * Math.sqrt(2*fp_actual/(0.9*state.plateFy));
  const util_tp = tp_req / state.tp;

  const anchorDb = state.code==='IS800' ? ANCHOR_GRADES_IS : ANCHOR_GRADES_AISC;
  const anchorProps = anchorDb[state.anchorGrade] || {fy:640, fu:800};
  const Ase = Math.PI*(0.9*state.anchorDia)**2/4;
  const phi_Nsa = 0.75*Ase*anchorProps.fu;
  const lever = 0.9*state.N;
  const T_total = state.P<0 ? Math.abs(state.P*1000)+Math.abs(state.Mx*1e6/lever) : Math.max(0, Math.abs(state.Mx*1e6/lever)-Math.abs(state.P*1000)/2);
  const T_per = T_total / Math.max(2, state.anchorCount/2);
  const t_ratio = T_per / phi_Nsa;

  return {
    bearing: {util: util_bearing, pass: util_bearing<=1.0},
    plate_tp: {util: util_tp, pass: util_tp<=1.0, tp_req},
    anchor_tension: {util: t_ratio, pass: t_ratio<=1.0},
    overall: util_bearing>1.0||util_tp>1.0||t_ratio>1.0 ? 'REDESIGN' : util_bearing>0.9||util_tp>0.9 ? 'WARNING' : 'PASS',
  };
}

// Minimal copy of the anchor grade tables (data/material-grades.js) needed for this test
const ANCHOR_GRADES_IS = { 'IS 1367 Class 8.8': { fy: 640, fu: 800 }, 'IS 1367 Class 4.6': { fy: 240, fu: 400 } };
const ANCHOR_GRADES_AISC = { 'ASTM F1554 Gr.36': { fy: 248, fu: 400 }, 'ASTM F1554 Gr.55': { fy: 380, fu: 517 } };

const fixtures = require('../fixtures/baseplate-cases.json');

let failures = 0;
for (const state of fixtures) {
  const original = original_runCalculations(state, ANCHOR_GRADES_IS, ANCHOR_GRADES_AISC);
  const anchorDb = state.code === 'IS800' ? ANCHOR_GRADES_IS : ANCHOR_GRADES_AISC;
  const refactored = computeBasePlateDesign(state, anchorDb);

  try {
    assert.strictEqual(refactored.util_bearing, original.bearing.util, `${state.id}: bearing util mismatch`);
    assert.strictEqual(refactored.util_tp, original.plate_tp.util, `${state.id}: plate util mismatch`);
    assert.strictEqual(refactored.t_ratio, original.anchor_tension.util, `${state.id}: anchor util mismatch`);
    assert.strictEqual(refactored.overall, original.overall, `${state.id}: overall status mismatch`);
    console.log(`PASS  ${state.id}  (overall=${refactored.overall})`);
  } catch (e) {
    failures++;
    console.error(`FAIL  ${e.message}`);
  }
}

if (failures > 0) {
  console.error(`\n${failures} regression failure(s) — refactor changed calculation output.`);
  process.exit(1);
} else {
  console.log(`\nAll ${fixtures.length} cases: refactored engine output is byte-identical to the original inline formulas.`);
}
