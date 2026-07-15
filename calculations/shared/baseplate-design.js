/**
 * Base Plate Design — Core Calculation Engine (single source of truth)
 * ------------------------------------------------------------------
 * REFACTOR NOTE (the one substantive change in this migration):
 * The original monolith computed this exact formula set TWICE —
 * once inline inside runCalculations() (source lines 2363-2397) and
 * again, retyped, inline inside generateReport() (source lines
 * 2506-2516). Both copies used identical math and always produced
 * identical numbers for the same inputs; this was pure duplication.
 *
 * This file extracts that formula set ONCE into a pure function,
 * computeBasePlateDesign(inputs, anchorDb). runCalculations() (in
 * frontend/js/calculations/baseplate-design.js) and the report
 * generator (in reports/generators/text-report-generator.js) now
 * both call this same function instead of re-deriving the numbers.
 *
 * NOT CHANGED: every equation, coefficient, and formula below is
 * copied verbatim from the original source. No codal clause, no
 * calculation logic, and no numeric behavior was modified.
 * Equivalence is proven in tests/regression/baseplate-design.test.js.
 *
 * NOT CHANGED (and flagged, not fixed, per instructions): this engine
 * does not branch on `code` for the bearing/plate-thickness formulas
 * themselves — it always evaluates the same IS 800/IS 456-style
 * 0.45*fck bearing check and 0.9*Fy plate-thickness check regardless
 * of whether 'IS800', 'AISC_LRFD', or 'AISC_ASD' is selected. Only
 * the anchor material lookup table varies by code. See
 * README.md → "Audit Findings" for details.
 * ------------------------------------------------------------------
 */

function computeBasePlateDesign(inputs, anchorDb) {
  const { N, B, pedL, pedB, fck, d, bf, plateFy, tp, anchorGrade, anchorDia, P, Mx, anchorCount } = inputs;

  const A1 = N * B;
  const A2 = pedL * pedB;
  const CF = Math.min(Math.sqrt(A2 / A1), 2.0);
  const fp_allow = 0.45 * fck * CF;
  const fp_actual = P * 1000 / A1;
  const util_bearing = fp_actual / fp_allow;

  const m = (N - 0.95 * d) / 2;
  const n = (B - 0.80 * bf) / 2;
  const n_prime = Math.sqrt(d * bf) / 4;
  const l_crit = Math.max(m, n, n_prime, 1);
  const tp_req = l_crit * Math.sqrt(2 * fp_actual / (0.9 * plateFy));
  const util_tp = tp_req / tp;

  const anchorProps = anchorDb[anchorGrade] || { fy: 640, fu: 800 };
  const Ase = Math.PI * (0.9 * anchorDia) ** 2 / 4;
  const phi_Nsa = 0.75 * Ase * anchorProps.fu;
  const lever = 0.9 * N;
  const T_total = P < 0
    ? Math.abs(P * 1000) + Math.abs(Mx * 1e6 / lever)
    : Math.max(0, Math.abs(Mx * 1e6 / lever) - Math.abs(P * 1000) / 2);
  const T_per = T_total / Math.max(2, anchorCount / 2);
  const t_ratio = T_per / phi_Nsa;

  const overall = (util_bearing > 1.0 || util_tp > 1.0 || t_ratio > 1.0)
    ? 'REDESIGN'
    : (util_bearing > 0.9 || util_tp > 0.9) ? 'WARNING' : 'PASS';

  return {
    A1, A2, CF, fp_allow, fp_actual, util_bearing,
    m, n, n_prime, l_crit, tp_req, util_tp,
    Ase, phi_Nsa, lever, T_total, T_per, t_ratio,
    overall,
  };
}

// Additive-only Node/CommonJS export for testing. Browsers never
// define `module`, so this branch never executes client-side and
// changes nothing about in-browser behavior.
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { computeBasePlateDesign };
}
