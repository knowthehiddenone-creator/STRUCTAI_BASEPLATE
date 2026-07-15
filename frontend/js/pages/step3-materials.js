/**
 * Step 3 — Materials
 * ------------------------------------------------------------------
 * Extracted verbatim from the original monolithic index.html
 * (source lines 1307-1401). No logic, formulas, clause references, or
 * behavior were altered during this extraction.
 * 
 * ------------------------------------------------------------------
 */

function renderStep3(c) {
  const isIS = state.code === 'IS800';
  const steelGrades = isIS ? STEEL_GRADES_IS : STEEL_GRADES_AISC;
  const concreteGrades = isIS ? CONCRETE_IS : CONCRETE_ACI;
  const steelKeys = Object.keys(steelGrades);
  const concreteKeys = Object.keys(concreteGrades);
  
  c.innerHTML = `
    <div style="margin-bottom:4px; font-size:12px; color:#8C959F;">Step 3 of 10</div>
    <h1 style="font-size:22px; font-weight:700; color:#1F2328; margin-bottom:4px;">Material Properties</h1>
    <p style="font-size:14px; color:#656D76; margin-bottom:20px;">Default grades pre-selected per RC-8. Click grade to auto-fill Fy and Fu.</p>
    
    <!-- Tab headers -->
    <div style="display:flex; border-bottom:1px solid #EAEEF2; margin-bottom:20px; gap:0; background:#FFFFFF; border-radius:8px 8px 0 0; border:1px solid #EAEEF2; border-bottom:none; padding:4px 4px 0;">
      <button class="tab-btn active" id="tab-btn-col" onclick="switchMaterialTab('col')">Column Steel</button>
      <button class="tab-btn" id="tab-btn-plate" onclick="switchMaterialTab('plate')">Plate Steel</button>
      <button class="tab-btn" id="tab-btn-conc" onclick="switchMaterialTab('conc')">Concrete</button>
    </div>
    
    <div id="mat-col" style="background:#FFFFFF; border:1px solid #EAEEF2; border-radius:0 8px 8px 8px; padding:20px; margin-bottom:20px;">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label class="form-label">Column Steel Grade <span style="color:#0969DA; font-size:10px;">RC-8: Pre-selected</span></label>
          <select class="form-select" id="col-grade" onchange="onColGradeChange(this.value)">
            ${steelKeys.map(k => `<option value="${k}" ${state.colGrade===k?'selected':''}>${k}</option>`).join('')}
          </select>
        </div>
        <div style="display:flex; gap:10px;">
          <div style="flex:1;">
            <label class="form-label">Fy (${isIS?'MPa':'ksi'})</label>
            <div style="position:relative;">
              <input class="form-input" id="col-fy" value="${state.colFy}" readonly>
            </div>
          </div>
          <div style="flex:1;">
            <label class="form-label">Fu (${isIS?'MPa':'ksi'})</label>
            <input class="form-input" id="col-fu" value="${state.colFu}" readonly>
          </div>
        </div>
        <div class="sm:col-span-2">
          <div class="p-3 rounded-lg" style="background:#DDF4FF; border:1px solid #54AEFF; font-size:12px; color:#0969DA;">
            ℹ RC-8: Grade auto-fills Fy and Fu. Values are read-only when standard grade selected.
            Material properties per ${isIS ? 'IS 2062:2011' : 'ASTM Standards'}.
          </div>
        </div>
      </div>
    </div>
    
    <div id="mat-plate" style="display:none; background:#FFFFFF; border:1px solid #EAEEF2; border-radius:0 8px 8px 8px; padding:20px; margin-bottom:20px;">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label class="form-label">Plate Steel Grade</label>
          <select class="form-select" id="plate-grade" onchange="onPlateGradeChange(this.value)">
            ${steelKeys.map(k => `<option value="${k}" ${state.plateGrade===k?'selected':''}>${k}</option>`).join('')}
          </select>
        </div>
        <div style="display:flex; gap:10px;">
          <div style="flex:1;"><label class="form-label">Fy (MPa)</label><input class="form-input" id="plate-fy" value="${state.plateFy}" readonly></div>
          <div style="flex:1;"><label class="form-label">Fu (MPa)</label><input class="form-input" id="plate-fu" value="${state.plateFu}" readonly></div>
        </div>
      </div>
    </div>
    
    <div id="mat-conc" style="display:none; background:#FFFFFF; border:1px solid #EAEEF2; border-radius:0 8px 8px 8px; padding:20px; margin-bottom:20px;">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label class="form-label">Concrete Grade</label>
          <select class="form-select" id="conc-grade" onchange="onConcGradeChange(this.value)">
            ${concreteKeys.map(k => `<option value="${k}" ${state.concreteGrade===k?'selected':''}>${k}</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="form-label">fck / f'c (MPa)</label>
          <input class="form-input" id="conc-fck" value="${state.fck}" readonly>
        </div>
        <div>
          <label class="form-label">Concrete Type</label>
          <select class="form-select"><option>Normal Weight (λ=1.0)</option><option>Lightweight (λ=0.75)</option></select>
        </div>
        <div>
          <label class="form-label">Cracked Concrete</label>
          <select class="form-select">
            <option>Cracked (conservative — ACI 318-19)</option>
            <option>Uncracked (if proven)</option>
          </select>
        </div>
      </div>
    </div>
    
    <div class="flex justify-between mt-2">
      <button onclick="prevStep()" class="btn-secondary"><i class="fas fa-arrow-left"></i> Back</button>
      <button onclick="nextStep()" class="btn-primary">Next: Geometry <i class="fas fa-arrow-right"></i></button>
    </div>`;
}

