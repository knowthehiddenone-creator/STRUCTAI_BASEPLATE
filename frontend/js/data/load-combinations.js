/**
 * Load Combination Tables (IS 800 LSM / AISC LRFD / AISC ASD)
 * ------------------------------------------------------------------
 * Extracted verbatim from the original monolithic index.html
 * (source lines 717-743). No logic, formulas, clause references, or
 * behavior were altered during this extraction.
 * 
 * ------------------------------------------------------------------
 */

const LOAD_COMBOS = {
  IS800_LSM_Factored: [
    {id:'C1', name:'Combo 1', formula:'1.5(DL+IL)', pf:1.5, mf:1.5, vf:1.5},
    {id:'C2', name:'Combo 2', formula:'1.5(DL+WL)', pf:1.5, mf:1.5, vf:1.5},
    {id:'C3', name:'Combo 3', formula:'1.2(DL+IL+WL)', pf:1.2, mf:1.2, vf:1.2},
    {id:'C4', name:'Combo 4 (Uplift)', formula:'0.9DL+1.5WL', pf:0.9, mf:1.5, vf:1.5, uplift:true},
    {id:'C5', name:'Combo 5 (Seismic)', formula:'0.9DL+1.5EL', pf:0.9, mf:1.5, vf:1.5, uplift:true},
  ],
  AISC_LRFD_Factored: [
    {id:'C1', name:'Combo 1', formula:'1.4D', pf:1.4, mf:1.4, vf:1.4},
    {id:'C2', name:'Combo 2', formula:'1.2D+1.6L', pf:1.2, mf:1.6, vf:1.6},
    {id:'C3', name:'Combo 3', formula:'1.2D+1.6Lr+L', pf:1.2, mf:1.6, vf:1.0},
    {id:'C4', name:'Combo 4', formula:'1.2D+1.0W+L', pf:1.2, mf:1.0, vf:1.0},
    {id:'C5', name:'Combo 5 (Uplift)', formula:'0.9D+1.0W', pf:0.9, mf:1.0, vf:1.0, uplift:true},
    {id:'C6', name:'Combo 6 (Seismic)', formula:'1.2D+1.0E+L', pf:1.2, mf:1.0, vf:1.0},
    {id:'C7', name:'Combo 7 (Seismic)', formula:'0.9D+1.0E', pf:0.9, mf:1.0, vf:1.0, uplift:true},
  ],
  AISC_ASD_Service: [
    {id:'C1', name:'Combo 1', formula:'D', pf:1.0, mf:1.0, vf:1.0},
    {id:'C2', name:'Combo 2', formula:'D+L', pf:1.0, mf:1.0, vf:1.0},
    {id:'C3', name:'Combo 3', formula:'D+Lr', pf:1.0, mf:1.0, vf:1.0},
    {id:'C4', name:'Combo 4', formula:'D+0.75L+0.75Lr', pf:1.0, mf:0.75, vf:0.75},
    {id:'C5', name:'Combo 5', formula:'D+0.6W', pf:1.0, mf:0.6, vf:0.6},
    {id:'C6', name:'Combo 6', formula:'0.6D+0.6W', pf:0.6, mf:0.6, vf:0.6, uplift:true},
  ],
};

