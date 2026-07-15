/**
 * Step 7 — Bearing
 * ------------------------------------------------------------------
 * Extracted verbatim from the original monolithic index.html
 * (source lines 1870-1985). No logic, formulas, clause references, or
 * behavior were altered during this extraction.
 * 
 * ------------------------------------------------------------------
 */

function renderStep7(c) {
  if (!state.results) runCalculations();
  const r = state.results;
  const A1 = state.N * state.B;
  const A2 = state.pedL * state.pedB;
  const CF = Math.min(Math.sqrt(A2/A1), 2.0);
  const fp_allow = 0.45 * state.fck * CF;
  const P_N = state.P * 1000;
  const fp_actual = P_N / A1;
  const util_bearing = fp_actual / fp_allow;
  const N_min = state.d + 100;
  const B_min = state.bf + 100;
  const ex = state.Mx !== 0 && state.P !== 0 ? Math.abs(state.Mx * 1e6 / (state.P * 1000)) : 0;
  const kern_x = state.N / 6;
  const full_comp = ex <= kern_x;
  
  c.innerHTML = `
    <div style="margin-bottom:4px; font-size:12px; color:#8C959F;">Step 7 of 10 — CALCULATION</div>
    <h1 style="font-size:22px; font-weight:700; color:#1F2328; margin-bottom:4px;">Geometry & Concrete Bearing</h1>
    <p style="font-size:14px; color:#656D76; margin-bottom:20px;">Full calculation sheet with formulas, intermediate values, and code clauses (RC-12, RC-14).</p>
    
    <!-- Check 1: Geometry -->
    <div style="background:#FFFFFF; border:1px solid #EAEEF2; border-radius:12px; overflow:hidden; margin-bottom:16px;">
      <div style="padding:12px 16px; border-bottom:1px solid #EAEEF2; display:flex; align-items:center; justify-content:space-between;">
        <div style="font-size:15px; font-weight:600; color:#1F2328;">Check 1 — Plate Minimum Size</div>
        <span class="status-badge ${state.N >= N_min && state.B >= B_min ? 'badge-pass' : 'badge-warning'}">${state.N >= N_min && state.B >= B_min ? '✓ PASS' : '⚠ WARNING'}</span>
      </div>
      <div class="calc-sheet-body" style="background:#FFFFFF; padding:16px; font-family:inherit; font-size:13px;">
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:12px;">
          <div style="background:#F6F8FA; padding:10px; border-radius:6px; font-family:ui-monospace,monospace; font-size:12px;">
            <div style="color:#8C959F; font-size:10px; font-weight:600; margin-bottom:6px; text-transform:uppercase;">Formula</div>
            <div>N_min = d + 2×50mm</div>
            <div>B_min = bf + 2×50mm</div>
            <div style="color:#8C959F; font-size:10px; margin-top:4px;">AISC DG1 Eq.2.1 / IS 800 Cl.7.4.1</div>
          </div>
          <div style="background:#F6F8FA; padding:10px; border-radius:6px; font-family:ui-monospace,monospace; font-size:12px;">
            <div style="color:#8C959F; font-size:10px; font-weight:600; margin-bottom:6px; text-transform:uppercase;">Calculation</div>
            <div>N_min = ${state.d} + 2×50 = <strong style="color:${state.N>=N_min?'#1A7F37':'#CF222E'};">${N_min} mm</strong></div>
            <div>B_min = ${state.bf} + 2×50 = <strong style="color:${state.B>=B_min?'#1A7F37':'#CF222E'};">${B_min} mm</strong></div>
            <div style="margin-top:4px;">N_provided = ${state.N}mm ${state.N>=N_min?'✓':'✗'}</div>
            <div>B_provided = ${state.B}mm ${state.B>=B_min?'✓':'✗'}</div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Check 2: Pressure Distribution -->
    <div style="background:#FFFFFF; border:1px solid #EAEEF2; border-radius:12px; overflow:hidden; margin-bottom:16px;">
      <div style="padding:12px 16px; border-bottom:1px solid #EAEEF2; display:flex; align-items:center; justify-content:space-between;">
        <div style="font-size:15px; font-weight:600; color:#1F2328;">Check 2 — Eccentricity & Pressure Distribution</div>
        <span class="status-badge ${full_comp?'badge-pass':'badge-warning'}">${full_comp?'✓ Full Compression':'⚠ Partial Bearing'}</span>
      </div>
      <div style="padding:16px; font-size:13px;">
        <div class="calc-sheet" style="margin-bottom:12px;">
          <div class="calc-sheet-header">
            <span style="font-size:11px; color:#8C959F;">Formula</span>
            <span style="font-size:11px; color:#8C959F;">AISC DG1 Section 3.1 / IS 800 Cl.7.4</span>
          </div>
          <div class="calc-sheet-body">
ex = Mx / P = ${state.Mx*1e6} / ${state.P*1000} = <span style="color:#54AEFF;">${ex.toFixed(1)} mm</span>
kern_x = N / 6 = ${state.N} / 6 = <span style="color:#54AEFF;">${kern_x.toFixed(1)} mm</span>
full_compression = ex ≤ kern_x → ${ex.toFixed(1)} ≤ ${kern_x.toFixed(1)} → <span style="color:${full_comp?'#4AC26B':'#FF8182'};">${full_comp?'TRUE ✓':'FALSE ✗'}</span>

fp_avg = P / A1 = ${(state.P*1000).toFixed(0)} / ${A1.toFixed(0)} = <span style="color:#54AEFF;">${fp_actual.toFixed(4)} MPa</span>
Z = B × N² / 6 = ${state.B} × ${state.N}² / 6 = ${(state.B*state.N*state.N/6).toFixed(0)} mm³
fp_max = P/A1 + Mx/Z = ${fp_actual.toFixed(4)} + ${(state.Mx*1e6/(state.B*state.N*state.N/6)).toFixed(4)} = <span style="color:#54AEFF;">${(fp_actual + state.Mx*1e6/(state.B*state.N*state.N/6)).toFixed(4)} MPa</span>
fp_min = P/A1 - Mx/Z = <span style="color:${(fp_actual - state.Mx*1e6/(state.B*state.N*state.N/6))>=0?'#4AC26B':'#FF8182'};">${(fp_actual - state.Mx*1e6/(state.B*state.N*state.N/6)).toFixed(4)} MPa</span></div>
        </div>
      </div>
    </div>
    
    <!-- Check 3: Concrete Bearing -->
    <div style="background:#FFFFFF; border:1px solid #EAEEF2; border-radius:12px; overflow:hidden; margin-bottom:16px;">
      <div style="padding:12px 16px; border-bottom:1px solid #EAEEF2; display:flex; align-items:center; justify-content:space-between;">
        <div>
          <div style="font-size:15px; font-weight:600; color:#1F2328;">Check 3 — Concrete Bearing (${state.supportType})</div>
          <div style="font-size:12px; color:#0969DA; margin-top:2px;">${state.supportType==='PEDESTAL'?'Full CF confinement — IS 456:2000 Cl.34.4':'CF=1.0 conservative — ACI 318-19 Sec 26.2'}</div>
        </div>
        <span class="status-badge ${util_bearing<=1.0?'badge-pass':'badge-redesign'}">${util_bearing<=1.0?'✓ PASS':'❌ REDESIGN'}</span>
      </div>
      <div style="padding:16px;">
        <div class="calc-sheet" style="margin-bottom:12px;">
          <div class="calc-sheet-header">
            <span style="font-size:11px; color:#8C959F;">IS 456:2000 Cl.34.4 / IS 800:2007 Cl.7.4.1</span>
            <span class="status-badge ${util_bearing<=1.0?'badge-pass':'badge-redesign'}" style="font-size:10px;">util = ${util_bearing.toFixed(3)}</span>
          </div>
          <div class="calc-sheet-body">
Step 1: A1 = N × B = ${state.N} × ${state.B} = <span style="color:#54AEFF;">${A1.toFixed(0)} mm²</span>
Step 2: A2 = Lp × Bp = ${state.pedL} × ${state.pedB} = <span style="color:#54AEFF;">${A2.toFixed(0)} mm²</span>
Step 3: √(A2/A1) = √(${(A2/A1).toFixed(4)}) = <span style="color:#54AEFF;">${Math.sqrt(A2/A1).toFixed(4)}</span>
Step 4: CF = min(${Math.sqrt(A2/A1).toFixed(4)}, 2.0) = <span style="color:#54AEFF;">${CF.toFixed(4)}</span>
Step 5: fp_allow = 0.45 × fck × CF = 0.45 × ${state.fck} × ${CF.toFixed(4)} = <span style="color:#4AC26B;">${fp_allow.toFixed(4)} MPa</span>
Step 6: fp_actual = P / A1 = ${(state.P*1000).toFixed(0)} / ${A1.toFixed(0)} = <span style="color:#54AEFF;">${fp_actual.toFixed(4)} MPa</span>
Step 7: Utilisation = ${fp_actual.toFixed(4)} / ${fp_allow.toFixed(4)} = <span style="color:${util_bearing<=1.0?'#4AC26B':'#FF8182'};">${util_bearing.toFixed(4)} ${util_bearing<=1.0?'✓ SAFE (< 1.0)':'✗ FAILS (> 1.0)'}</span></div>
        </div>
        
        <!-- Util bar -->
        <div style="display:flex; align-items:center; gap:10px; margin-top:8px;">
          <span style="font-size:12px; color:#656D76; white-space:nowrap;">Utilisation</span>
          <div class="util-bar" style="flex:1;">
            <div class="util-fill" style="width:${Math.min(util_bearing*100,100)}%; background:${util_bearing<=0.7?'#4AC26B':util_bearing<=0.9?'#D4A72C':'#CF222E'};"></div>
          </div>
          <span style="font-size:13px; font-weight:600; color:${util_bearing<=0.7?'#1A7F37':util_bearing<=0.9?'#9A6700':'#CF222E'};">${(util_bearing*100).toFixed(1)}%</span>
        </div>
      </div>
    </div>
    
    <div class="flex justify-between mt-2">
      <button onclick="prevStep()" class="btn-secondary"><i class="fas fa-arrow-left"></i> Back</button>
      <button onclick="nextStep()" class="btn-primary">Next: Plate Thickness <i class="fas fa-arrow-right"></i></button>
    </div>`;
  
  updateRightPanel();
}

// ---- STEP 8: Plate Thickness ----
