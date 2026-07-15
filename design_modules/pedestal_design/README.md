# design_modules/pedestal_design/ — not a separate module in source

Pedestal is handled as a support-type flag (`state.supportType === 'PEDESTAL'`) inside the base plate wizard, not a standalone calculator — see `design_modules/baseplate/README.md`.
Anchor sizing/checks are computed inline as part of the base plate flow (Steps 6 and 9) — see `design_modules/baseplate/README.md` — not as a standalone, reusable anchor design module.

Reserved structure for future work.
