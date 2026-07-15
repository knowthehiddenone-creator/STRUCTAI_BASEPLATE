/**
 * Section Property Databases (IS + AISC)
 * ------------------------------------------------------------------
 * Extracted verbatim from the original monolithic index.html
 * (source lines 680-716). No logic, formulas, clause references, or
 * behavior were altered during this extraction.
 * 
 * ------------------------------------------------------------------
 */

const IS_SECTIONS = {
  'ISMB': {
    'ISMB 100': {d:100, bf:75, tf:7.5, tw:4.0},
    'ISMB 150': {d:150, bf:80, tf:7.6, tw:4.8},
    'ISMB 200': {d:200, bf:100, tf:10.8, tw:5.7},
    'ISMB 250': {d:250, bf:125, tf:12.5, tw:6.9},
    'ISMB 300': {d:300, bf:140, tf:13.1, tw:7.5},
    'ISMB 350': {d:350, bf:140, tf:14.2, tw:8.1},
    'ISMB 400': {d:400, bf:140, tf:16.0, tw:8.9},
    'ISMB 450': {d:450, bf:150, tf:17.4, tw:9.4},
    'ISMB 500': {d:500, bf:180, tf:17.2, tw:10.2},
  },
  'ISHB': {
    'ISHB 150': {d:150, bf:150, tf:9.0, tw:5.4},
    'ISHB 200': {d:200, bf:200, tf:9.0, tw:6.1},
    'ISHB 250': {d:250, bf:250, tf:9.7, tw:6.9},
    'ISHB 300': {d:300, bf:250, tf:10.6, tw:7.6},
  }
};

const AISC_SECTIONS = {
  'W-Shape': {
    'W8x31':  {d:203, bf:203, tf:11.0, tw:7.2},
    'W8x40':  {d:210, bf:205, tf:14.2, tw:8.1},
    'W10x49': {d:253, bf:254, tf:14.2, tw:8.6},
    'W10x68': {d:260, bf:256, tf:19.6, tw:10.0},
    'W12x53': {d:307, bf:254, tf:15.7, tw:9.4},
    'W12x72': {d:315, bf:255, tf:21.1, tw:10.9},
    'W14x68': {d:358, bf:254, tf:18.0, tw:10.5},
    'W14x90': {d:362, bf:257, tf:23.6, tw:11.2},
  },
  'HSS Square': {
    'HSS8x8x1/2': {d:203, bf:203, tf:12.7, tw:12.7},
    'HSS10x10x1/2': {d:254, bf:254, tf:12.7, tw:12.7},
  }
};

