/**
 * Step 1 — Code & Project
 * ------------------------------------------------------------------
 * Extracted verbatim from the original monolithic index.html
 * (source lines 1113-1181). No logic, formulas, clause references, or
 * behavior were altered during this extraction.
 * 
 * ------------------------------------------------------------------
 */

function renderStep1(c) {
  c.innerHTML = `
    <div style="margin-bottom:4px; font-size:12px; color:#8C959F;">Step 1 of 10</div>
    <h1 style="font-size:22px; font-weight:700; color:#1F2328; margin-bottom:4px;">Design Basis & Project</h1>
    <p style="font-size:14px; color:#656D76; margin-bottom:20px;">Select design code, methodology, and enter project information.</p>
    
    ${stepCard('Design Code & Method', 'Selecting code instantly relabels all unit fields (RC-5)', `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label class="form-label">Design Code <span style="color:#CF222E;">*</span></label>
          <select class="form-select" id="sel-code" onchange="onCodeChange(this.value)">
            <option value="IS800" ${state.code==='IS800'?'selected':''}>IS 800:2007 (IS Standard)</option>
            <option value="AISC_LRFD" ${state.code==='AISC_LRFD'?'selected':''}>AISC 360-22 LRFD</option>
            <option value="AISC_ASD" ${state.code==='AISC_ASD'?'selected':''}>AISC 360-22 ASD</option>
          </select>
          <div id="code-unit-label" style="font-size:11px; color:#0969DA; margin-top:4px;"></div>
        </div>
        <div>
          <label class="form-label">Design Method</label>
          <input class="form-input" value="${state.code==='IS800' ? 'Limit State Method (LSM)' : state.code==='AISC_LRFD' ? 'LRFD — Load & Resistance Factor' : 'ASD — Allowable Stress Design'}" readonly>
        </div>
        <div>
          <label class="form-label">Load Type</label>
          <select class="form-select" id="sel-loadtype" onchange="state.loadType=this.value; updateCombos();">
            <option value="Factored">Factored Loads</option>
            <option value="Service">Service Loads</option>
          </select>
        </div>
        <div>
          <label class="form-label">Support Type <span style="color:#CF222E;">*</span></label>
          <select class="form-select" id="sel-support" onchange="state.supportType=this.value; updateQuickInfo();">
            <option value="PEDESTAL" ${state.supportType==='PEDESTAL'?'selected':''}>Pedestal (ACI Ch.17 Full)</option>
            <option value="SLAB" ${state.supportType==='SLAB'?'selected':''}>Slab on Grade (Reduced)</option>
          </select>
          <div style="font-size:11px; color:#0969DA; margin-top:4px;">
            ${state.supportType==='PEDESTAL' ? '✓ Full ACI 318-19 Chapter 17 — 8 checks' : '✓ ACI 318-19 Sec 26.2 — 4 reduced checks'}
          </div>
        </div>
      </div>
    `)}
    
    ${stepCard('Project Details', 'For report header', `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label class="form-label">Project Name</label>
          <input class="form-input" id="proj-name" placeholder="e.g. Industrial Building — Grid C3" value="Industrial Building — Column C3">
        </div>
        <div>
          <label class="form-label">Designer</label>
          <input class="form-input" placeholder="Sr. Structural Engineer" value="Sr. Structural Engineer">
        </div>
        <div>
          <label class="form-label">Revision</label>
          <input class="form-input" placeholder="R0" value="R0 — Final">
        </div>
        <div>
          <label class="form-label">Date</label>
          <input class="form-input" type="date" value="${new Date().toISOString().split('T')[0]}">
        </div>
      </div>
    `)}
    
    <div class="flex justify-end mt-2">
      <button onclick="nextStep()" class="btn-primary">Next: Materials <i class="fas fa-arrow-right"></i></button>
    </div>`;
  
  updateCodeUnitLabel();
}

