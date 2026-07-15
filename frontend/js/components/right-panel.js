/**
 * Right Panel (live utilization + warnings)
 * ------------------------------------------------------------------
 * Extracted verbatim from the original monolithic index.html
 * (source lines 2398-2491). No logic, formulas, clause references, or
 * behavior were altered during this extraction.
 * 
 * ------------------------------------------------------------------
 */

function updateRightPanel() {
  runCalculations();
  const r = state.results;
  if (!r) return;
  
  const overall = r.overall;
  const badge = document.getElementById('rp-overall-badge');
  if (badge) {
    badge.className = 'status-badge ' + (overall==='PASS'?'badge-pass':overall==='WARNING'?'badge-caution':'badge-redesign');
    badge.textContent = overall;
  }
  
  const checks = document.getElementById('rp-checks');
  if (checks) {
    checks.innerHTML = `
      <div style="margin-top:6px; display:flex; flex-direction:column; gap:4px;">
        <div style="display:flex; justify-content:space-between; font-size:12px;">
          <span>Bearing</span>
          <span class="${r.bearing.pass?'':''}">
            <span style="font-weight:600; color:${r.bearing.util<=0.7?'#1A7F37':r.bearing.util<=0.9?'#9A6700':'#CF222E'};">${(r.bearing.util*100).toFixed(0)}%</span>
          </span>
        </div>
        <div style="display:flex; justify-content:space-between; font-size:12px;">
          <span>Plate tp</span>
          <span style="font-weight:600; color:${r.plate_tp.util<=0.7?'#1A7F37':r.plate_tp.util<=0.9?'#9A6700':'#CF222E'};">${(r.plate_tp.util*100).toFixed(0)}%</span>
        </div>
        <div style="display:flex; justify-content:space-between; font-size:12px;">
          <span>Anchor T</span>
          <span style="font-weight:600; color:${r.anchor_tension.util<=0.7?'#1A7F37':r.anchor_tension.util<=0.9?'#9A6700':'#CF222E'};">${(r.anchor_tension.util*100).toFixed(0)}%</span>
        </div>
      </div>`;
  }
  
  const utilList = document.getElementById('rp-util-list');
  if (utilList) {
    const items = [
      {label:'Bearing', util:r.bearing.util},
      {label:'Plate tp', util:r.plate_tp.util},
      {label:'Anchor T', util:r.anchor_tension.util},
    ];
    utilList.innerHTML = items.map(item => `
      <div>
        <div style="display:flex; justify-content:space-between; font-size:12px; margin-bottom:4px;">
          <span style="color:#656D76;">${item.label}</span>
          <span style="font-weight:600; color:${item.util<=0.7?'#1A7F37':item.util<=0.9?'#9A6700':'#CF222E'};">${(item.util*100).toFixed(0)}%</span>
        </div>
        <div class="util-bar"><div class="util-fill" style="width:${Math.min(item.util*100,100)}%; background:${item.util<=0.7?'#4AC26B':item.util<=0.9?'#D4A72C':'#CF222E'};"></div></div>
      </div>
    `).join('');
  }
  
  const warningsEl = document.getElementById('rp-warnings');
  if (warningsEl) {
    const warns = [];
    if (!r.bearing.pass) warns.push({level:5, msg:'Concrete bearing FAILS'});
    if (!r.plate_tp.pass) warns.push({level:5, msg:'Plate thickness FAILS'});
    if (!r.anchor_tension.pass) warns.push({level:5, msg:'Anchor tension FAILS'});
    if (state.anchorDia > state.tp) warns.push({level:3, msg:`Anchor dia > plate tp — prying risk`});
    if (state.hef < (state.P<0 ? state.anchorDia*16 : state.anchorDia*12)) warns.push({level:3, msg:'Embedment may be insufficient'});
    
    if (warns.length === 0) {
      warningsEl.innerHTML = '<div style="font-size:12px; color:#1A7F37; display:flex; align-items:center; gap:6px;"><i class="fas fa-check-circle"></i> No warnings</div>';
    } else {
      warningsEl.innerHTML = warns.slice(0,4).map(w => `
        <div class="p-2 rounded warn-${w.level}" style="font-size:11px;">${w.msg}</div>
      `).join('');
    }
  }
}

// ============================================================
// QUICK INFO
// ============================================================
function updateQuickInfo() {
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  set('qi-code', state.code);
  set('qi-method', state.code==='IS800' ? 'LSM' : state.code==='AISC_LRFD' ? 'LRFD' : 'ASD');
  set('qi-col', state.colDesig);
  set('qi-plate', `${state.N}×${state.B}×${state.tp}mm`);
  set('qi-support', state.supportType);
  
  const condRow = document.getElementById('qi-cond-row');
  const condEl = document.getElementById('qi-cond');
  if (condRow && condEl) {
    condRow.style.display = 'block';
    if (state.P > 0) condEl.innerHTML = '<span class="sign-comp" style="font-size:10px;">Compression</span>';
    else if (state.P < 0) condEl.innerHTML = '<span class="sign-uplift" style="font-size:10px;">Uplift</span>';
    else condEl.innerHTML = '<span class="sign-shear" style="font-size:10px;">Shear</span>';
  }
}

// ============================================================
// MODALS
// ============================================================
