/**
 * Code selection & unit-label handlers
 * ------------------------------------------------------------------
 * Extracted verbatim from the original monolithic index.html
 * (source lines 1182-1227). No logic, formulas, clause references, or
 * behavior were altered during this extraction.
 * NOTE: setUnits()/updateCodeUnitLabel() only toggle CSS classes and label text. No unit conversion math exists here or anywhere in the source app -- see AUDIT FINDINGS in README.md.
 * ------------------------------------------------------------------
 */

function onCodeChange(val) {
  state.code = val;
  // RC-5: auto-switch units
  if (val === 'IS800') {
    setUnits('SI');
    state.colGrade = 'E250 (Fe410)';
    state.plateGrade = 'E250 (Fe410)';
    state.concreteGrade = 'M30';
    state.anchorGrade = 'IS 1367 Class 8.8';
  } else {
    setUnits('US');
    state.colGrade = 'A992';
    state.plateGrade = 'A36';
    state.concreteGrade = '4000 psi (27.6 MPa)';
    state.anchorGrade = 'ASTM F1554 Gr.55';
  }
  updateCodeUnitLabel();
  updateQuickInfo();
}

function updateCodeUnitLabel() {
  const el = document.getElementById('code-unit-label');
  if (!el) return;
  const labels = {
    'IS800': '✓ Auto-switched to SI units: kN, kNm, mm, MPa',
    'AISC_LRFD': '✓ Auto-switched to US units: kips, kip-ft, in, ksi',
    'AISC_ASD': '✓ Auto-switched to US units: kips, kip-ft, in, ksi',
  };
  el.textContent = labels[state.code] || '';
}

function setUnits(u) {
  state.units = u;
  const si = document.getElementById('unit-si');
  const us = document.getElementById('unit-us');
  if (!si || !us) return;
  if (u === 'SI') {
    si.style.background = '#0969DA'; si.style.color = 'white';
    us.style.background = 'transparent'; us.style.color = '#656D76';
  } else {
    us.style.background = '#0969DA'; us.style.color = 'white';
    si.style.background = 'transparent'; si.style.color = '#656D76';
  }
}

// ---- STEP 2: NL Input ----
