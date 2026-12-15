import test from 'node:test';
import assert from 'node:assert/strict';
import { SCENARIOS, evaluatePlan, autoOrchestratePlan, normalizeSeasonality } from '../src/engine.js';

test('normalizeSeasonality always sums to 100', () => {
  const norm = normalizeSeasonality([10, 20, 30, 40]);
  assert.equal(Math.round(norm.reduce((a, b) => a + b, 0)), 100);
  const uneven = normalizeSeasonality([1, 2, 3, 4]);
  assert.ok(Math.abs(uneven.reduce((a, b) => a + b, 0) - 100) < 1e-6);
});

test('all scenarios evaluate cleanly with positive realistic SaaS metrics', () => {
  for (const [key, scenario] of Object.entries(SCENARIOS)) {
    const result = evaluatePlan(scenario);
    assert.ok(result.summary.bottomUpNetNewArr > 0, `${key}: bottomUpNetNewArr should be > 0`);
    assert.ok(result.summary.totalBudgetAsk > 0, `${key}: totalBudgetAsk should be > 0`);
    assert.ok(result.summary.magicNumber > 0.4 && result.summary.magicNumber < 2.5, `${key}: magicNumber realistic (${result.summary.magicNumber.toFixed(2)})`);
    assert.ok(result.summary.cacPaybackMonths > 6 && result.summary.cacPaybackMonths < 36, `${key}: cacPaybackMonths realistic (${result.summary.cacPaybackMonths.toFixed(1)})`);
    console.log(
      `[${key}] Net New ARR: $${(result.summary.bottomUpNetNewArr / 1e6).toFixed(2)}M / $${(result.summary.targetNetNewArr / 1e6).toFixed(2)}M | Budget: $${(result.summary.totalBudgetAsk / 1e6).toFixed(2)}M / $${(result.summary.budgetCap / 1e6).toFixed(2)}M | HC: ${result.summary.totalHeadcountAsk}/${result.summary.headcountCap} | PipeCov: ${result.interlocks.pipeline.coverageRatio.toFixed(2)}x | CSM Load: ${result.interlocks.csmCapacity.utilizationPct.toFixed(0)}% | Magic: ${result.summary.magicNumber.toFixed(2)}x | Payback: ${result.summary.cacPaybackMonths.toFixed(1)}mo`
    );
  }
});

test('quarterly ARR sums exactly to annual bottom-up Net New ARR and quarterly targets sum to annual target', () => {
  const res = evaluatePlan(SCENARIOS.base);
  const qSumArr = res.quarters.reduce((sum, q) => sum + q.totalArr, 0);
  const qSumTarget = res.quarters.reduce((sum, q) => sum + q.targetArr, 0);
  assert.ok(Math.abs(qSumArr - res.summary.bottomUpNetNewArr) < 1, 'Quarterly ARR sum must match annual');
  assert.ok(Math.abs(qSumTarget - res.summary.targetNetNewArr) < 1, 'Quarterly Target sum must match annual');
});

test('attributed ARR sums to 100% of bottom-up Net New ARR across all attribution models (no double-counting)', () => {
  for (const model of ['first_touch', 'shared', 'w_shaped']) {
    const plan = structuredClone(SCENARIOS.base);
    plan.leadership.attributionModel = model;
    const res = evaluatePlan(plan);
    const attrSum = Object.values(res.attributedArr).reduce((a, b) => a + b, 0);
    assert.ok(
      Math.abs(attrSum - res.summary.bottomUpNetNewArr) < 1,
      `${model}: attributed ARR sum (${attrSum}) must equal bottom-up ARR (${res.summary.bottomUpNetNewArr})`
    );
  }
});

test('pipeline starvation interlock reduces effective Sales ARR and surfaces tradeoff', () => {
  const plan = structuredClone(SCENARIOS.base);
  plan.marketing.programBudget = 500000; // drastically cut demand gen
  plan.sales.outboundSelfSourcePct = 15;
  const res = evaluatePlan(plan);
  assert.ok(res.interlocks.pipeline.gap < 0, 'Should detect negative pipeline gap');
  assert.ok(res.details.sales.pipelineConstrainedArrLoss > 0, 'Should constrain Sales ARR when pipeline-starved');
  assert.ok(res.tradeoffs.some((t) => t.id === 'fix_pipeline_gap'), 'Should emit fix_pipeline_gap tradeoff');
});

test('CSM overload interlock detects churn risk when CSM count is too low', () => {
  const plan = structuredClone(SCENARIOS.base);
  plan.expansion.csmHeadcount = 10; // way below Ending ARR capacity
  const res = evaluatePlan(plan);
  assert.ok(res.interlocks.csmCapacity.utilizationPct > 110, 'Should detect CSM overload');
  assert.ok(res.interlocks.csmCapacity.churnAtRisk > 0, 'Should quantify churn penalty');
  assert.ok(res.tradeoffs.some((t) => t.id === 'fix_csm_overload'), 'Should emit fix_csm_overload tradeoff');
});

test('autoOrchestratePlan improves alignment on imbalanced plans', () => {
  const plan = structuredClone(SCENARIOS.base);
  plan.expansion.csmHeadcount = 12; // overloaded
  plan.marketing.programBudget = 1600000; // pipeline starved
  const before = evaluatePlan(plan);
  const orchestrated = autoOrchestratePlan(plan);
  const after = evaluatePlan(orchestrated);
  assert.ok(
    Math.abs(after.summary.arrGap) < Math.abs(before.summary.arrGap) ||
      after.interlocks.csmCapacity.utilizationPct < before.interlocks.csmCapacity.utilizationPct,
    'Auto-orchestration should improve ARR alignment or resolve CSM overload'
  );
  console.log(
    `[Auto-Orchestrate] Before Gap: $${(before.summary.arrGap / 1e6).toFixed(2)}M (CSM ${before.interlocks.csmCapacity.utilizationPct.toFixed(0)}%) -> After Gap: $${(after.summary.arrGap / 1e6).toFixed(2)}M (CSM ${after.interlocks.csmCapacity.utilizationPct.toFixed(0)}%)`
  );
});
