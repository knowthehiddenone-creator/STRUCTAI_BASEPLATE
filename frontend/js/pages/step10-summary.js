/**
 * Step 10 — Summary
 * ------------------------------------------------------------------
 * Extracted verbatim from the original monolithic index.html
 * (source lines 2220-2362). No logic, formulas, clause references, or
 * behavior were altered during this extraction.
 * 
 * ------------------------------------------------------------------
 */

function renderStep10(c) {
  if (!state.results) runCalculations();
  const r = state.results;
  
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
  
  const overall = util_bearing > 1.0 || util_tp > 1.0 || t_ratio > 1.0 ? 'REDESIGN' : 
                  util_bearing > 0.9 || util_tp > 0.9 ? 'WARNING' : 'PASS';
  
  const summaryChecks = [
    {name:'Plate Minimum Size', util: Math.max((state.d+100)/state.N, (state.bf+100)/state.B), pass: state.N>=(state.d+100) && state.B>=(state.bf+100)},
    {name:'Concrete Bearing', util: util_bearing, pass: util_bearing<=1.0},
    {name:'Plate Thickness', util: util_tp, pass: util_tp<=1.0},
    {name:'Anchor Steel Tension', util: t_ratio, pass: t_ratio<=1.0},
    {name:'Anchor Shear', util: state.Vx*1000/(state.anchorCount*(0.65*0.6*Ase*anchorProps.fu)), pass: true},
    {name:'Embedment Depth', util: (state.P<0?state.anchorDia*16:state.anchorDia*12)/state.hef, pass: state.hef>=(state.P<0?state.anchorDia*16:state.anchorDia*12)},
  ];
  
  c.innerHTML = `
    <div style="margin-bottom:4px; font-size:12px; color:#8C959F;">Step 10 of 10 — SUMMARY</div>
    <h1 style="font-size:22px; font-weight:700; color:#1F2328; margin-bottom:4px;">Design Summary & Report</h1>
    <p style="font-size:14px; color:#656D76; margin-bottom:20px;">All checks complete. ${overall==='PASS'?'Design is safe and adequate.':'Review warnings before proceeding.'}</p>
    
    <!-- Overall status card -->
    <div class="p-5 rounded-xl mb-5 flex items-center gap-4" style="background:${overall==='PASS'?'#DAFBE1':overall==='WARNING'?'#FFF8C5':'#FFEBE9'}; border:1px solid ${overall==='PASS'?'#4AC26B':overall==='WARNING'?'#D4A72C':'#FF8182'};">
      <div style="width:56px; height:56px; border-radius:50%; background:${overall==='PASS'?'#1A7F37':overall==='WARNING'?'#9A6700':'#CF222E'}; display:flex; align-items:center; justify-content:center; flex-shrink:0;">
        <i class="fas ${overall==='PASS'?'fa-check':'fa-exclamation-triangle'}" style="color:white; font-size:24px;"></i>
      </div>
      <div>
        <div style="font-size:20px; font-weight:700; color:${overall==='PASS'?'#1A7F37':overall==='WARNING'?'#9A6700':'#CF222E'};">
          ${overall==='PASS'?'✓ DESIGN ADEQUATE':overall==='WARNING'?'⚡ REVIEW REQUIRED':'❌ REDESIGN REQUIRED'}
        </div>
        <div style="font-size:13px; color:#656D76; margin-top:4px;">
          ${state.code} | ${state.colDesig} | ${state.N}×${state.B}×${state.tp}mm plate | ${state.supportType}
        </div>
      </div>
    </div>
    
    <!-- Design summary table -->
    <div style="background:#FFFFFF; border:1px solid #EAEEF2; border-radius:12px; overflow:hidden; margin-bottom:16px;">
      <div style="padding:12px 16px; border-bottom:1px solid #EAEEF2; font-size:15px; font-weight:600; color:#1F2328;">Check Summary</div>
      <div style="overflow-x:auto;">
        <table style="width:100%; border-collapse:collapse; font-size:13px;">
          <thead>
            <tr style="background:#F6F8FA;">
              <th style="padding:8px 12px; text-align:left; font-weight:600; color:#656D76; border-bottom:1px solid #EAEEF2;">Check</th>
              <th style="padding:8px 12px; text-align:right; font-weight:600; color:#656D76; border-bottom:1px solid #EAEEF2;">Utilisation</th>
              <th style="padding:8px 12px; text-align:center; font-weight:600; color:#656D76; border-bottom:1px solid #EAEEF2;">Bar</th>
              <th style="padding:8px 12px; text-align:center; font-weight:600; color:#656D76; border-bottom:1px solid #EAEEF2;">Status</th>
            </tr>
          </thead>
          <tbody>
            ${summaryChecks.map((ch,i) => `
              <tr style="border-bottom:1px solid #EAEEF2;">
                <td style="padding:10px 12px; color:#1F2328;">${ch.name}</td>
                <td style="padding:10px 12px; text-align:right; font-family:ui-monospace,monospace; font-size:12px; color:${ch.util>1?'#CF222E':ch.util>0.9?'#9A6700':'#1F2328'}; font-weight:600;">${(ch.util*100).toFixed(1)}%</td>
                <td style="padding:10px 12px; min-width:100px;">
                  <div class="util-bar"><div class="util-fill" style="width:${Math.min(ch.util*100,100)}%; background:${ch.util<=0.7?'#4AC26B':ch.util<=0.9?'#D4A72C':'#CF222E'};"></div></div>
                </td>
                <td style="padding:10px 12px; text-align:center;">
                  <span class="status-badge ${ch.pass?'badge-pass':'badge-redesign'}">${ch.pass?'✓ PASS':'❌ FAIL'}</span>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
    
    <!-- Design output -->
    ${stepCard('Final Design Output', 'RC-2: Plate dimensions confirmed as entered — not auto-adjusted', `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div style="padding:12px; background:#F6F8FA; border-radius:8px; border:1px solid #EAEEF2;">
          <div style="font-size:11px; font-weight:600; color:#8C959F; margin-bottom:8px; text-transform:uppercase;">Column</div>
          <div style="font-size:14px; font-weight:600; color:#1F2328;">${state.colDesig}</div>
          <div style="font-size:12px; color:#656D76; margin-top:4px;">d=${state.d}mm, bf=${state.bf}mm, tf=${state.tf}mm</div>
          <div style="font-size:12px; color:#656D76;">Grade: ${state.colGrade} (Fy=${state.colFy} MPa)</div>
        </div>
        <div style="padding:12px; background:#F6F8FA; border-radius:8px; border:1px solid #EAEEF2;">
          <div style="font-size:11px; font-weight:600; color:#8C959F; margin-bottom:8px; text-transform:uppercase;">Base Plate</div>
          <div style="font-size:14px; font-weight:600; color:#1F2328;">${state.N}×${state.B}×${state.tp}mm</div>
          <div style="font-size:12px; color:#656D76; margin-top:4px;">Grade: ${state.plateGrade} (Fy=${state.plateFy} MPa)</div>
          <div style="font-size:12px; color:${state.tp>=tp_req?'#1A7F37':'#CF222E'}; margin-top:4px;">${state.tp>=tp_req?'✓':'✗'} tp_req = ${tp_req.toFixed(1)}mm</div>
        </div>
        <div style="padding:12px; background:#F6F8FA; border-radius:8px; border:1px solid #EAEEF2;">
          <div style="font-size:11px; font-weight:600; color:#8C959F; margin-bottom:8px; text-transform:uppercase;">Concrete (${state.supportType})</div>
          <div style="font-size:14px; font-weight:600; color:#1F2328;">${state.concreteGrade} (fck=${state.fck} MPa)</div>
          <div style="font-size:12px; color:#656D76; margin-top:4px;">${state.supportType==='PEDESTAL'?`${state.pedL}×${state.pedB}×${state.pedD}mm pedestal`:`${state.slabTs}mm slab thickness`}</div>
          <div style="font-size:12px; color:#0969DA; margin-top:4px;">CF = ${CF.toFixed(3)}</div>
        </div>
        <div style="padding:12px; background:#F6F8FA; border-radius:8px; border:1px solid #EAEEF2;">
          <div style="font-size:11px; font-weight:600; color:#8C959F; margin-bottom:8px; text-transform:uppercase;">Anchor Bolts</div>
          <div style="font-size:14px; font-weight:600; color:#1F2328;">${state.anchorCount}×Ø${state.anchorDia}mm</div>
          <div style="font-size:12px; color:#656D76; margin-top:4px;">${state.anchorGrade}</div>
          <div style="font-size:12px; color:#656D76;">hef = ${state.hef}mm</div>
        </div>
      </div>
      
      <!-- Engineering notes RC-2, RC-3 -->
      <div class="p-3 rounded-lg" style="background:#DDF4FF; border:1px solid #54AEFF; font-size:12px; color:#0969DA; line-height:1.7;">
        <strong>Engineering Notes (RC-2, RC-3 Compliance):</strong><br>
        ✓ Plate dimensions confirmed as entered by user — NOT auto-adjusted (RC-2)<br>
        ✓ Axial load P = ${state.P} kN → ${state.P>0?'Compression':'state.P<0?"Uplift":"Shear dominant"'} per sign convention (RC-3)<br>
        ✓ Load combination: ${state.loadCombo} | Code: ${state.code}<br>
        ✓ Support type: ${state.supportType} — ${state.supportType==='PEDESTAL'?'Full ACI 318-19 Ch.17':'Reduced ACI 318-19 Sec 26.2'} applied
      </div>
    `)}
    
    <div class="flex flex-wrap justify-between gap-3 mt-2">
      <button onclick="prevStep()" class="btn-secondary"><i class="fas fa-arrow-left"></i> Back</button>
      <div class="flex gap-3">
        <button onclick="goToStep(1)" class="btn-secondary"><i class="fas fa-redo"></i> New Design</button>
        <button onclick="generateReport()" class="btn-primary"><i class="fas fa-file-pdf"></i> Generate PDF Report</button>
      </div>
    </div>`;
  
  updateRightPanel();
}

// ============================================================
// CALCULATIONS ENGINE (MOCK)
// ============================================================
