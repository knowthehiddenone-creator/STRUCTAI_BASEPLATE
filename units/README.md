# units/ — no converters exist to migrate

The app has a visible "SI / US" toggle (`setUnits()`, now in
`frontend/js/forms/code-and-units.js`), but it only changes a button's
highlight color and a label string — see `README.md` (repo root) → Audit
Findings #4. No mm↔inch, kN↔kip, MPa↔ksi, or any other conversion function
exists anywhere in the source.

`american/`, `indian/`, and `converters/` are reserved structure for real
unit-conversion work if the toggle is meant to actually convert displayed
or stored values.
