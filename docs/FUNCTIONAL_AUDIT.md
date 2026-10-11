# Functional audit — 2026-10-07

<!-- WORKSPACE-RECONCILIATION:2026-10-10 -->

Reconciliation 2026-10-10: [current details and actual task links](<WORKSPACE_RECONCILIATION.md>) · [flow plans and scoped results](<APP_FLOWS.md>). Historical audit instructions below retain their dates; the linked current records govern next work.

Full explicitly USER selected. Purpose: static intuition-first curriculum, distinct from the AI voice-teaching app. Classification: functional curriculum prototype pending learner/educator/device acceptance; not production-certified, no archive action.

## Platforms and actual flows

| Platform | Result |
|---|---|
| Desktop web, Next dev | All18lesson routes /17distinct exploration types exercised; intro all8steps/disclosures/resources/Escape/keyboard/Finish; graph wrong/correct quiz feedback; glossary search5/0/Clear15; roadmap four paths22/11/12/14cards |
| Production static web | Normal rebuild/export PASS;28exported HTML routes200, CSS MIME, missing/private files404, POST405, HEAD200, encoded traversal403; actual cold hash/interactions, glossary-to-lesson link, custom404 and invalidhash999→1 |
| Desktop phone viewport390×844 | Lesson sliders/resources and final vector/matrix boundary retests PASS within tested scope; no horizontal overflow. Not physical Safari |
| Desktop tablet viewport1024×768 | Roadmap filter/pressed state/render PASS; not physical iPad |
| Physical iPhone | Prior fresh device list connected; Safari/touch UNVERIFIED |
| Physical iPad | Fresh list tunnel unavailable; physicalSafari UNAVAILABLE |
| Native Mac/iOS/Tauri/Electron | No configured targets |

## Repairs and evidence

- Cold saved-step links caused server/client hydration mismatch. Static initial render now matches; hash restores after hydration. Before test FAIL; after test and actual cold production browser PASS with no recorded console errors.
- ArrowRight inside resources changed the background step. Modal-aware keyboard guard keeps the step unchanged; actual drawer and regression checks passed.
- Empty glossary search yielded a blank grid. It now announces result count/no matches and offers Clear; real5/0/15results and production eigenvector1→lesson navigation passed.
- Roadmap buttons in an incomplete tablist lacked exposed state. Group/aria-pressed semantics now reflect the selected filter; actual tablet retest passed.
- Allowed translated vectors, scaled sums and transformed squares exceeded SVG frames. Three geometry regressions failed before; adaptive matching scale/axis domains passed after. Actual production phone-size matrix vertices and exact vector sum(15,15) fit the frames. A before-fix sum endpoint wasx560 outside width360.
- Three lesson instructions promised direct SVG dragging while controls are sliders; wording now describes implemented controls.
- npmstart failed because nextstart does not support staticexport. Dependency-free Node static serving now works with the normal build, correct assets/routes/custom404 and root-bound path checks.

Controls produce changed numbers or SVG geometry and finite boundary output. Independent spot checks include vector(-6,6) magnitude8.49, negative scaling, sum(15,15), growth2exp(3.6)≈73.2, perpendicular dot0/opposite dotnegative, singular basis determinant0/non-eigen45°, and following a fit hint reduced error0.024→0.005. This is not exhaustive mathematical/visual proof.

## Persistence, validation and remaining work

Bookmark URL hash restores lesson step after reload and cold tab open. Exploration settings, quiz choices and completion reset on leaving/reload. No learner storage/account/backend/import/export/sync exists; durable progress requires a scope decision, not a fabricated persistence pass.

Final10tests/five files, TypeScript, static server syntax and normal production rebuild pass using existing installed dependencies. Clean dependency install/real hosting deployment remain unverified. Physical Safari, screen-reader/touch, full reduced-motion/accessibility, beginner usefulness and all18lesson/quiz correctness require explicit USER acceptance.

All own dev/static servers and working tabs closed; viewport reset. Screenshots in ../Media/ and stable README image in images/functional-vector-sum.jpg are actual flow captures, registered by hash in Better Workspace. No image classification/polish pass. Results, raw controls, roadmap filters, HTTP checks, failing/passing logs and original source backups are under /Users/zacharysturman/Library/Logs/BetterWorkspace/FunctionalAudit/2026-10-05/learn-math-*. [Next steps](NEXT_STEPS.md).
