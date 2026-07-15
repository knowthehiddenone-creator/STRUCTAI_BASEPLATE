/**
 * Step 8 — Plate Thickness
 * ------------------------------------------------------------------
 * Extracted verbatim from the original monolithic index.html
 * (source lines 1986-2070). No logic, formulas, clause references, or
 * behavior were altered during this extraction.
 * 
 * ------------------------------------------------------------------
 */

function renderStep8(c) {
  const m = (state.N - 0.95 * state.d) / 2;
  const n = (state.B - 0.80 * state.bf) / 2;
  const n_prime = Math.sqrt(state.d * state.bf) / 4;
  const l_crit = Math.max(m, n, n_prime, 1);
  const A1 = state.N * state.B;
  const fp_mpa = state.P * 1000 / A1;
  const phi_b = 0.90;
  const tp_req = l_crit * Math.sqrt(2 * fp_mpa / (phi_b * state.plateFy));
  const util_tp = tp_req / state.tp;
  const stiffener = tp_req > 40;
  const pryingRisk = state.anchorDia > state.tp;
  
  c.innerHTML = `
    <div style="margin-bottom:4px; font-size:12px; color:#8C959F;">Step 8 of 10 — CALCULATION</div>
    <h1 style="font-size:22px; font-weight:700; color:#1F2328; margin-bottom:4px;">Plate Thickness Design</h1>
    <p style="font-size:14px; color:#656D76; margin-bottom:20px;">AISC Design Guide 1 Eq.2.3 and Eq.2.6 — Critical cantilever method.</p>
    
    <div style="background:#FFFFFF; border:1px solid #EAEEF2; border-radius:12px; overflow:hidden; margin-bottom:16px;">
      <div style="padding:12px 16px; border-bottom:1px solid #EAEEF2; display:flex; align-items:center; justify-content:space-between;">
        <div style="font-size:15px; font-weight:600; color:#1F2328;">Plate Thickness Check (AISC DG1 / IS 800 Cl.7.4.3)</div>
        <span class="status-badge ${util_tp<=1.0?'badge-pass':'badge-redesign'}">${util_tp<=1.0?'✓ PASS':'❌ REDESIGN'}</span>
      </div>
      <div style="padding:16px;">
        <div class="calc-sheet" style="margin-bottom:16px;">
          <div class="calc-sheet-header">
            <span style="font-size:11px; color:#8C959F;">AISC Design Guide 1 Eq.2.3 + Eq.2.6 / IS 800:2007 Cl.7.4.3</span>
          </div>
          <div class="calc-sheet-body">
<span style="color:#8C959F;">── Critical Cantilever Lengths ──</span>
Step 1: m = (N − 0.95d) / 2 = (${state.N} − 0.95×${state.d}) / 2 = <span style="color:#54AEFF;">${m.toFixed(2)} mm</span>
Step 2: n = (B − 0.80bf) / 2 = (${state.B} − 0.80×${state.bf}) / 2 = <span style="color:#54AEFF;">${n.toFixed(2)} mm</span>
Step 3: n' = √(d × bf) / 4 = √(${state.d} × ${state.bf}) / 4 = <span style="color:#54AEFF;">${n_prime.toFixed(2)} mm</span>
Step 4: l_crit = max(m, n, λ×n') = max(${m.toFixed(1)}, ${n.toFixed(1)}, ${n_prime.toFixed(1)}) = <span style="color:#54AEFF;">${l_crit.toFixed(2)} mm</span>  ← GOVERNS

<span style="color:#8C959F;">── Plate Thickness Required ──</span>
Step 5: fp = P / A1 = ${(state.P*1000).toFixed(0)} / ${A1.toFixed(0)} = <span style="color:#54AEFF;">${fp_mpa.toFixed(4)} MPa</span>
Step 6: tp_req = l × √(2fp / φFy)
        = ${l_crit.toFixed(2)} × √(2 × ${fp_mpa.toFixed(4)} / (${phi_b} × ${state.plateFy}))
        = ${l_crit.toFixed(2)} × √(${(2*fp_mpa/(phi_b*state.plateFy)).toFixed(6)})
        = ${l_crit.toFixed(2)} × ${Math.sqrt(2*fp_mpa/(phi_b*state.plateFy)).toFixed(4)}
        = <span style="color:${util_tp<=1.0?'#4AC26B':'#FF8182'};">${tp_req.toFixed(2)} mm</span>

Step 7: tp_provided = ${state.tp} mm
Step 8: Utilisation = ${tp_req.toFixed(2)} / ${state.tp} = <span style="color:${util_tp<=1.0?'#4AC26B':'#FF8182'};">${util_tp.toFixed(4)} ${util_tp<=1.0?'✓ SAFE':'✗ REDESIGN REQUIRED'}</span></div>
        </div>
        
        <div style="display:flex; align-items:center; gap:10px; margin-bottom:16px;">
          <span style="font-size:12px; color:#656D76; white-space:nowrap;">tp Utilisation</span>
          <div class="util-bar" style="flex:1;">
            <div class="util-fill" style="width:${Math.min(util_tp*100,100)}%; background:${util_tp<=0.7?'#4AC26B':util_tp<=0.9?'#D4A72C':'#CF222E'};"></div>
          </div>
          <span style="font-size:13px; font-weight:600; color:${util_tp<=0.7?'#1A7F37':util_tp<=0.9?'#9A6700':'#CF222E'};">${(util_tp*100).toFixed(1)}%</span>
        </div>
        
        ${stiffener ? `
          <div class="p-3 rounded warn-2" style="font-size:12px; margin-bottom:12px;">
            <strong>⚡ RC-13 CAUTION:</strong> tp_required = ${tp_req.toFixed(1)}mm > 40mm. Stiffener plates recommended.
            Add stiffeners on both sides of column web, thickness ≥ ${Math.ceil(state.tp*0.75)}mm, height ≈ ${Math.round(state.N/2)}mm.
          </div>
        ` : ''}
        
        ${pryingRisk ? `
          <div class="p-3 rounded warn-3" style="font-size:12px;">
            <strong>⚠ RC-12 Warning:</strong> Anchor dia (${state.anchorDia}mm) > plate tp (${state.tp}mm). 
            Prying action risk. NOT a code failure.
            <strong>Fix:</strong> Add washer plate min 2×bolt dia, tp ≥ bolt dia.
          </div>
        ` : `
          <div class="p-3 rounded" style="background:#DAFBE1; border:1px solid #4AC26B; font-size:12px; color:#1A7F37;">
            ✓ Anchor dia (${state.anchorDia}mm) ≤ plate tp (${state.tp}mm) — No prying risk.
          </div>
        `}
      </div>
    </div>
    
    <div class="flex justify-between mt-2">
      <button onclick="prevStep()" class="btn-secondary"><i class="fas fa-arrow-left"></i> Back</button>
      <button onclick="nextStep()" class="btn-primary">Next: Anchor Checks <i class="fas fa-arrow-right"></i></button>
    </div>`;
  
  updateRightPanel();
}

// ---- STEP 9: Anchor Checks ----
