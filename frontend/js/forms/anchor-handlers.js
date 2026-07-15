/**
 * Anchor grade-change handler
 * ------------------------------------------------------------------
 * Extracted verbatim from the original monolithic index.html
 * (source lines 1862-1869). No logic, formulas, clause references, or
 * behavior were altered during this extraction.
 * 
 * ------------------------------------------------------------------
 */

function onAnchorGradeChange(g) {
  state.anchorGrade = g;
  const isIS = state.code === 'IS800';
  const db = isIS ? ANCHOR_GRADES_IS : ANCHOR_GRADES_AISC;
  renderStep(6);
}

// ---- STEP 7: Bearing Check ----
