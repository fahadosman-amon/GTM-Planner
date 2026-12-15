# Cadence GTM — Orchestrated B2B SaaS Planning Platform

An orchestrated annual and quarterly Go-To-Market (GTM) planning workspace for B2B SaaS companies, connecting Leadership top-down targets with bottom-up inputs across all five GTM functions:

- **Leadership Input Module**: Corporate ARR targets, NRR/GRR floors, budget & headcount caps, CAC payback / Magic Number guardrails, quarterly seasonality curves, allocation strategy, and revenue attribution models (`First-Touch`, `Shared Split`, `W-Shaped`).
- **Sales (Direct New Logo)**: AE headcount & hiring ramp, attainment, attrition, SDR/SE pod ratios, ACV, win rate, and outbound self-sourced pipeline share.
- **Marketing**: Team & program budget, demand gen vs. PLG split, CPL, MQL→SQO conversion, deal size, and channel mix quality weighting.
- **Partners / Resellers**: PAM headcount, MDF budget, active & recruited partner ramp, Resell vs. Co-Sell motion mix, and commission economics.
- **Self-Serve (SMB / PLG)**: Monthly signups, organic QoQ growth, activation & paid conversion rates, ARPA, SMB churn, and PQL handoff into Direct Sales.
- **Expansion (Customer Success)**: CSM & AM headcount, max ARR per CSM capacity guardrails, GRR, gross expansion, and CS vs. AM ownership split.
- **Allocation & Reconciliation Dashboard**: ARR bridge waterfall, quarterly pacing vs. seasonality curve, function allocation matrix (zero double-counting), cross-functional interlock diagnostics (pipeline starvation & CSM overload), actionable trade-off concessions, Auto-Orchestrate solver, and interactive RACI governance.

## Project Structure

- `index.html` — Standalone interactive web application (open directly in any browser or deploy via static hosting / GitHub Pages).
- `src/engine.js` — Deterministic GTM calculation, reconciliation, attribution, interlock, and auto-orchestration engine.
- `test/engine.test.js` — Unit test suite verifying SaaS math, attribution conservation, quarterly rollups, interlocks, and solver convergence.

## Running Locally & Tests

Open `index.html` directly in a browser (or serve with `npx serve .`), and run the engine test suite with:

```bash
npm test
```
