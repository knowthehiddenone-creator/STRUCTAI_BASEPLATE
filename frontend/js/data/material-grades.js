/**
 * Material Grade Databases (Steel / Concrete / Anchor)
 * ------------------------------------------------------------------
 * Extracted verbatim from the original monolithic index.html
 * (source lines 744-779). No logic, formulas, clause references, or
 * behavior were altered during this extraction.
 * 
 * ------------------------------------------------------------------
 */

const STEEL_GRADES_IS = {
  'E250 (Fe410)': {fy:250, fu:410},
  'E300 (Fe440)': {fy:300, fu:440},
  'E350 (Fe490)': {fy:350, fu:490},
  'E410 (Fe540)': {fy:410, fu:540},
  'E450 (Fe570)': {fy:450, fu:570},
};
const STEEL_GRADES_AISC = {
  'A36':       {fy:248.2, fu:400},
  'A572-Gr50': {fy:344.7, fu:448.2},
  'A992':      {fy:344.7, fu:448.2},
  'A500-GrB':  {fy:317.2, fu:400},
};
const CONCRETE_IS = {
  'M20':{fck:20}, 'M25':{fck:25}, 'M30':{fck:30},
  'M35':{fck:35}, 'M40':{fck:40}, 'M50':{fck:50},
};
const CONCRETE_ACI = {
  '3000 psi (20.7 MPa)':{fck:20.7},
  '4000 psi (27.6 MPa)':{fck:27.6},
  '5000 psi (34.5 MPa)':{fck:34.5},
  '6000 psi (41.4 MPa)':{fck:41.4},
};
const ANCHOR_GRADES_IS = {
  'IS 1367 Class 4.6': {fy:240, fu:400, sizes:[12,16,20,24,30,36]},
  'IS 1367 Class 8.8': {fy:640, fu:800, sizes:[16,20,24,30,36,42,48]},
  'IS 1367 Class 10.9': {fy:900, fu:1000, sizes:[16,20,24,30,36]},
};
const ANCHOR_GRADES_AISC = {
  'ASTM F1554 Gr.36': {fy:248.2, fu:400, sizes_in:['1/2','5/8','3/4','7/8','1','1-1/4','1-1/2']},
  'ASTM F1554 Gr.55': {fy:379.2, fu:517.1, sizes_in:['1/2','5/8','3/4','7/8','1','1-1/4','1-1/2']},
  'ASTM F1554 Gr.105': {fy:723.9, fu:861.9, sizes_in:['3/4','7/8','1','1-1/4','1-1/2']},
  'ASTM A307': {fy:248.2, fu:413.7, sizes_in:['1/4','3/8','1/2','5/8','3/4','7/8','1']},
  'ASTM A325': {fy:634.7, fu:827.4, sizes_in:['1/2','5/8','3/4','7/8','1','1-1/4','1-1/2']},
};

