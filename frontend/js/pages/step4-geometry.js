/**
 * Step 4 — Geometry
 * ------------------------------------------------------------------
 * Extracted verbatim from the original monolithic index.html
 * (source lines 1440-1575). No logic, formulas, clause references, or
 * behavior were altered during this extraction.
 * 
 * ------------------------------------------------------------------
 */

function renderStep4(c) {
  const isIS = state.code === 'IS800';
  const colTypeSections = isIS ? IS_SECTIONS : AISC_SECTIONS;
  const colTypes = Object.keys(colTypeSections);
  const currentSections = colTypeSections[isIS ? 'ISMB' : 'W-Shape'] || {};
  const sectionKeys = Object.keys(currentSections);
  
  const N_min = state.d + 100;
  const B_min = state.bf + 100;
  const NWarn = state.N < N_min;
  const BWarn = state.B < B_min;
  
  c.innerHTML = `
    <div style="margin-bottom:4px; font-size:12px; color:#8C959F;">Step 4 of 10</div>
    <h1 style="font-size:22px; font-weight:700; color:#1F2328; margin-bottom:4px;">Geometry & Dimensions</h1>
    <p style="font-size:14px; color:#656D76; margin-bottom:20px;">Column section selection locks dimensions (RC-6). Plate size validates on blur (RC-1, RC-2).</p>
    
    ${stepCard('Column Section', 'RC-7: Column type directly filters section library', `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label class="form-label">Column Type → Section Linked (RC-7)</label>
          <select class="form-select" id="col-type" onchange="onColTypeChange(this.value)">
            ${colTypes.map(t => `<option value="${t}" ${state.colType===t?'selected':''}>${t}</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="form-label">Section Designation</label>
          <select class="form-select" id="col-desig" onchange="onSectionChange(this.value)">
            ${sectionKeys.map(s => `<option value="${s}" ${state.colDesig===s?'selected':''}>${s}</option>`).join('')}
          </select>
        </div>
      </div>
      
      <!-- Section lock notice RC-6 -->
      <div class="p-3 rounded-lg mb-4 flex items-center justify-between" style="background:#FFF8C5; border:1px solid #D4A72C;">
        <div style="font-size:12px; color:#7D4E00; display:flex; align-items:center; gap:8px;">
          <i class="fas fa-lock" style="font-size:12px;"></i>
          <span><strong>RC-6: Section dimensions locked.</strong> Auto-populated from IS 808:1989. Click Edit to unlock.</span>
        </div>
        <button id="lock-btn" onclick="toggleSectionLock()" style="font-size:11px; padding:4px 10px; background:#FFFFFF; border:1px solid #D4A72C; border-radius:4px; color:#9A6700; cursor:pointer;">
          ${state.sectionLocked ? '<i class="fas fa-lock-open" style="margin-right:4px;"></i>Edit Manually' : '<i class="fas fa-lock" style="margin-right:4px;"></i>Lock'}
        </button>
      </div>
      
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div>
          <label class="form-label">d (depth) mm</label>
          <input class="form-input" id="dim-d" value="${state.d}" ${state.sectionLocked?'readonly':''} onblur="onDimEdit()">
        </div>
        <div>
          <label class="form-label">bf (flange width) mm</label>
          <input class="form-input" id="dim-bf" value="${state.bf}" ${state.sectionLocked?'readonly':''} onblur="onDimEdit()">
        </div>
        <div>
          <label class="form-label">tf (flange thickness) mm</label>
          <input class="form-input" id="dim-tf" value="${state.tf}" ${state.sectionLocked?'readonly':''} onblur="onDimEdit()">
        </div>
        <div>
          <label class="form-label">tw (web thickness) mm</label>
          <input class="form-input" id="dim-tw" value="${state.tw}" ${state.sectionLocked?'readonly':''} onblur="onDimEdit()">
        </div>
      </div>
    `)}
    
    ${stepCard('Base Plate Dimensions', 'RC-1: Validates on blur. RC-2: Never auto-adjusted.', `
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
        <div>
          <label class="form-label">Plate Length N (mm)</label>
          <div style="position:relative;">
            <input class="form-input ${NWarn?'error':''}" id="plate-N" value="${state.N}" onblur="validatePlateN(this.value)">
          </div>
          ${NWarn ? `<div class="mt-1 p-2 rounded warn-3" style="font-size:11px;">⚠ N=${state.N}mm < N_min≈${N_min}mm. <strong>NOT auto-adjusted (RC-2).</strong> Revise or override.</div>` : `<div style="font-size:11px; color:#1A7F37; margin-top:4px;">✓ N_min=${N_min}mm — OK</div>`}
        </div>
        <div>
          <label class="form-label">Plate Width B (mm)</label>
          <input class="form-input ${BWarn?'error':''}" id="plate-B" value="${state.B}" onblur="validatePlateB(this.value)">
          ${BWarn ? `<div class="mt-1 p-2 rounded warn-3" style="font-size:11px;">⚠ B=${state.B}mm < B_min≈${B_min}mm.</div>` : `<div style="font-size:11px; color:#1A7F37; margin-top:4px;">✓ B_min=${B_min}mm — OK</div>`}
        </div>
        <div>
          <label class="form-label">Plate Thickness tp (mm)</label>
          <input class="form-input" id="plate-tp" value="${state.tp}" onblur="validateTp(this.value)">
          <div style="font-size:11px; color:#8C959F; margin-top:4px;">Min 10mm required</div>
        </div>
      </div>
      
      <div class="p-3 rounded-lg" style="background:#DDF4FF; border:1px solid #54AEFF; font-size:12px; color:#0969DA;">
        <strong>RC-1:</strong> Fields validate on blur (not on submit). 
        <strong>RC-2:</strong> Plate dimensions are NEVER automatically adjusted — you must explicitly confirm any warning.
      </div>
    `)}
    
    ${stepCard('Support Geometry — ' + state.supportType, 'RC-10: Pedestal and Slab have genuinely different calculation paths', `
      ${state.supportType === 'PEDESTAL' ? `
        <div class="p-3 rounded-lg mb-4" style="background:#DDF4FF; border:1px solid #54AEFF; font-size:12px; color:#0969DA;">
          ✓ PEDESTAL MODE — ACI 318-19 Chapter 17: All 8 checks + Full confinement CF = min(√(A2/A1), 2.0)
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label class="form-label">Pedestal Length Lp (mm) <span style="color:#CF222E;">*</span></label>
            <input class="form-input" id="ped-L" value="${state.pedL}" onblur="validatePedestal()">
            ${state.pedL < state.N ? `<div class="mt-1 warn-3 p-1 rounded" style="font-size:11px;">⚠ Lp < plate N</div>` : '<div style="font-size:11px;color:#1A7F37;margin-top:4px;">✓ OK</div>'}
          </div>
          <div>
            <label class="form-label">Pedestal Width Bp (mm) <span style="color:#CF222E;">*</span></label>
            <input class="form-input" id="ped-B" value="${state.pedB}" onblur="validatePedestal()">
            ${state.pedB < state.B ? `<div class="mt-1 warn-3 p-1 rounded" style="font-size:11px;">⚠ Bp < plate B</div>` : '<div style="font-size:11px;color:#1A7F37;margin-top:4px;">✓ OK</div>'}
          </div>
          <div>
            <label class="form-label">Pedestal Depth Dp (mm) <span style="color:#CF222E;">*</span></label>
            <input class="form-input" id="ped-D" value="${state.pedD}">
          </div>
        </div>
      ` : `
        <div class="p-3 rounded-lg mb-4" style="background:#FFF8C5; border:1px solid #D4A72C; font-size:12px; color:#7D4E00;">
          ⚡ SLAB ON GRADE MODE — ACI 318-19 Section 26.2: 4 reduced checks. CF = 1.0 (conservative). Thickness governs.
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="form-label">Slab Thickness ts (mm) <span style="color:#CF222E;">*</span></label>
            <input class="form-input" id="slab-ts" value="${state.slabTs}">
            <div style="font-size:11px; color:#8C959F; margin-top:4px;">Governs anchor embedment: hef ≤ ts − 75mm</div>
          </div>
          <div>
            <label class="form-label">Edge Distance from Slab Edge (mm)</label>
            <input class="form-input" placeholder="Optional — for breakout check">
          </div>
        </div>
      `}
    `)}
    
    <div class="flex justify-between mt-2">
      <button onclick="prevStep()" class="btn-secondary"><i class="fas fa-arrow-left"></i> Back</button>
      <button onclick="nextStep()" class="btn-primary">Next: Loads <i class="fas fa-arrow-right"></i></button>
    </div>`;
}

