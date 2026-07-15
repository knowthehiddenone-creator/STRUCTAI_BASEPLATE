/**
 * Step 9 — Anchor Check
 * ------------------------------------------------------------------
 * Extracted verbatim from the original monolithic index.html
 * (source lines 2071-2178). No logic, formulas, clause references, or
 * behavior were altered during this extraction.
 * 
 * ------------------------------------------------------------------
 */

function renderStep9(c) {
  const isIS = state.code === 'IS800';
  const anchorDb = isIS ? ANCHOR_GRADES_IS : ANCHOR_GRADES_AISC;
  const anchorProps = anchorDb[state.anchorGrade] || {fy:640, fu:800};
  const dia = state.anchorDia;
  const Ase = Math.PI * (0.9*dia)**2 / 4;
  const phi_Nsa = 0.75 * Ase * anchorProps.fu;
  const phi_Vsa = 0.65 * 0.6 * Ase * anchorProps.fu;
  const P_N = state.P * 1000;
  const Mx_Nmm = state.Mx * 1e6;
  const lever = 0.9 * state.N;
  const uplift = P_N < 0;
  const T_total = uplift ? Math.abs(P_N) + Math.abs(Mx_Nmm)/lever : Math.max(0, Math.abs(Mx_Nmm)/lever - Math.abs(P_N)/2);
  const n_tension = Math.max(2, state.anchorCount/2);
  const T_per = T_total / n_tension;
  const V_per = state.Vx * 1000 / state.anchorCount;
  const t_ratio = T_per / phi_Nsa;
  const v_ratio = V_per / phi_Vsa;
  const interaction = (t_ratio**(5/3)) + (v_ratio**(5/3));
  const hef_req = state.P < 0 ? dia*16 : dia*12;
  const pedestal_checks = state.supportType === 'PEDESTAL';
  
  c.innerHTML = `
    <div style="margin-bottom:4px; font-size:12px; color:#8C959F;">Step 9 of 10 — ANCHOR CHECKS</div>
    <h1 style="font-size:22px; font-weight:700; color:#1F2328; margin-bottom:4px;">Anchor Design — ${state.supportType} Mode</h1>
    <p style="font-size:14px; color:#656D76; margin-bottom:20px;">
      ${pedestal_checks ? 'PEDESTAL: Full ACI 318-19 Chapter 17 — 8 checks (RC-10)' : 'SLAB: Reduced ACI 318-19 — 4 checks only (RC-10)'}
    </p>
    
    <!-- Sub-checks list -->
    <div style="background:#FFFFFF; border:1px solid #EAEEF2; border-radius:12px; padding:16px; margin-bottom:16px;">
      <div style="font-size:13px; font-weight:600; color:#1F2328; margin-bottom:12px;">
        ${pedestal_checks ? 'ACI 318-19 Chapter 17 — All 8 Sub-Checks' : 'ACI 318-19 Sec 26.2 — 4 Reduced Checks (Slab Mode)'}
      </div>
      <div style="display:flex; flex-direction:column; gap:8px; margin-bottom:16px;">
        ${buildAnchorChecks(pedestal_checks, t_ratio, v_ratio, interaction, T_per, phi_Nsa, phi_Vsa, V_per, hef_req)}
      </div>
    </div>
    
    <!-- Tension calc sheet -->
    <div style="background:#FFFFFF; border:1px solid #EAEEF2; border-radius:12px; overflow:hidden; margin-bottom:16px;">
      <div style="padding:12px 16px; border-bottom:1px solid #EAEEF2; display:flex; align-items:center; justify-content:space-between;">
        <div style="font-size:15px; font-weight:600; color:#1F2328;">17.5.1 — Steel Tension Capacity</div>
        <span class="status-badge ${t_ratio<=1.0?'badge-pass':'badge-redesign'}">${t_ratio<=1.0?'✓ PASS':'❌ FAILS'}</span>
      </div>
      <div style="padding:16px;">
        <div class="calc-sheet">
          <div class="calc-sheet-header">
            <span style="font-size:11px; color:#8C959F;">ACI 318-19 Section 17.5.1 / IS 800:2007 Cl.10.3.5</span>
          </div>
          <div class="calc-sheet-body">
<span style="color:#8C959F;">── ${state.anchorGrade} — Ø${dia}mm ──</span>
Ase = π × (0.9×d)² / 4 = π × (${0.9*dia})² / 4 = <span style="color:#54AEFF;">${Ase.toFixed(2)} mm²</span>
φNsa = φ × Ase × fu = 0.75 × ${Ase.toFixed(2)} × ${anchorProps.fu} = <span style="color:#54AEFF;">${phi_Nsa.toFixed(0)} N = ${(phi_Nsa/1000).toFixed(2)} kN</span>

<span style="color:#8C959F;">── Demand Calculation ──</span>
Lever arm = 0.9 × N = 0.9 × ${state.N} = ${lever.toFixed(0)} mm
T_total = ${uplift?'|P| + Mx/lever':'Mx/lever - P/2'} = ${T_total.toFixed(0)} N
T_per_anchor = ${T_total.toFixed(0)} / ${n_tension} = <span style="color:#54AEFF;">${T_per.toFixed(0)} N = ${(T_per/1000).toFixed(2)} kN</span>

<span style="color:#8C959F;">── Utilisation ──</span>
T_ratio = T_per / φNsa = ${T_per.toFixed(0)} / ${phi_Nsa.toFixed(0)} = <span style="color:${t_ratio<=1.0?'#4AC26B':'#FF8182'};">${t_ratio.toFixed(4)} ${t_ratio<=1.0?'✓ SAFE':'✗ FAILS'}</span>

V_per = Vx / n = ${(state.Vx*1000).toFixed(0)} / ${state.anchorCount} = ${V_per.toFixed(0)} N
φVsa = 0.65 × 0.6 × ${Ase.toFixed(2)} × ${anchorProps.fu} = ${phi_Vsa.toFixed(0)} N
V_ratio = ${V_per.toFixed(0)} / ${phi_Vsa.toFixed(0)} = ${v_ratio.toFixed(4)}

<span style="color:#8C959F;">── Tension-Shear Interaction (ACI 17.8.3) ──</span>
(T/φNsa)^5/3 + (V/φVsa)^5/3 = ${(t_ratio**(5/3)).toFixed(4)} + ${(v_ratio**(5/3)).toFixed(4)} = <span style="color:${interaction<=1.0?'#4AC26B':'#FF8182'};">${interaction.toFixed(4)} ${interaction<=1.0?'✓ OK (≤1.0)':'✗ FAILS'}</span>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Embedment check -->
    <div style="background:#FFFFFF; border:1px solid #EAEEF2; border-radius:12px; overflow:hidden; margin-bottom:16px;">
      <div style="padding:12px 16px; border-bottom:1px solid #EAEEF2; display:flex; align-items:center; justify-content:space-between;">
        <div style="font-size:15px; font-weight:600; color:#1F2328;">17.5.2 — Concrete Breakout (Tension)</div>
        <span class="status-badge ${state.hef >= hef_req ? 'badge-pass' : 'badge-warning'}">${state.hef >= hef_req ? '✓ PASS' : '⚠ CHECK'}</span>
      </div>
      <div style="padding:16px;">
        <div class="calc-sheet">
          <div class="calc-sheet-header">
            <span style="font-size:11px; color:#8C959F;">ACI 318-19 Section 17.5.2</span>
          </div>
          <div class="calc-sheet-body">
Preliminary rule (ACI 318-19 / IS 5624):
hef_required = ${state.P<0?'16d (uplift)':'12d (compression)'} = ${hef_req} mm
hef_provided = ${state.hef} mm
→ ${state.hef >= hef_req ? `<span style="color:#4AC26B;">✓ hef_provided ≥ hef_required. OK.</span>` : `<span style="color:#FF8182;">⚠ hef_provided < hef_required. Increase to min ${hef_req}mm.</span>`}

Full ACI 318-19 breakout check:
Nb = kc × λ × √f'c × hef^1.5
   = 24 × 1.0 × √${state.fck} × ${state.hef}^1.5
   = <span style="color:#54AEFF;">${(24*Math.sqrt(state.fck)*Math.pow(state.hef,1.5)/1000).toFixed(1)} kN</span> (basic single anchor)
          </div>
        </div>
      </div>
    </div>
    
    <div class="flex justify-between mt-2">
      <button onclick="prevStep()" class="btn-secondary"><i class="fas fa-arrow-left"></i> Back</button>
      <button onclick="nextStep()" class="btn-primary">View Summary <i class="fas fa-chart-bar"></i></button>
    </div>`;
  
  updateRightPanel();
}

