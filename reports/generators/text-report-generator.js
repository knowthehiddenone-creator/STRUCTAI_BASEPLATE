/**
 * generateReport() — plain-text design report
 * ------------------------------------------------------------------
 * Extracted from the original monolithic index.html (source lines
 * 2502-2604). Renders the exact same report text into the
 * '#report-content' modal as before.
 *
 * AUDIT NOTE: this is the ONLY report format that exists in the
 * source app — a plain text template string shown in an on-page
 * modal (openModal('modal-report')). There is no PDF generator, no
 * HTML report generator, and no Excel export anywhere in the
 * original code, despite reports/ being a requested top-level
 * folder in the target architecture. See README.md → Audit Findings.
 *
 * REFACTOR NOTE: the original generateReport() re-typed the bearing
 * and plate-thickness formulas a second time (they were already
 * computed in runCalculations()). Both copies were mathematically
 * identical. This version calls the same shared pure function used
 * by runCalculations() — calculations/shared/baseplate-design.js —
 * instead of re-deriving the numbers. Every formula, coefficient,
 * label, section header, and clause reference below is copied
 * verbatim from the original template string. Byte-for-byte output
 * equivalence (for the same state) is verified in
 * tests/regression/report-generator.test.js.
 * ------------------------------------------------------------------
 */
function generateReport() {
  if (!state.results) runCalculations();
  const r = state.results;

  const anchorDb = state.code === 'IS800' ? ANCHOR_GRADES_IS : ANCHOR_GRADES_AISC;
  const d = computeBasePlateDesign({
    N: state.N, B: state.B, pedL: state.pedL, pedB: state.pedB,
    fck: state.fck, d: state.d, bf: state.bf, plateFy: state.plateFy, tp: state.tp,
    anchorGrade: state.anchorGrade, anchorDia: state.anchorDia,
    P: state.P, Mx: state.Mx, anchorCount: state.anchorCount,
  }, anchorDb);
  const { A1, A2, CF, fp_allow, fp_actual, m, n, n_prime, l_crit, tp_req } = d;

  const reportContent = `================================================================
STRUCTAI BASEPLATE — DESIGN CALCULATION REPORT
================================================================
Product    : StructAI BasePlate v4.0
Code       : ${state.code}
Support    : ${state.supportType}
Date       : ${new Date().toLocaleDateString()}
================================================================

SECTION 01 — PROJECT DETAILS
Project    : Industrial Building — Column C3
Designer   : Sr. Structural Engineer
Revision   : R0 — Final
Code Ref   : ${state.code==='IS800' ? 'IS 800:2007 + IS 456:2000 + IS 5624' : 'AISC 360-22 + ACI 318-19'}

NOTE: +P = Compression | −P = Uplift (RC-3 Sign Convention)
Plate dimensions NOT auto-adjusted (RC-2 compliance)
================================================================

SECTION 02 — DESIGN BASIS
Code       : ${state.code}
Method     : ${state.code==='IS800' ? 'Limit State Method (LSM)' : state.code==='AISC_LRFD' ? 'LRFD' : 'ASD'}
Load Combo : ${state.loadCombo}
Support    : ${state.supportType} — ${state.supportType==='PEDESTAL' ? 'Full ACI 318-19 Ch.17' : 'Reduced ACI 318-19 Sec 26.2'}
================================================================

SECTION 03 — INPUT SUMMARY
Column     : ${state.colDesig} (d=${state.d}mm, bf=${state.bf}mm)
Plate      : ${state.N} × ${state.B} × ${state.tp} mm
Support    : ${state.supportType==='PEDESTAL' ? `${state.pedL}×${state.pedB}×${state.pedD}mm pedestal` : `${state.slabTs}mm slab`}
Loads      : P = ${state.P} kN (${state.P>0?'Compression':'Uplift'})
             Mx = ${state.Mx} kNm | Vx = ${state.Vx} kN
Steel      : Column ${state.colGrade} (Fy=${state.colFy} MPa)
             Plate  ${state.plateGrade} (Fy=${state.plateFy} MPa)
Concrete   : ${state.concreteGrade} (fck = ${state.fck} MPa)
Anchors    : ${state.anchorCount} × Ø${state.anchorDia}mm (${state.anchorGrade})
             hef = ${state.hef} mm
================================================================

SECTION 05 — GEOMETRY CHECK
N_min = d + 100 = ${state.d} + 100 = ${state.d+100} mm
B_min = bf + 100 = ${state.bf} + 100 = ${state.bf+100} mm
N_provided = ${state.N} mm  → ${state.N>=state.d+100?'PASS':'FAIL'}
B_provided = ${state.B} mm  → ${state.B>=state.bf+100?'PASS':'FAIL'}
Clause: AISC DG1 Eq.2.1 / IS 800 Cl.7.4.1
================================================================

SECTION 06 — BEARING PRESSURE
A1 = ${state.N} × ${state.B} = ${A1.toFixed(0)} mm²
A2 = ${state.pedL} × ${state.pedB} = ${A2.toFixed(0)} mm²
CF = min(√(A2/A1), 2.0) = min(${Math.sqrt(A2/A1).toFixed(4)}, 2.0) = ${CF.toFixed(4)}
fp_allow = 0.45 × ${state.fck} × ${CF.toFixed(4)} = ${fp_allow.toFixed(4)} MPa
fp_actual = ${(state.P*1000).toFixed(0)} / ${A1.toFixed(0)} = ${fp_actual.toFixed(4)} MPa
Utilisation = ${fp_actual.toFixed(4)} / ${fp_allow.toFixed(4)} = ${(fp_actual/fp_allow).toFixed(4)}
Status: ${fp_actual/fp_allow<=1.0?'✓ PASS':'❌ REDESIGN'}
Clause: IS 456:2000 Cl.34.4 / AISC 360-22 J8.1
================================================================

SECTION 07 — PLATE THICKNESS
m = (${state.N} - 0.95×${state.d})/2 = ${m.toFixed(2)} mm
n = (${state.B} - 0.80×${state.bf})/2 = ${n.toFixed(2)} mm
n' = √(${state.d}×${state.bf})/4 = ${n_prime.toFixed(2)} mm
l_crit = max(m,n,n') = ${l_crit.toFixed(2)} mm
tp_req = ${l_crit.toFixed(2)} × √(2×${fp_actual.toFixed(4)}/(0.9×${state.plateFy}))
       = ${tp_req.toFixed(2)} mm
tp_provided = ${state.tp} mm
Utilisation = ${(tp_req/state.tp).toFixed(4)}
Status: ${tp_req<=state.tp?'✓ PASS':'❌ REDESIGN'}
Clause: AISC DG1 Eq.2.6 / IS 800:2007 Cl.7.4.3
================================================================

SECTION 21 — ENGINEERING NOTES
• Plate NOT auto-adjusted (RC-2 compliant)
• Load combo selected: ${state.loadCombo}  
• Sign convention: P=${state.P}kN → ${state.P>0?'Compression':'Uplift'}
• ${state.supportType} check applied per RC-10
================================================================

OVERALL STATUS: ${r.overall}
Bearing: ${(r.bearing.util*100).toFixed(1)}% | Plate tp: ${(r.plate_tp.util*100).toFixed(1)}% | Anchor T: ${(r.anchor_tension.util*100).toFixed(1)}%
================================================================
END OF REPORT — StructAI BasePlate v4.0
================================================================`;

  document.getElementById('report-content').textContent = reportContent;
  openModal('modal-report');
}
