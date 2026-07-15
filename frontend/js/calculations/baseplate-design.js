/**
 * runCalculations() — browser entry point
 * ------------------------------------------------------------------
 * Extracted from the original monolithic index.html (source lines
 * 2363-2397). Reads/writes the global `state` object exactly as
 * before. The formula body itself now lives once, in
 * calculations/shared/baseplate-design.js (see that file for the
 * dedup rationale) — this function is a thin adapter that pulls the
 * needed fields off `state`, calls the shared pure function, and
 * writes state.results in the exact same shape as the original.
 * Output is byte-identical to the pre-refactor version; see
 * tests/regression/baseplate-design.test.js.
 * ------------------------------------------------------------------
 */
function runCalculations() {
  const anchorDb = state.code === 'IS800' ? ANCHOR_GRADES_IS : ANCHOR_GRADES_AISC;

  const r = computeBasePlateDesign({
    N: state.N, B: state.B, pedL: state.pedL, pedB: state.pedB,
    fck: state.fck, d: state.d, bf: state.bf, plateFy: state.plateFy, tp: state.tp,
    anchorGrade: state.anchorGrade, anchorDia: state.anchorDia,
    P: state.P, Mx: state.Mx, anchorCount: state.anchorCount,
  }, anchorDb);

  state.results = {
    bearing: { util: r.util_bearing, pass: r.util_bearing <= 1.0 },
    plate_tp: { util: r.util_tp, pass: r.util_tp <= 1.0, tp_req: r.tp_req },
    anchor_tension: { util: r.t_ratio, pass: r.t_ratio <= 1.0 },
    overall: r.overall,
  };
}
