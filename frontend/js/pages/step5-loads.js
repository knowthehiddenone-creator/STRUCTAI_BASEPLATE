/**
 * Step 5 — Loads
 * ------------------------------------------------------------------
 * Extracted verbatim from the original monolithic index.html
 * (source lines 1658-1745). No logic, formulas, clause references, or
 * behavior were altered during this extraction.
 * 
 * ------------------------------------------------------------------
 */

function renderStep5(c) {
  const isIS = state.code === 'IS800';
  const comboKey = isIS ? 'IS800_LSM_Factored' : (state.code==='AISC_LRFD' ? 'AISC_LRFD_Factored' : 'AISC_ASD_Service');
  const combos = LOAD_COMBOS[comboKey] || LOAD_COMBOS['IS800_LSM_Factored'];
  
  const Psigned = state.P;
  const condBadge = Psigned > 0 
    ? '<span class="sign-comp">✓ Compression</span>'
    : Psigned < 0 
    ? '<span class="sign-uplift">⚠ Uplift — Anchor tension required</span>'
    : '<span class="sign-shear">⚡ Shear dominant</span>';
  
  const units = state.units === 'SI' ? {f:'kN', m:'kNm', v:'kN'} : {f:'kips', m:'kip-ft', v:'kips'};
  
  c.innerHTML = `
    <div style="margin-bottom:4px; font-size:12px; color:#8C959F;">Step 5 of 10</div>
    <h1 style="font-size:22px; font-weight:700; color:#1F2328; margin-bottom:4px;">Loads & Combinations</h1>
    <p style="font-size:14px; color:#656D76; margin-bottom:20px;">RC-3: +P=Compression, −P=Uplift. RC-4: Combos auto-loaded for selected code.</p>
    
    ${stepCard('Load Input — Sign Convention (RC-3)', '+P = Compression &nbsp;|&nbsp; −P = Uplift/Tension', `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label class="form-label">Axial Load P (${units.f})</label>
          <div style="position:relative;">
            <input class="form-input" id="load-P" value="${state.P}" oninput="onPInput(this.value)" onblur="onPInput(this.value)">
          </div>
          <div style="margin-top:6px; display:flex; align-items:center; gap:8px;">
            <span style="font-size:11px; color:#656D76;">Condition:</span>
            <span id="cond-badge">${condBadge}</span>
          </div>
          <div style="font-size:11px; color:#8C959F; margin-top:4px;">No radio button — sign drives condition (RC-3)</div>
        </div>
        <div>
          <label class="form-label">Moment Mx (${units.m})</label>
          <input class="form-input" id="load-Mx" value="${state.Mx}" onblur="state.Mx=parseFloat(this.value)||0;">
        </div>
        <div>
          <label class="form-label">Moment My (${units.m})</label>
          <input class="form-input" id="load-My" value="${state.My}" onblur="state.My=parseFloat(this.value)||0;">
        </div>
        <div>
          <label class="form-label">Shear Vx (${units.v})</label>
          <input class="form-input" id="load-Vx" value="${state.Vx}" onblur="state.Vx=parseFloat(this.value)||0;">
        </div>
        <div>
          <label class="form-label">Shear Vy (${units.v})</label>
          <input class="form-input" id="load-Vy" value="${state.Vy}" onblur="state.Vy=parseFloat(this.value)||0;">
        </div>
      </div>
    `)}
    
    ${stepCard(`Load Combinations — ${isIS?'IS 875 / IS 1893':'ASCE 7-22'} (RC-4)`, 'Auto-populated for selected code and method. Click a row to select.', `
      <div style="font-size:12px; color:#8C959F; margin-bottom:10px;">
        Code: <strong>${state.code}</strong> | Type: <strong>${state.loadType} loads</strong>
        <span style="margin-left:8px; color:#0969DA;">Auto-populated per RC-4</span>
      </div>
      <div style="display:flex; flex-direction:column; gap:6px;">
        ${combos.map((combo, i) => `
          <div class="combo-row ${i===0?'selected':''} ${combo.uplift?'':''}${i===1?'combo-governing':''}" 
               onclick="selectCombo('${combo.id}', this)"
               style="${combo.uplift?'border-color:#FF8182; background:#FFEBE9;':''}">
            <div style="width:18px; height:18px; border-radius:50%; border:2px solid; flex-shrink:0;
                        ${i===0?'background:#0969DA; border-color:#0969DA;':'border-color:#D0D7DE;'}">
              ${i===0 ? '<svg style="width:10px;height:10px;margin:2px;" fill="white" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>' : ''}
            </div>
            <div style="flex:1; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:6px;">
              <div>
                <span style="font-size:12px; font-weight:600; color:${combo.uplift?'#CF222E':'#1F2328'};">${combo.name}${combo.uplift?' (Uplift check)':''}</span>
                <span style="font-size:12px; color:#656D76; margin-left:8px;">${combo.formula}</span>
              </div>
              <div style="display:flex; gap:8px; font-size:11px; font-family:ui-monospace,monospace; color:#8C959F;">
                <span>P=${(state.P*combo.pf).toFixed(0)}${units.f}</span>
                <span>M=${(state.Mx*combo.mf).toFixed(0)}${units.m}</span>
                <span>V=${(state.Vx*combo.vf).toFixed(0)}${units.v}</span>
              </div>
            </div>
            ${i===1?'<span style="font-size:10px; background:#DDF4FF; color:#0969DA; padding:2px 6px; border-radius:4px; font-weight:600;">GOVERNING</span>':''}
          </div>
        `).join('')}
      </div>
    `)}
    
    <div class="flex justify-between mt-2">
      <button onclick="prevStep()" class="btn-secondary"><i class="fas fa-arrow-left"></i> Back</button>
      <button onclick="nextStep()" class="btn-primary">Next: Anchors <i class="fas fa-arrow-right"></i></button>
    </div>`;
}

