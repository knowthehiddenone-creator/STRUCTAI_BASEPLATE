/**
 * App State
 * ------------------------------------------------------------------
 * Extracted verbatim from the original monolithic index.html
 * (source lines 626-679). No logic, formulas, clause references, or
 * behavior were altered during this extraction.
 * 
 * ------------------------------------------------------------------
 */

const state = {
  code: 'IS800',
  method: 'LSM',
  loadType: 'Factored',
  units: 'SI',
  currentStep: 1,
  manualDimsEdited: false,
  sectionLocked: true,
  pendingSectionChange: null,
  overrideConfirmed: false,
  
  // Inputs
  colType: 'ISMB',
  colDesig: 'ISMB 300',
  d: 300, bf: 140, tf: 13.1, tw: 7.5,
  N: 500, B: 500, tp: 25,
  pedL: 600, pedB: 600, pedD: 800,
  slabTs: 300,
  supportType: 'PEDESTAL',
  
  // Loads
  P: 800,   // kN
  Mx: 60,   // kNm
  My: 0,
  Vx: 40,
  Vy: 0,
  loadCombo: 'Combo 1',
  
  // Materials
  colGrade: 'E250 (Fe410)',
  plateGrade: 'E250 (Fe410)',
  concreteGrade: 'M30',
  colFy: 250, colFu: 410,
  plateFy: 250, plateFu: 410,
  fck: 30,
  
  // Anchors
  anchorType: 'Cast-in',
  anchorGrade: 'IS 1367 Class 8.8',
  anchorDia: 24,
  anchorCount: 4,
  edgeDist: 100,
  hef: 400,
  
  // Welds
  weldSize: 10,
  weldLength: 600,
  electrode: 'E41XX',
  
  // Results
  results: null,
};

// Section databases
