/**
 * Step 2 — Natural Language Input
 * ------------------------------------------------------------------
 * Extracted verbatim from the original monolithic index.html
 * (source lines 1228-1306). No logic, formulas, clause references, or
 * behavior were altered during this extraction.
 * CRITICAL AUDIT NOTE: extractParams() (in this file) does NOT call any AI/LLM/API. It ignores the user's typed text and returns a fixed, hardcoded JSON object after an artificial 1200ms setTimeout delay. Preserved exactly as-is per instructions not to alter behavior. See README.md Audit Findings #1.
 * ------------------------------------------------------------------
 */

function renderStep2(c) {
  c.innerHTML = `
    <div style="margin-bottom:4px; font-size:12px; color:#8C959F;">Step 2 of 10</div>
    <h1 style="font-size:22px; font-weight:700; color:#1F2328; margin-bottom:4px;">Natural Language Input</h1>
    <p style="font-size:14px; color:#656D76; margin-bottom:20px;">Describe the design in plain text. AI extracts all parameters automatically.</p>
    
    ${stepCard('AI Parameter Extraction', 'Type or paste your design description below', `
      <textarea id="nl-input" style="width:100%; height:120px; padding:12px; font-size:13px; border:1px solid #D0D7DE; border-radius:8px; resize:vertical; font-family:inherit; line-height:1.6; outline:none;"
        placeholder="Example: Design a base plate for ISMB 300 column carrying 800 kN compression + 60 kNm moment + 40 kN shear. Use M30 concrete pedestal 600×600×800mm. Steel E250 grade. IS 800 LSM.">Design a base plate for ISMB 300 column carrying 800 kN compression with 60 kNm moment and 40 kN shear. M30 concrete pedestal 600×600mm. Steel E250. IS 800:2007 LSM code. Anchor bolts IS 1367 Class 8.8, M24.</textarea>
      
      <div class="flex items-center gap-3 mt-3">
        <button onclick="extractParams()" class="btn-primary"><i class="fas fa-wand-magic-sparkles"></i> Extract Parameters</button>
        <span id="extract-status" style="font-size:13px; color:#8C959F;"></span>
      </div>
      
      <div id="extracted-json" style="display:none; margin-top:16px;">
        <div class="calc-sheet">
          <div class="calc-sheet-header">
            <span style="font-size:12px; font-weight:600; color:#E6EDF3;">Extracted Parameters (JSON)</span>
            <span id="extract-badge" class="status-badge badge-pass" style="font-size:10px;">All fields found</span>
          </div>
          <div class="calc-sheet-body" id="json-display" style="max-height:280px; overflow-y:auto;"></div>
        </div>
        
        <div id="missing-data" style="margin-top:12px; display:none;"></div>
      </div>
    `)}
    
    <div class="flex justify-between mt-2">
      <button onclick="prevStep()" class="btn-secondary"><i class="fas fa-arrow-left"></i> Back</button>
      <button onclick="nextStep()" class="btn-primary">Next: Materials <i class="fas fa-arrow-right"></i></button>
    </div>`;
}

function extractParams() {
  const status = document.getElementById('extract-status');
  status.textContent = 'Extracting...';
  status.style.color = '#0969DA';
  
  setTimeout(() => {
    const extracted = {
      code: 'IS800', method: 'LSM', support_type: 'PEDESTAL',
      column: {designation: 'ISMB 300', d_mm: 300, bf_mm: 140, tf_mm: 13.1, tw_mm: 7.5},
      plate: {N_mm: 500, B_mm: 500, tp_mm: 25},
      pedestal: {L_mm: 600, B_mm: 600, D_mm: 800},
      loads: {
        P_kN: 800, note: '+800 → Compression',
        Mx_kNm: 60, My_kNm: 0, Vx_kN: 40, Vy_kN: 0,
        combo: 'ASCE 7-22 / IS 875 Combo 1: 1.5(DL+IL)'
      },
      materials: {
        column_steel: 'E250 (Fe410)', plate_steel: 'E250 (Fe410)',
        concrete: 'M30 (fck=30 MPa)'
      },
      anchors: {
        grade: 'IS 1367 Class 8.8', dia_mm: 24, count: 4,
        hef_mm: '16d = 384mm (uplift case preliminary)'
      },
      sign_convention: '+P = Compression (RC-3 compliant)',
    };
    
    // Apply to state
    Object.assign(state, {
      colDesig:'ISMB 300', d:300, bf:140, tf:13.1, tw:7.5,
      N:500, B:500, tp:25, pedL:600, pedB:600, pedD:800,
      P:800, Mx:60, My:0, Vx:40, Vy:0, fck:30,
    });
    
    status.textContent = '✓ All parameters extracted';
    status.style.color = '#1A7F37';
    
    const jsonDiv = document.getElementById('extracted-json');
    jsonDiv.style.display = 'block';
    document.getElementById('json-display').textContent = JSON.stringify(extracted, null, 2);
    updateQuickInfo();
  }, 1200);
}

// ---- STEP 3: Materials ----
