/**
 * Step 6 — Anchors
 * ------------------------------------------------------------------
 * Extracted verbatim from the original monolithic index.html
 * (source lines 1774-1861). No logic, formulas, clause references, or
 * behavior were altered during this extraction.
 * 
 * ------------------------------------------------------------------
 */

function renderStep6(c) {
  const isIS = state.code === 'IS800';
  const anchorDb = isIS ? ANCHOR_GRADES_IS : ANCHOR_GRADES_AISC;
  const anchorGrades = Object.keys(anchorDb);
  const currentGradeProps = anchorDb[state.anchorGrade] || {};
  const sizes = currentGradeProps.sizes || currentGradeProps.sizes_in || [];
  
  c.innerHTML = `
    <div style="margin-bottom:4px; font-size:12px; color:#8C959F;">Step 6 of 10</div>
    <h1 style="font-size:22px; font-weight:700; color:#1F2328; margin-bottom:4px;">Anchor Bolt Design</h1>
    <p style="font-size:14px; color:#656D76; margin-bottom:20px;">Grade terminology: ${isIS ? 'IS 1367 Class 8.8 — M24' : 'ASTM F1554 Gr.55 — 1-1/4 in'}</p>
    
    ${stepCard('Anchor Properties', '', `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label class="form-label">Anchor Type</label>
          <select class="form-select">
            <option>Cast-in Headed</option>
            <option>Post-installed</option>
            <option>Cast-in Hooked</option>
          </select>
        </div>
        <div>
          <label class="form-label">Anchor Grade — ${isIS?'IS 1367':'ASTM'}</label>
          <select class="form-select" id="anc-grade" onchange="onAnchorGradeChange(this.value)">
            ${anchorGrades.map(g => `<option value="${g}" ${state.anchorGrade===g?'selected':''}>${g}</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="form-label">Diameter (${isIS?'mm':'in'})</label>
          <select class="form-select" id="anc-dia">
            ${sizes.map(s => `<option value="${s}" ${String(s)===String(state.anchorDia)?'selected':''}>${isIS?'M'+s:s+' in'}</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="form-label">Number of Anchors</label>
          <select class="form-select" id="anc-count">
            ${[4,6,8,12].map(n => `<option value="${n}" ${n===state.anchorCount?'selected':''}>${n} bolts</option>`).join('')}
          </select>
        </div>
      </div>
      
      <div class="p-3 rounded-lg mb-4" style="background:#DDF4FF; border:1px solid #54AEFF; font-size:12px; color:#0969DA;">
        ✓ Grade pre-selected: <strong>${state.anchorGrade}</strong>. 
        This grade is the standard ${isIS ? 'Indian standard high-strength anchor' : 'ASTM standard anchor'} per design code.
        Fy = ${currentGradeProps.fy || '—'} MPa, Fu = ${currentGradeProps.fu || '—'} MPa
      </div>
    `)}
    
    ${stepCard('Layout & Embedment', '', `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label class="form-label">Edge Distance ex, ey (mm)</label>
          <input class="form-input" id="anc-edge" value="${state.edgeDist}" onblur="state.edgeDist=parseFloat(this.value)||100;">
        </div>
        <div>
          <label class="form-label">Embedment Depth hef (mm)</label>
          <input class="form-input" id="anc-hef" value="${state.hef}" 
            placeholder="${state.P < 0 ? '16d = '+(state.anchorDia*16)+'mm (uplift)' : '12d = '+(state.anchorDia*12)+'mm'}">
          <div style="font-size:11px; color:#8C959F; margin-top:4px;">
            Preliminary: ${state.P < 0 ? '16d' : '12d'} = ${state.P < 0 ? state.anchorDia*16 : state.anchorDia*12}mm
          </div>
        </div>
        <div>
          <label class="form-label">Anchor Spacing Sx (mm)</label>
          <input class="form-input" placeholder="${Math.round(state.N*0.7)}mm (auto-suggested)">
        </div>
        <div>
          <label class="form-label">Anchor Spacing Sy (mm)</label>
          <input class="form-input" placeholder="${Math.round(state.B*0.7)}mm (auto-suggested)">
        </div>
      </div>
      
      ${state.anchorDia > state.tp ? `
        <div class="mt-4 p-3 rounded warn-3" style="font-size:12px;">
          <strong>⚠ RC-12 Warning:</strong> Anchor dia (${state.anchorDia}mm) > plate tp (${state.tp}mm). 
          Prying action and local bending concern. NOT a code failure — constructability issue. 
          <strong>Fix:</strong> Increase tp, add washer plate, or add stiffener.
        </div>
      ` : ''}
    `)}
    
    <div class="flex justify-between mt-2">
      <button onclick="prevStep()" class="btn-secondary"><i class="fas fa-arrow-left"></i> Back</button>
      <button onclick="runCalculations(); nextStep();" class="btn-primary">Calculate & Proceed <i class="fas fa-calculator"></i></button>
    </div>`;
}

