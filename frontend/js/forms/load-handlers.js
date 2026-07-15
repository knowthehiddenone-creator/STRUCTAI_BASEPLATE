/**
 * Load input / combo-selection handlers
 * ------------------------------------------------------------------
 * Extracted verbatim from the original monolithic index.html
 * (source lines 1746-1773). No logic, formulas, clause references, or
 * behavior were altered during this extraction.
 * 
 * ------------------------------------------------------------------
 */

function onPInput(v) {
  const val = parseFloat(v);
  if (isNaN(val)) return;
  state.P = val;
  const badge = document.getElementById('cond-badge');
  if (!badge) return;
  if (val > 0) badge.innerHTML = '<span class="sign-comp">✓ Compression</span>';
  else if (val < 0) badge.innerHTML = '<span class="sign-uplift">⚠ Uplift — Anchor tension required</span>';
  else badge.innerHTML = '<span class="sign-shear">⚡ Shear dominant</span>';
  updateQuickInfo();
}
function selectCombo(id, el) {
  document.querySelectorAll('.combo-row').forEach(r => {
    r.classList.remove('selected');
    const dot = r.querySelector('div[style*="border-radius:50%"]');
    if (dot) { dot.style.background = ''; dot.style.borderColor = '#D0D7DE'; dot.innerHTML=''; }
  });
  el.classList.add('selected');
  const dot = el.querySelector('div[style*="border-radius:50%"]');
  if (dot) {
    dot.style.background = '#0969DA'; dot.style.borderColor = '#0969DA';
    dot.innerHTML = '<svg style="width:10px;height:10px;margin:2px;" fill="white" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>';
  }
  state.loadCombo = id;
}
function updateCombos() {}

// ---- STEP 6: Anchors ----
