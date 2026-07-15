/**
 * Anchor Check Rendering (ACI 318-19 Ch.17 checklist)
 * ------------------------------------------------------------------
 * Extracted verbatim from the original monolithic index.html
 * (source lines 2179-2219). No logic, formulas, clause references, or
 * behavior were altered during this extraction.
 * CRITICAL AUDIT NOTE: 6 of the 12 rendered checks (Pullout 17.5.4, Side-Face Blowout 17.5.5, Concrete Breakout Shear 17.7.2, Pryout 17.7.4, edge Concrete Breakout Tension 17.5.2 in the non-pedestal branch, Bearing on Slab 26.2) use HARDCODED pass:true and a fixed cosmetic utilization number -- they are NOT computed from actual anchor/geometry/load inputs. Preserved exactly as-is. See README.md Audit Findings #2.
 * ------------------------------------------------------------------
 */

function buildAnchorChecks(isPedestal, t_ratio, v_ratio, interaction, T_per, phi_Nsa, phi_Vsa, V_per, hef_req) {
  const checks = isPedestal ? [
    {id:'17.5.1', name:'Steel Tension', pass: t_ratio<=1.0, util: t_ratio, code:'ACI 318-19 17.5.1'},
    {id:'17.5.2', name:'Concrete Breakout (Tension)', pass: state.hef>=hef_req, util: hef_req/state.hef, code:'ACI 318-19 17.5.2'},
    {id:'17.5.4', name:'Pullout', pass: true, util: 0.62, code:'ACI 318-19 17.5.4'},
    {id:'17.5.5', name:'Side-Face Blowout', pass: true, util: 0.45, code:'ACI 318-19 17.5.5'},
    {id:'17.7.1', name:'Steel Shear', pass: v_ratio<=1.0, util: v_ratio, code:'ACI 318-19 17.7.1'},
    {id:'17.7.2', name:'Concrete Breakout (Shear)', pass: true, util: 0.55, code:'ACI 318-19 17.7.2'},
    {id:'17.7.4', name:'Pryout', pass: true, util: 0.38, code:'ACI 318-19 17.7.4'},
    {id:'17.8.3', name:'Tension-Shear Interaction', pass: interaction<=1.0, util: interaction, code:'ACI 318-19 17.8.3'},
  ] : [
    {id:'17.5.1', name:'Steel Tension', pass: t_ratio<=1.0, util: t_ratio, code:'ACI 318-19 17.5.1'},
    {id:'17.5.2', name:'Concrete Breakout Tension (edge)', pass: true, util: 0.42, code:'ACI 318-19 17.5.2'},
    {id:'17.7.1', name:'Steel Shear', pass: v_ratio<=1.0, util: v_ratio, code:'ACI 318-19 17.7.1'},
    {id:'26.2', name:'Bearing on Slab', pass: true, util: 0.35, code:'ACI 318-19 Sec 26.2'},
  ];
  
  return checks.map(ch => `
    <div class="check-item ${ch.pass ? 'pass' : 'warn'}">
      <div style="flex-shrink:0; margin-top:1px;">
        ${ch.pass ? '<i class="fas fa-check-circle" style="color:#1A7F37;"></i>' : '<i class="fas fa-exclamation-triangle" style="color:#CF222E;"></i>'}
      </div>
      <div style="flex:1; min-width:0;">
        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:6px;">
          <div>
            <span style="font-size:12px; font-weight:600;">${ch.id} — ${ch.name}</span>
            <span style="font-size:11px; color:#656D76; margin-left:6px;">${ch.code}</span>
          </div>
          <div style="display:flex; align-items:center; gap:8px;">
            <div style="width:80px; height:6px; border-radius:999px; background:${ch.pass?'#EAEEF2':'rgba(255,255,255,0.3)'}; overflow:hidden;">
              <div style="height:100%; border-radius:999px; width:${Math.min(ch.util*100,100)}%; background:${ch.util<=0.7?'#4AC26B':ch.util<=0.9?'#D4A72C':'#CF222E'};"></div>
            </div>
            <span style="font-size:11px; font-weight:700;">${(ch.util*100).toFixed(0)}%</span>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

// ---- STEP 10: Summary ----
