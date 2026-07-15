/**
 * Section lock / geometry validation handlers
 * ------------------------------------------------------------------
 * Extracted verbatim from the original monolithic index.html
 * (source lines 1576-1657). No logic, formulas, clause references, or
 * behavior were altered during this extraction.
 * 
 * ------------------------------------------------------------------
 */

function toggleSectionLock() {
  state.sectionLocked = !state.sectionLocked;
  renderStep(4);
}
function onColTypeChange(v) {
  state.colType = v;
  renderStep(4);
}
function onSectionChange(v) {
  if (state.manualDimsEdited) {
    state.pendingSectionChange = v;
    openModal('modal-section');
    return;
  }
  applySectionProps(v);
}
function confirmSectionOverride() {
  closeModal('modal-section');
  if (state.pendingSectionChange) {
    state.manualDimsEdited = false;
    applySectionProps(state.pendingSectionChange);
    state.pendingSectionChange = null;
    renderStep(4);
  }
}
function applySectionProps(v) {
  state.colDesig = v;
  const isIS = state.code === 'IS800';
  const db = isIS ? IS_SECTIONS[state.colType] : AISC_SECTIONS[state.colType];
  const props = db && db[v];
  if (props) {
    state.d = props.d; state.bf = props.bf;
    state.tf = props.tf; state.tw = props.tw;
    state.sectionLocked = true;
  }
  updateQuickInfo();
}
function onDimEdit() {
  const d = parseFloat(document.getElementById('dim-d').value);
  const bf = parseFloat(document.getElementById('dim-bf').value);
  if (!isNaN(d)) state.d = d;
  if (!isNaN(bf)) state.bf = bf;
  state.manualDimsEdited = true;
  state.colDesig = '(Manual)';
}
function validatePlateN(v) {
  const val = parseFloat(v);
  if (isNaN(val)) return;
  state.N = val;
  const Nmin = state.d + 100;
  if (val < Nmin) {
    document.getElementById('modal-msg').textContent = 
      `Plate length N = ${val}mm is less than N_min = ${Nmin}mm (column depth ${state.d}mm + 2×50mm projection). ` +
      `Per RC-2, the plate dimension is NOT auto-corrected. Please revise or explicitly confirm override.`;
    openModal('modal-platesize');
  }
  updateQuickInfo();
}
function validatePlateB(v) {
  const val = parseFloat(v);
  if (!isNaN(val)) state.B = val;
  updateQuickInfo();
}
function validateTp(v) {
  const val = parseFloat(v);
  if (!isNaN(val)) state.tp = val;
  if (val < 10) {
    showInlineWarn('Plate thickness tp < 10mm minimum. LEVEL 2 CAUTION.');
  }
}
function validatePedestal() {
  const L = parseFloat(document.getElementById('ped-L')?.value || state.pedL);
  const B = parseFloat(document.getElementById('ped-B')?.value || state.pedB);
  if (!isNaN(L)) state.pedL = L;
  if (!isNaN(B)) state.pedB = B;
}
function overridePlateSize() {
  state.overrideConfirmed = true;
  closeModal('modal-platesize');
}

// ---- STEP 5: Loads ----
