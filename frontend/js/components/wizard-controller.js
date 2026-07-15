/**
 * Wizard Controller (step nav, progress, sidebar)
 * ------------------------------------------------------------------
 * Extracted verbatim from the original monolithic index.html
 * (source lines 780-791, 1005-1112). No logic, formulas, clause references, or
 * behavior were altered during this extraction.
 * NOTE: STEPS constant (orig. lines 780-791) was relocated here from its original position, next to its only consumers (buildProgress/buildSidebar). This is the one deliberate re-ordering in this migration; see MIGRATION_REPORT.md.
 * ------------------------------------------------------------------
 */

const STEPS = [
  {n:1, label:'Code & Project'},
  {n:2, label:'NL Input'},
  {n:3, label:'Materials'},
  {n:4, label:'Geometry'},
  {n:5, label:'Loads'},
  {n:6, label:'Anchors'},
  {n:7, label:'Bearing'},
  {n:8, label:'Plate t'},
  {n:9, label:'Anchors Check'},
  {n:10, label:'Summary'},
];
function initApp() {
  buildProgress();
  buildSidebar();
  renderStep(state.currentStep);
  updateRightPanel();
}

function buildProgress() {
  const container = document.getElementById('prog-steps');
  container.innerHTML = '';
  const inner = document.createElement('div');
  inner.className = 'flex items-center gap-0';
  inner.style.cssText = 'min-width:600px; width:100%;';
  
  STEPS.forEach((s, i) => {
    const stepDiv = document.createElement('div');
    stepDiv.className = 'flex items-center gap-0';
    stepDiv.style.flex = '1';
    
    const circle = document.createElement('div');
    circle.className = 'step-circle ' + (s.n < state.currentStep ? 'done' : s.n === state.currentStep ? 'active' : '');
    circle.id = `step-circ-${s.n}`;
    circle.textContent = s.n < state.currentStep ? '✓' : s.n;
    circle.style.cursor = 'pointer';
    circle.title = s.label;
    circle.onclick = () => goToStep(s.n);
    
    const label = document.createElement('div');
    label.style.cssText = 'font-size:10px; color:#656D76; white-space:nowrap; margin-left:4px;';
    label.textContent = s.label;
    
    stepDiv.appendChild(circle);
    if (window.innerWidth > 640) stepDiv.appendChild(label);
    
    if (i < STEPS.length - 1) {
      const line = document.createElement('div');
      line.className = 'step-line' + (s.n < state.currentStep ? ' done' : '');
      line.style.cssText = 'flex:1; height:2px; margin:0 4px;';
      stepDiv.appendChild(line);
    }
    inner.appendChild(stepDiv);
  });
  container.appendChild(inner);
}

function buildSidebar() {
  const nav = document.getElementById('sidebar-nav');
  nav.innerHTML = '';
  STEPS.forEach(s => {
    const item = document.createElement('div');
    item.className = 'sidebar-item' + (s.n === state.currentStep ? ' active' : '');
    item.id = `nav-item-${s.n}`;
    item.onclick = () => goToStep(s.n);
    item.innerHTML = `
      <span style="width:20px; height:20px; border-radius:50%; background:${s.n < state.currentStep ? '#DAFBE1' : s.n === state.currentStep ? '#DDF4FF' : '#F6F8FA'}; 
        border:1px solid ${s.n < state.currentStep ? '#4AC26B' : s.n === state.currentStep ? '#54AEFF' : '#D0D7DE'};
        display:flex; align-items:center; justify-content:center; font-size:10px; font-weight:700; flex-shrink:0;
        color:${s.n < state.currentStep ? '#1A7F37' : s.n === state.currentStep ? '#0969DA' : '#8C959F'};">
        ${s.n < state.currentStep ? '✓' : s.n}
      </span>
      <span>${s.label}</span>`;
    nav.appendChild(item);
  });
}

function goToStep(n) {
  state.currentStep = n;
  buildProgress();
  buildSidebar();
  renderStep(n);
  document.getElementById('step-content').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function nextStep() { if (state.currentStep < 10) goToStep(state.currentStep + 1); }
function prevStep() { if (state.currentStep > 1) goToStep(state.currentStep - 1); }

// ============================================================
// STEP RENDERERS
// ============================================================
function renderStep(n) {
  const container = document.getElementById('step-content');
  container.innerHTML = '';
  updateQuickInfo();
  
  const stepFns = {
    1: renderStep1, 2: renderStep2, 3: renderStep3,
    4: renderStep4, 5: renderStep5, 6: renderStep6,
    7: renderStep7, 8: renderStep8, 9: renderStep9,
    10: renderStep10,
  };
  if (stepFns[n]) stepFns[n](container);
}

// ---- STEP CARD WRAPPER ----
function stepCard(title, subtitle, content) {
  return `
    <div style="background:#FFFFFF; border:1px solid #EAEEF2; border-radius:12px; overflow:hidden; margin-bottom:20px;">
      <div style="padding:16px 20px; border-bottom:1px solid #EAEEF2; display:flex; align-items:flex-start; justify-content:space-between;">
        <div>
          <h2 style="font-size:18px; font-weight:700; color:#1F2328; margin:0 0 2px;">${title}</h2>
          ${subtitle ? `<p style="font-size:13px; color:#656D76; margin:0;">${subtitle}</p>` : ''}
        </div>
      </div>
      <div style="padding:20px;">${content}</div>
    </div>`;
}

// ---- STEP 1: Code & Project ----
