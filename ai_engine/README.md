# ai_engine/ — not implemented

The app's "AI Parameter Extraction" (Step 2) does not call an LLM or any
API. See `README.md` (repo root) → Audit Findings #1, and
`frontend/js/pages/step2-nl-input.js` for the preserved stub.

There is no prompt template system, JSON parser beyond
`JSON.stringify()` for display, recommendation engine, or clause explainer
in the source. This folder is reserved structure for future work if real
LLM-backed extraction, recommendations, or clause explanations are built.
Per the original brief's own constraint ("the LLM must never perform
engineering calculations"), any future implementation here should call into
`calculations/` for numbers and use the model only for language tasks
(explanation, recommendation narrative, extraction-to-JSON).
