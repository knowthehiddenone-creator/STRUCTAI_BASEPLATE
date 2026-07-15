/**
 * Material tab / grade-change handlers
 * ------------------------------------------------------------------
 * Extracted verbatim from the original monolithic index.html
 * (source lines 1402-1439). No logic, formulas, clause references, or
 * behavior were altered during this extraction.
 * 
 * ------------------------------------------------------------------
 */

function switchMaterialTab(tab) {
  ['col','plate','conc'].forEach(t => {
    document.getElementById('mat-'+t).style.display = t===tab ? 'block' : 'none';
    const btn = document.getElementById('tab-btn-'+t);
    if (btn) { btn.classList.toggle('active', t===tab); }
  });
}
function onColGradeChange(g) {
  state.colGrade = g;
  const db = state.code==='IS800' ? STEEL_GRADES_IS : STEEL_GRADES_AISC;
  const props = db[g];
  if (props) {
    state.colFy = props.fy; state.colFu = props.fu;
    document.getElementById('col-fy').value = props.fy;
    document.getElementById('col-fu').value = props.fu;
  }
}
function onPlateGradeChange(g) {
  state.plateGrade = g;
  const db = state.code==='IS800' ? STEEL_GRADES_IS : STEEL_GRADES_AISC;
  const props = db[g];
  if (props) {
    state.plateFy = props.fy; state.plateFu = props.fu;
    document.getElementById('plate-fy').value = props.fy;
    document.getElementById('plate-fu').value = props.fu;
  }
}
function onConcGradeChange(g) {
  state.concreteGrade = g;
  const db = state.code==='IS800' ? CONCRETE_IS : CONCRETE_ACI;
  const props = db[g];
  if (props) {
    state.fck = props.fck;
    document.getElementById('conc-fck').value = props.fck;
  }
}

// ---- STEP 4: Geometry ----
