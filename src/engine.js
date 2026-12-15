/**
 * Cadence GTM — Orchestrated B2B SaaS Planning Engine
 *
 * Pure deterministic calculation, reconciliation, attribution, interlock,
 * and auto-allocation engine for Annual & Quarterly GTM planning across:
 *   - Leadership (Top-Down Targets, Budgets, Guardrails, Seasonality, Attribution)
 *   - Sales (Direct New Logo)
 *   - Marketing (Demand Gen, Brand, ABM, PLG Support)
 *   - Partners / Resellers (Resell & Co-Sell)
 *   - Self-Serve / SMB (PLG Funnel + PQL Handoff)
 *   - Expansion / Customer Success (Renewals, Churn, Upsell/Cross-Sell)
 */

export const SCENARIOS = {
  base: {
    id: 'base',
    name: 'FY27 Base Plan',
    description: 'Balanced enterprise + PLG plan targeting $14.8M Net New ARR (+62% YoY).',
    leadership: {
      fiscalYear: 'FY2027',
      beginningArr: 24000000,
      targetNetNewArr: 14800000,
      targetNrr: 114,
      targetGrr: 91,
      budgetCap: 15500000,
      headcountCap: 74,
      maxCacPaybackMonths: 18,
      minMagicNumber: 0.85,
      targetPipelineCoverage: 3.8,
      grossMarginPct: 80,
      seasonality: [20, 24, 25, 31],
      allocationStrategy: 'balanced',
      attributionModel: 'shared',
      sharedWeights: {
        marketing: 35,
        sales: 50,
        partners: 15
      }
    },
    sales: {
      startingAEs: 10,
      plannedNewAEs: 5,
      aeAnnualQuota: 780000,
      rampMonths: 4,
      expectedAttainmentPct: 82,
      attritionPct: 12,
      avgAcv: 48000,
      winRatePct: 24,
      salesCycleDays: 75,
      sdrToAeRatio: 0.55,
      seToAeRatio: 0.25,
      outboundSelfSourcePct: 30,
      aeLoadedCost: 225000,
      sdrLoadedCost: 105000,
      seLoadedCost: 195000,
      programBudget: 420000
    },
    marketing: {
      headcount: 13,
      avgLoadedCost: 155000,
      programBudget: 2250000,
      costPerMql: 420,
      mqlToSqlPct: 7.5,
      avgSqlDealSize: 48000,
      plgBudgetSharePct: 18,
      channelMix: {
        paidDigital: 38,
        contentSeo: 24,
        eventsField: 22,
        abm: 16
      }
    },
    partners: {
      headcount: 5,
      avgLoadedCost: 175000,
      mdfBudget: 400000,
      activePartners: 18,
      newPartnersPlanned: 8,
      partnerRampQuarters: 2,
      dealsPerPartnerYear: 2.5,
      avgAcv: 42000,
      winRatePct: 30,
      resellSharePct: 45,
      partnerCommissionPct: 20
    },
    selfServe: {
      headcount: 6,
      avgLoadedCost: 190000,
      programBudget: 340000,
      monthlySignups: 3200,
      qoqOrganicGrowthPct: 7,
      activationRatePct: 28,
      paidConversionPct: 7.5,
      annualArpa: 2600,
      monthlyChurnPct: 2.0,
      pqlHandoffRatePct: 2.2,
      pqlAvgDealSize: 32000
    },
    expansion: {
      csmHeadcount: 15,
      csmLoadedCost: 145000,
      amHeadcount: 4,
      amLoadedCost: 185000,
      programBudget: 280000,
      maxArrPerCsm: 2200000,
      grrPct: 91,
      grossExpansionPct: 23,
      csExpansionOwnershipPct: 65
    }
  },

  hypergrowth: {
    id: 'hypergrowth',
    name: 'Hypergrowth Push',
    description: 'Aggressive $19.5M Net New ARR target with expanded AE hiring & demand gen.',
    leadership: {
      fiscalYear: 'FY2027',
      beginningArr: 24000000,
      targetNetNewArr: 19500000,
      targetNrr: 118,
      targetGrr: 92,
      budgetCap: 21500000,
      headcountCap: 102,
      maxCacPaybackMonths: 22,
      minMagicNumber: 0.80,
      targetPipelineCoverage: 3.8,
      grossMarginPct: 80,
      seasonality: [18, 23, 26, 33],
      allocationStrategy: 'growth',
      attributionModel: 'shared',
      sharedWeights: { marketing: 40, sales: 45, partners: 15 }
    },
    sales: {
      startingAEs: 12,
      plannedNewAEs: 12,
      aeAnnualQuota: 800000,
      rampMonths: 4,
      expectedAttainmentPct: 80,
      attritionPct: 14,
      avgAcv: 52000,
      winRatePct: 23,
      salesCycleDays: 80,
      sdrToAeRatio: 0.65,
      seToAeRatio: 0.25,
      outboundSelfSourcePct: 28,
      aeLoadedCost: 230000,
      sdrLoadedCost: 105000,
      seLoadedCost: 195000,
      programBudget: 640000
    },
    marketing: {
      headcount: 18,
      avgLoadedCost: 158000,
      programBudget: 4400000,
      costPerMql: 450,
      mqlToSqlPct: 7.2,
      avgSqlDealSize: 52000,
      plgBudgetSharePct: 16,
      channelMix: { paidDigital: 44, contentSeo: 18, eventsField: 22, abm: 16 }
    },
    partners: {
      headcount: 7,
      avgLoadedCost: 175000,
      mdfBudget: 620000,
      activePartners: 22,
      newPartnersPlanned: 14,
      partnerRampQuarters: 2,
      dealsPerPartnerYear: 2.7,
      avgAcv: 46000,
      winRatePct: 29,
      resellSharePct: 42,
      partnerCommissionPct: 20
    },
    selfServe: {
      headcount: 8,
      avgLoadedCost: 190000,
      programBudget: 480000,
      monthlySignups: 4200,
      qoqOrganicGrowthPct: 9,
      activationRatePct: 29,
      paidConversionPct: 7.8,
      annualArpa: 2700,
      monthlyChurnPct: 1.9,
      pqlHandoffRatePct: 2.5,
      pqlAvgDealSize: 34000
    },
    expansion: {
      csmHeadcount: 19,
      csmLoadedCost: 145000,
      amHeadcount: 6,
      amLoadedCost: 185000,
      programBudget: 380000,
      maxArrPerCsm: 2200000,
      grrPct: 92,
      grossExpansionPct: 25,
      csExpansionOwnershipPct: 60
    }
  },

  efficient: {
    id: 'efficient',
    name: 'Rule-of-40 Efficient',
    description: 'Capital-efficient plan prioritizing NRR, PLG velocity, and <14 mo CAC payback.',
    leadership: {
      fiscalYear: 'FY2027',
      beginningArr: 24000000,
      targetNetNewArr: 10800000,
      targetNrr: 116,
      targetGrr: 93,
      budgetCap: 11200000,
      headcountCap: 56,
      maxCacPaybackMonths: 14,
      minMagicNumber: 0.95,
      targetPipelineCoverage: 3.5,
      grossMarginPct: 82,
      seasonality: [22, 24, 25, 29],
      allocationStrategy: 'plg',
      attributionModel: 'w_shaped',
      sharedWeights: { marketing: 35, sales: 45, partners: 20 }
    },
    sales: {
      startingAEs: 7,
      plannedNewAEs: 2,
      aeAnnualQuota: 760000,
      rampMonths: 3,
      expectedAttainmentPct: 85,
      attritionPct: 10,
      avgAcv: 46000,
      winRatePct: 26,
      salesCycleDays: 65,
      sdrToAeRatio: 0.45,
      seToAeRatio: 0.22,
      outboundSelfSourcePct: 34,
      aeLoadedCost: 220000,
      sdrLoadedCost: 100000,
      seLoadedCost: 190000,
      programBudget: 260000
    },
    marketing: {
      headcount: 9,
      avgLoadedCost: 150000,
      programBudget: 1650000,
      costPerMql: 370,
      mqlToSqlPct: 8.2,
      avgSqlDealSize: 46000,
      plgBudgetSharePct: 28,
      channelMix: { paidDigital: 26, contentSeo: 40, eventsField: 14, abm: 20 }
    },
    partners: {
      headcount: 4,
      avgLoadedCost: 170000,
      mdfBudget: 280000,
      activePartners: 16,
      newPartnersPlanned: 8,
      partnerRampQuarters: 2,
      dealsPerPartnerYear: 2.6,
      avgAcv: 42000,
      winRatePct: 32,
      resellSharePct: 50,
      partnerCommissionPct: 18
    },
    selfServe: {
      headcount: 6,
      avgLoadedCost: 185000,
      programBudget: 360000,
      monthlySignups: 4100,
      qoqOrganicGrowthPct: 9,
      activationRatePct: 31,
      paidConversionPct: 8.2,
      annualArpa: 2800,
      monthlyChurnPct: 1.7,
      pqlHandoffRatePct: 2.6,
      pqlAvgDealSize: 32000
    },
    expansion: {
      csmHeadcount: 15,
      csmLoadedCost: 142000,
      amHeadcount: 3,
      amLoadedCost: 180000,
      programBudget: 220000,
      maxArrPerCsm: 2400000,
      grrPct: 93,
      grossExpansionPct: 23,
      csExpansionOwnershipPct: 70
    }
  }
};

export const DEFAULT_RACI = [
  {
    id: 'pipeline_gen',
    process: 'Demand & Pipeline Generation',
    sla: '3.5x Sales Coverage',
    sales: 'C',
    marketing: 'A',
    partners: 'R',
    selfServe: 'R',
    expansion: 'I'
  },
  {
    id: 'inbound_qual',
    process: 'Inbound MQL → SQL Qualification',
    sla: '< 2 hr Speed-to-Lead',
    sales: 'A',
    marketing: 'R',
    partners: 'I',
    selfServe: 'C',
    expansion: 'I'
  },
  {
    id: 'pql_handoff',
    process: 'PLG PQL → Sales-Assisted Handoff',
    sla: '> 28% PQL Accept Rate',
    sales: 'R',
    marketing: 'I',
    partners: 'I',
    selfServe: 'A',
    expansion: 'C'
  },
  {
    id: 'cosell_close',
    process: 'Partner Co-Sell & Resell Closing',
    sla: 'Deal Reg < 24 hr',
    sales: 'R',
    marketing: 'I',
    partners: 'A',
    selfServe: 'I',
    expansion: 'C'
  },
  {
    id: 'onboarding',
    process: 'Customer Onboarding & Time-to-Value',
    sla: '< 30 Days First Value',
    sales: 'C',
    marketing: 'I',
    partners: 'C',
    selfServe: 'R',
    expansion: 'A'
  },
  {
    id: 'renewal_mgmt',
    process: 'Annual Renewal & Churn Defense',
    sla: '>= 91% GRR / 90d Early Flag',
    sales: 'I',
    marketing: 'I',
    partners: 'C',
    selfServe: 'R',
    expansion: 'A'
  },
  {
    id: 'expansion_upsell',
    process: 'Multi-Product Upsell & Seat Expansion',
    sla: '>= 114% NRR Target',
    sales: 'C',
    marketing: 'C',
    partners: 'C',
    selfServe: 'R',
    expansion: 'A'
  },
  {
    id: 'attribution_gov',
    process: 'Revenue Attribution & Quota Credit',
    sla: 'Monthly RevOps Audit',
    sales: 'C',
    marketing: 'C',
    partners: 'C',
    selfServe: 'C',
    expansion: 'C'
  }
];

/**
 * Normalize an array of 4 quarterly percentages so they sum to 100.
 */
export function normalizeSeasonality(raw) {
  const nums = raw.map((v) => Math.max(1, Number(v) || 0));
  const sum = nums.reduce((a, b) => a + b, 0) || 100;
  return nums.map((v) => (v / sum) * 100);
}

/**
 * Compute full bottom-up GTM model, cross-functional interlocks,
 * quarterly breakdown, attribution view, and trade-off recommendations.
 */
export function evaluatePlan(plan) {
  const { leadership, sales, marketing, partners, selfServe, expansion } = plan;
  const seasonality = normalizeSeasonality(leadership.seasonality);
  const qWeights = seasonality.map((p) => p / 100);

  // -------------------------------------------------------------------------
  // 1. SALES (Direct New Logo)
  // -------------------------------------------------------------------------
  const rampFactor = Math.max(0.25, 1 - sales.rampMonths / 16); // new hires staggered across the year
  const retentionFactor = 1 - (sales.attritionPct / 100) * 0.5;
  const effectiveAEs =
    sales.startingAEs * retentionFactor + sales.plannedNewAEs * rampFactor * retentionFactor;

  const totalAEsEnd = sales.startingAEs + sales.plannedNewAEs;
  const sdrCount = Math.round(totalAEsEnd * sales.sdrToAeRatio);
  const seCount = Math.round(totalAEsEnd * sales.seToAeRatio);
  const salesTotalHC = totalAEsEnd + sdrCount + seCount;

  // Avg headcount over the year for payroll (existing + half of new hires)
  const avgAEs = sales.startingAEs + sales.plannedNewAEs * 0.55;
  const avgSDRs = avgAEs * sales.sdrToAeRatio;
  const avgSEs = avgAEs * sales.seToAeRatio;

  const salesPayroll =
    avgAEs * sales.aeLoadedCost +
    avgSDRs * sales.sdrLoadedCost +
    avgSEs * sales.seLoadedCost;
  const salesBudget = salesPayroll + sales.programBudget;

  const salesQuotaCapacity = effectiveAEs * sales.aeAnnualQuota;
  const salesCapacityBookings = salesQuotaCapacity * (sales.expectedAttainmentPct / 100);

  // Required pipeline = bookings / winRate, OR bookings * targetPipelineCoverage (whichever is more conservative)
  const winRate = Math.max(0.05, sales.winRatePct / 100);
  const pipelineNeededByWinRate = salesCapacityBookings / winRate;
  const pipelineNeededByCoverage = salesCapacityBookings * leadership.targetPipelineCoverage;
  const salesPipelineNeeded = Math.max(pipelineNeededByWinRate, pipelineNeededByCoverage);
  const salesOutboundPipeline = salesPipelineNeeded * (sales.outboundSelfSourcePct / 100);

  // -------------------------------------------------------------------------
  // 2. MARKETING (Demand Gen + PLG Support)
  // -------------------------------------------------------------------------
  const marketingPayroll = marketing.headcount * marketing.avgLoadedCost;
  const marketingBudget = marketingPayroll + marketing.programBudget;

  const mktDemandBudget = marketing.programBudget * (1 - marketing.plgBudgetSharePct / 100);
  const mktPlgBudget = marketing.programBudget * (marketing.plgBudgetSharePct / 100);

  // Channel mix quality modifier: ABM + Content improve SQL conversion slightly vs pure Paid
  const mix = marketing.channelMix || { paidDigital: 38, contentSeo: 24, eventsField: 22, abm: 16 };
  const mixTotal = (mix.paidDigital + mix.contentSeo + mix.eventsField + mix.abm) || 100;
  const qualityBoost =
    1 +
    ((mix.abm / mixTotal) * 0.12 +
      (mix.contentSeo / mixTotal) * 0.08 -
      (mix.paidDigital / mixTotal) * 0.04);

  const mqlsGenerated = mktDemandBudget / Math.max(20, marketing.costPerMql);
  const sqlsGenerated = mqlsGenerated * (marketing.mqlToSqlPct / 100) * qualityBoost;
  const marketingPipelineGenerated = sqlsGenerated * marketing.avgSqlDealSize;
  const marketingSourcedArrPotential = marketingPipelineGenerated * winRate;
  const pipelinePerSpendDollar =
    mktDemandBudget > 0 ? marketingPipelineGenerated / mktDemandBudget : 0;

  // -------------------------------------------------------------------------
  // 3. PARTNERS / RESELLERS
  // -------------------------------------------------------------------------
  const partnerPayroll = partners.headcount * partners.avgLoadedCost;
  const partnerRampWeight = Math.max(0.25, 1 - partners.partnerRampQuarters / 6);
  const effectivePartners = partners.activePartners + partners.newPartnersPlanned * partnerRampWeight;

  const totalPartnerDeals = effectivePartners * partners.dealsPerPartnerYear;
  const totalPartnerGrossArr = totalPartnerDeals * partners.avgAcv;
  const resellShare = partners.resellSharePct / 100;
  const coSellShare = 1 - resellShare;

  const partnerResellGrossArr = totalPartnerGrossArr * resellShare;
  const partnerCommissionCost = partnerResellGrossArr * (partners.partnerCommissionPct / 100);
  const partnerResellNetArr = partnerResellGrossArr - partnerCommissionCost;

  // Co-sell deals flow through Direct Sales pipeline (higher win rate)
  const partnerWinRate = Math.max(0.08, partners.winRatePct / 100);
  const partnerCoSellArrPotential = totalPartnerGrossArr * coSellShare;
  const partnerCoSellPipeline = partnerCoSellArrPotential / partnerWinRate;
  const partnerBudget = partnerPayroll + partners.mdfBudget + partnerCommissionCost * 0.5; // commission split between COGS & GTM

  // -------------------------------------------------------------------------
  // 4. SELF-SERVE / SMB (PLG)
  // -------------------------------------------------------------------------
  const selfServePayroll = selfServe.headcount * selfServe.avgLoadedCost;
  const selfServeBudget = selfServePayroll + selfServe.programBudget;

  // Marketing PLG budget provides incremental signup lift (baseline $500K -> 1.0x)
  const mktPlgLift = 1 + Math.min(0.35, Math.max(-0.15, (mktPlgBudget - 450000) / 2000000));
  const qGrowth = 1 + selfServe.qoqOrganicGrowthPct / 100;

  let annualSignups = 0;
  const qSelfServeSignups = [];
  for (let q = 0; q < 4; q++) {
    const qS = selfServe.monthlySignups * 3 * Math.pow(qGrowth, q) * mktPlgLift;
    qSelfServeSignups.push(qS);
    annualSignups += qS;
  }

  const activatedUsers = annualSignups * (selfServe.activationRatePct / 100);
  const paidSelfServeAccounts = activatedUsers * (selfServe.paidConversionPct / 100);
  const selfServeGrossNewArr = paidSelfServeAccounts * selfServe.annualArpa;

  // Annualized churn impact on newly acquired + SMB base (~18% of beginning ARR assumed SMB self-serve base)
  const smbStartingArr = leadership.beginningArr * 0.16;
  const annualSmbChurnRate = 1 - Math.pow(1 - selfServe.monthlyChurnPct / 100, 12);
  const selfServeChurnArr = smbStartingArr * annualSmbChurnRate * 0.55; // portion attributable to SMB self-serve cohort
  const selfServeNetNewArr = Math.max(0, selfServeGrossNewArr - selfServeChurnArr);

  // PQLs handed off to Direct Sales
  const pqlCount = activatedUsers * (selfServe.pqlHandoffRatePct / 100);
  const pqlPipelineGenerated = pqlCount * selfServe.pqlAvgDealSize * 0.28; // qualified PQL opportunity rate

  // -------------------------------------------------------------------------
  // CROSS-FUNCTIONAL INTERLOCK #1: PIPELINE COVERAGE FOR DIRECT SALES
  // -------------------------------------------------------------------------
  const totalPipelineSupply =
    salesOutboundPipeline +
    marketingPipelineGenerated +
    partnerCoSellPipeline +
    pqlPipelineGenerated;

  const pipelineCoverageRatio =
    salesCapacityBookings > 0 ? totalPipelineSupply / salesCapacityBookings : 0;
  const pipelineGap = totalPipelineSupply - salesPipelineNeeded; // negative means pipeline-starved
  const pipelineFulfillmentPct =
    salesPipelineNeeded > 0 ? Math.min(1.15, totalPipelineSupply / salesPipelineNeeded) : 1;

  // Effective Sales ARR is constrained if pipeline is materially below needed coverage
  const effectiveSalesArr =
    pipelineFulfillmentPct < 1
      ? salesCapacityBookings * (0.35 + 0.65 * pipelineFulfillmentPct)
      : salesCapacityBookings;
  const pipelineConstrainedArrLoss = Math.max(0, salesCapacityBookings - effectiveSalesArr);

  // -------------------------------------------------------------------------
  // 5. EXPANSION / CUSTOMER SUCCESS (Renewals, Churn & Upsell)
  // -------------------------------------------------------------------------
  const expansionHeadcount = expansion.csmHeadcount + expansion.amHeadcount;
  const expansionPayroll =
    expansion.csmHeadcount * expansion.csmLoadedCost +
    expansion.amHeadcount * expansion.amLoadedCost;
  const expansionBudget = expansionPayroll + expansion.programBudget;

  // Preliminary Ending ARR to check CSM Book-of-Business capacity interlock
  const rawGrossChurnArr = leadership.beginningArr * ((100 - expansion.grrPct) / 100);
  const rawGrossExpansionArr = leadership.beginningArr * (expansion.grossExpansionPct / 100);
  const rawNetExpansionArr = rawGrossExpansionArr - rawGrossChurnArr;

  const preliminaryEndingArr =
    leadership.beginningArr +
    effectiveSalesArr +
    partnerResellNetArr +
    selfServeNetNewArr +
    rawNetExpansionArr;

  const csmTotalCapacityArr = expansion.csmHeadcount * expansion.maxArrPerCsm;
  const csmUtilizationPct =
    csmTotalCapacityArr > 0 ? (preliminaryEndingArr / csmTotalCapacityArr) * 100 : 200;

  // CROSS-FUNCTIONAL INTERLOCK #2: CSM OVERLOAD RISK
  // If CSM book-of-business exceeds 105%, churn risk degrades GRR and slows upsell
  const overloadExcessPct = Math.max(0, csmUtilizationPct - 105);
  const csmChurnPenaltyArr =
    overloadExcessPct > 0
      ? leadership.beginningArr * Math.min(0.05, (overloadExcessPct / 100) * 0.08)
      : 0;

  const effectiveGrossChurnArr = rawGrossChurnArr + csmChurnPenaltyArr;
  const effectiveGrossExpansionArr = rawGrossExpansionArr;
  const effectiveNetExpansionArr = effectiveGrossExpansionArr - effectiveGrossChurnArr;
  const effectiveGrrPct =
    leadership.beginningArr > 0
      ? ((leadership.beginningArr - effectiveGrossChurnArr) / leadership.beginningArr) * 100
      : 0;
  const effectiveNrrPct =
    leadership.beginningArr > 0
      ? ((leadership.beginningArr + effectiveNetExpansionArr) / leadership.beginningArr) * 100
      : 0;

  const recommendedExtraCsms =
    csmUtilizationPct > 100
      ? Math.ceil((preliminaryEndingArr - csmTotalCapacityArr) / Math.max(500000, expansion.maxArrPerCsm))
      : 0;

  // -------------------------------------------------------------------------
  // TOTALS & RECONCILIATION (Primary ARR sums to 100% without double-counting)
  // -------------------------------------------------------------------------
  const totalBottomUpNetNewArr =
    effectiveSalesArr + partnerResellNetArr + selfServeNetNewArr + effectiveNetExpansionArr;
  const projectedEndingArr = leadership.beginningArr + totalBottomUpNetNewArr;
  const targetEndingArr = leadership.beginningArr + leadership.targetNetNewArr;
  const arrGap = totalBottomUpNetNewArr - leadership.targetNetNewArr; // negative = shortfall

  const totalBudgetAsk =
    salesBudget + marketingBudget + partnerBudget + selfServeBudget + expansionBudget;
  const budgetVariance = leadership.budgetCap - totalBudgetAsk; // positive = under budget

  const totalHeadcountAsk =
    salesTotalHC + marketing.headcount + partners.headcount + selfServe.headcount + expansionHeadcount;
  const headcountVariance = leadership.headcountCap - totalHeadcountAsk; // positive = remaining headcount

  // Efficiency KPIs
  const grossNewArr =
    effectiveSalesArr + partnerResellNetArr + selfServeGrossNewArr + effectiveGrossExpansionArr;
  const magicNumber = totalBudgetAsk > 0 ? totalBottomUpNetNewArr / totalBudgetAsk : 0;
  const grossMargin = leadership.grossMarginPct / 100;
  const cacRatio = grossNewArr > 0 ? totalBudgetAsk / grossNewArr : 0;
  const cacPaybackMonths = grossMargin > 0 ? (cacRatio / grossMargin) * 12 : 0;
  const impliedGrowthPct =
    leadership.beginningArr > 0 ? (totalBottomUpNetNewArr / leadership.beginningArr) * 100 : 0;

  // -------------------------------------------------------------------------
  // ATTRIBUTION MODEL VIEW (Primary Owned vs. Influenced / Credited ARR)
  // -------------------------------------------------------------------------
  const mktPipeShare = totalPipelineSupply > 0 ? marketingPipelineGenerated / totalPipelineSupply : 0;
  const partnerPipeShare = totalPipelineSupply > 0 ? partnerCoSellPipeline / totalPipelineSupply : 0;
  const pqlPipeShare = totalPipelineSupply > 0 ? pqlPipelineGenerated / totalPipelineSupply : 0;
  const salesPipeShare = totalPipelineSupply > 0 ? salesOutboundPipeline / totalPipelineSupply : 0;

  const salesClosedFromMkt = effectiveSalesArr * mktPipeShare;
  const salesClosedFromPartner = effectiveSalesArr * partnerPipeShare;
  const salesClosedFromPql = effectiveSalesArr * pqlPipeShare;
  const salesClosedFromOutbound = effectiveSalesArr * salesPipeShare;

  let attributedArr;
  if (leadership.attributionModel === 'first_touch') {
    attributedArr = {
      sales: salesClosedFromOutbound,
      marketing: salesClosedFromMkt,
      partners: partnerResellNetArr + salesClosedFromPartner,
      selfServe: selfServeNetNewArr + salesClosedFromPql,
      expansion: effectiveNetExpansionArr
    };
  } else if (leadership.attributionModel === 'w_shaped') {
    // 30% first-source, 40% opportunity creation, 30% close
    attributedArr = {
      sales:
        salesClosedFromOutbound +
        salesClosedFromMkt * 0.45 +
        salesClosedFromPartner * 0.4 +
        salesClosedFromPql * 0.45 +
        effectiveGrossExpansionArr * ((100 - expansion.csExpansionOwnershipPct) / 100) * 0.35,
      marketing: salesClosedFromMkt * 0.55 + selfServeNetNewArr * 0.15,
      partners: partnerResellNetArr + salesClosedFromPartner * 0.6,
      selfServe: selfServeNetNewArr * 0.85 + salesClosedFromPql * 0.55,
      expansion:
        effectiveNetExpansionArr -
        effectiveGrossExpansionArr * ((100 - expansion.csExpansionOwnershipPct) / 100) * 0.35
    };
  } else {
    // Shared / Split Attribution
    const sw = leadership.sharedWeights || { marketing: 35, sales: 50, partners: 15 };
    const mktW = sw.marketing / (sw.marketing + sw.sales || 1);
    const partnerW = sw.partners / (sw.partners + sw.sales || 1);
    attributedArr = {
      sales:
        salesClosedFromOutbound +
        salesClosedFromMkt * (1 - mktW) +
        salesClosedFromPartner * (1 - partnerW) +
        salesClosedFromPql * 0.55,
      marketing: salesClosedFromMkt * mktW,
      partners: partnerResellNetArr + salesClosedFromPartner * partnerW,
      selfServe: selfServeNetNewArr + salesClosedFromPql * 0.45,
      expansion: effectiveNetExpansionArr
    };
  }

  // -------------------------------------------------------------------------
  // QUARTERLY PACING (Q1 - Q4)
  // -------------------------------------------------------------------------
  // Ramp weighting: Sales & Partners ramp heavier in H2; Self-Serve compounds QoQ; Expansion follows renewal seasonality
  const salesQProfile = [
    qWeights[0] * 0.86,
    qWeights[1] * 0.96,
    qWeights[2] * 1.05,
    qWeights[3] * 1.13
  ];
  const salesQSum = salesQProfile.reduce((a, b) => a + b, 0);
  const salesQNorm = salesQProfile.map((v) => v / salesQSum);

  const partnerQProfile = [0.18, 0.23, 0.27, 0.32];
  const ssTotalS = qSelfServeSignups.reduce((a, b) => a + b, 0) || 1;
  const ssQNorm = qSelfServeSignups.map((v) => v / ssTotalS);

  const quarters = [0, 1, 2, 3].map((idx) => {
    const label = `Q${idx + 1}`;
    const targetArr = leadership.targetNetNewArr * qWeights[idx];
    const qSales = effectiveSalesArr * salesQNorm[idx];
    const qPartner = partnerResellNetArr * partnerQProfile[idx];
    const qSelfServe = selfServeNetNewArr * ssQNorm[idx];
    const qExpansion = effectiveNetExpansionArr * qWeights[idx];
    const qTotal = qSales + qPartner + qSelfServe + qExpansion;
    const qBudget = totalBudgetAsk * (0.22 + idx * 0.02); // payroll ramps through year
    const qPipelineNeeded = salesPipelineNeeded * salesQNorm[idx];
    const qPipelineSupplied = totalPipelineSupply * [0.23, 0.25, 0.26, 0.26][idx];
    return {
      label,
      seasonalityPct: seasonality[idx],
      targetArr,
      salesArr: qSales,
      partnerArr: qPartner,
      selfServeArr: qSelfServe,
      expansionArr: qExpansion,
      totalArr: qTotal,
      gap: qTotal - targetArr,
      budget: qBudget,
      pipelineNeeded: qPipelineNeeded,
      pipelineSupplied: qPipelineSupplied
    };
  });

  // -------------------------------------------------------------------------
  // PER-FUNCTION SUMMARY CARDS (for Main Dashboard Allocation Matrix)
  // -------------------------------------------------------------------------
  const functions = [
    {
      id: 'sales',
      name: 'Direct Sales',
      role: 'New Logo Closing & Outbound',
      primaryArr: effectiveSalesArr,
      attributedArr: attributedArr.sales,
      influencedArr: effectiveSalesArr + partnerCoSellArrPotential,
      pipelineContribution: salesOutboundPipeline,
      budget: salesBudget,
      headcount: salesTotalHC,
      efficiencyLabel: `${(effectiveSalesArr / Math.max(1, effectiveAEs) / 1000).toFixed(0)}K / eff. AE`,
      costPerArrDollar: effectiveSalesArr > 0 ? salesBudget / effectiveSalesArr : 0,
      status:
        pipelineGap < -salesPipelineNeeded * 0.08
          ? 'starved'
          : pipelineFulfillmentPct >= 0.98
          ? 'healthy'
          : 'watch',
      statusText:
        pipelineGap < -salesPipelineNeeded * 0.08
          ? 'Pipeline-Starved'
          : pipelineFulfillmentPct >= 0.98
          ? 'On Track'
          : 'Tight Coverage'
    },
    {
      id: 'marketing',
      name: 'Marketing',
      role: 'Demand Gen, ABM & PLG Lift',
      primaryArr: 0, // Primary closes sit in Sales/PLG; Marketing owns pipeline & attributed ARR
      attributedArr: attributedArr.marketing,
      influencedArr: marketingSourcedArrPotential + selfServeNetNewArr * (marketing.plgBudgetSharePct / 100),
      pipelineContribution: marketingPipelineGenerated,
      budget: marketingBudget,
      headcount: marketing.headcount,
      efficiencyLabel: `${pipelinePerSpendDollar.toFixed(1)}x Pipe/Spend`,
      costPerArrDollar: attributedArr.marketing > 0 ? marketingBudget / attributedArr.marketing : 0,
      status: pipelinePerSpendDollar >= 7.0 ? 'healthy' : pipelinePerSpendDollar >= 5.0 ? 'watch' : 'starved',
      statusText:
        pipelinePerSpendDollar >= 7.0
          ? 'High Leverage'
          : pipelinePerSpendDollar >= 5.0
          ? 'Moderate Yield'
          : 'Low Pipe Yield'
    },
    {
      id: 'partners',
      name: 'Partners / Resellers',
      role: 'Channel Resell & Co-Sell',
      primaryArr: partnerResellNetArr,
      attributedArr: attributedArr.partners,
      influencedArr: partnerResellNetArr + partnerCoSellArrPotential,
      pipelineContribution: partnerCoSellPipeline,
      budget: partnerBudget,
      headcount: partners.headcount,
      efficiencyLabel: `${(effectivePartners > 0 ? (totalPartnerGrossArr / effectivePartners / 1000) : 0).toFixed(0)}K / partner`,
      costPerArrDollar:
        partnerResellNetArr + partnerCoSellArrPotential > 0
          ? partnerBudget / (partnerResellNetArr + partnerCoSellArrPotential)
          : 0,
      status: partnerBudget / Math.max(1, attributedArr.partners) < 0.75 ? 'healthy' : 'watch',
      statusText: partnerBudget / Math.max(1, attributedArr.partners) < 0.75 ? 'Capital Efficient' : 'Ramping'
    },
    {
      id: 'selfServe',
      name: 'Self-Serve (SMB)',
      role: 'PLG Funnel & PQL Generation',
      primaryArr: selfServeNetNewArr,
      attributedArr: attributedArr.selfServe,
      influencedArr: selfServeNetNewArr + pqlPipelineGenerated * winRate,
      pipelineContribution: pqlPipelineGenerated,
      budget: selfServeBudget,
      headcount: selfServe.headcount,
      efficiencyLabel: `${((selfServeBudget / Math.max(1, selfServeGrossNewArr)) / grossMargin * 12).toFixed(1)} mo payback`,
      costPerArrDollar: selfServeNetNewArr > 0 ? selfServeBudget / selfServeNetNewArr : 0,
      status: selfServe.monthlyChurnPct <= 2.3 ? 'healthy' : 'watch',
      statusText: selfServe.monthlyChurnPct <= 2.3 ? 'Scalable PLG' : 'Churn Watch'
    },
    {
      id: 'expansion',
      name: 'Expansion (CS)',
      role: 'Renewals, GRR & Upsell',
      primaryArr: effectiveNetExpansionArr,
      attributedArr: attributedArr.expansion,
      influencedArr: effectiveGrossExpansionArr,
      pipelineContribution: 0,
      budget: expansionBudget,
      headcount: expansionHeadcount,
      efficiencyLabel: `${effectiveNrrPct.toFixed(1)}% NRR (${csmUtilizationPct.toFixed(0)}% load)`,
      costPerArrDollar:
        effectiveNetExpansionArr > 0 ? expansionBudget / effectiveNetExpansionArr : 0,
      status:
        csmUtilizationPct > 108 ? 'starved' : csmUtilizationPct > 98 ? 'watch' : 'healthy',
      statusText:
        csmUtilizationPct > 108
          ? 'CSM Overloaded'
          : csmUtilizationPct > 98
          ? 'Near Capacity'
          : 'Healthy Book'
    }
  ];

  // -------------------------------------------------------------------------
  // DYNAMIC TRADE-OFF & CONCESSION RECOMMENDATIONS
  // -------------------------------------------------------------------------
  const tradeoffs = buildTradeoffs(plan, {
    arrGap,
    budgetVariance,
    headcountVariance,
    pipelineGap,
    pipelineConstrainedArrLoss,
    salesPipelineNeeded,
    csmUtilizationPct,
    csmChurnPenaltyArr,
    recommendedExtraCsms,
    cacPaybackMonths,
    magicNumber,
    winRate
  });

  return {
    summary: {
      beginningArr: leadership.beginningArr,
      targetNetNewArr: leadership.targetNetNewArr,
      targetEndingArr,
      bottomUpNetNewArr: totalBottomUpNetNewArr,
      projectedEndingArr,
      arrGap,
      budgetCap: leadership.budgetCap,
      totalBudgetAsk,
      budgetVariance,
      headcountCap: leadership.headcountCap,
      totalHeadcountAsk,
      headcountVariance,
      magicNumber,
      cacPaybackMonths,
      impliedGrowthPct,
      effectiveGrrPct,
      effectiveNrrPct,
      grossNewArr,
      grossChurnArr: effectiveGrossChurnArr,
      grossExpansionArr: effectiveGrossExpansionArr
    },
    details: {
      sales: {
        effectiveAEs,
        totalAEsEnd,
        sdrCount,
        seCount,
        totalHC: salesTotalHC,
        payroll: salesPayroll,
        budget: salesBudget,
        quotaCapacity: salesQuotaCapacity,
        capacityBookings: salesCapacityBookings,
        effectiveArr: effectiveSalesArr,
        pipelineConstrainedArrLoss,
        pipelineNeeded: salesPipelineNeeded,
        outboundPipeline: salesOutboundPipeline
      },
      marketing: {
        payroll: marketingPayroll,
        budget: marketingBudget,
        demandBudget: mktDemandBudget,
        plgBudget: mktPlgBudget,
        mqlsGenerated,
        sqlsGenerated,
        pipelineGenerated: marketingPipelineGenerated,
        sourcedArrPotential: marketingSourcedArrPotential,
        pipelinePerSpendDollar,
        qualityBoost
      },
      partners: {
        payroll: partnerPayroll,
        budget: partnerBudget,
        effectivePartners,
        totalPartnerDeals,
        grossArr: totalPartnerGrossArr,
        resellNetArr: partnerResellNetArr,
        commissionCost: partnerCommissionCost,
        coSellPipeline: partnerCoSellPipeline,
        coSellArrPotential: partnerCoSellArrPotential
      },
      selfServe: {
        payroll: selfServePayroll,
        budget: selfServeBudget,
        annualSignups,
        activatedUsers,
        paidAccounts: paidSelfServeAccounts,
        grossNewArr: selfServeGrossNewArr,
        churnArr: selfServeChurnArr,
        netNewArr: selfServeNetNewArr,
        pqlCount,
        pqlPipelineGenerated,
        mktPlgLift
      },
      expansion: {
        totalHC: expansionHeadcount,
        payroll: expansionPayroll,
        budget: expansionBudget,
        csmTotalCapacityArr,
        csmUtilizationPct,
        csmChurnPenaltyArr,
        recommendedExtraCsms,
        grossChurnArr: effectiveGrossChurnArr,
        grossExpansionArr: effectiveGrossExpansionArr,
        netExpansionArr: effectiveNetExpansionArr,
        effectiveGrrPct,
        effectiveNrrPct
      }
    },
    interlocks: {
      pipeline: {
        needed: salesPipelineNeeded,
        supplied: totalPipelineSupply,
        gap: pipelineGap,
        coverageRatio: pipelineCoverageRatio,
        fulfillmentPct: pipelineFulfillmentPct * 100,
        arrAtRisk: pipelineConstrainedArrLoss,
        sources: {
          salesOutbound: salesOutboundPipeline,
          marketing: marketingPipelineGenerated,
          partnerCoSell: partnerCoSellPipeline,
          selfServePql: pqlPipelineGenerated
        }
      },
      csmCapacity: {
        endingArr: preliminaryEndingArr,
        capacityArr: csmTotalCapacityArr,
        utilizationPct: csmUtilizationPct,
        churnAtRisk: csmChurnPenaltyArr,
        recommendedExtraCsms
      },
      envelope: {
        budgetUsedPct: (totalBudgetAsk / Math.max(1, leadership.budgetCap)) * 100,
        headcountUsedPct: (totalHeadcountAsk / Math.max(1, leadership.headcountCap)) * 100
      }
    },
    attributedArr,
    functions,
    quarters,
    tradeoffs
  };
}

/**
 * Generates mathematically grounded, actionable trade-off / concession cards
 * that directly address current gaps or inefficiencies in the plan.
 */
function buildTradeoffs(plan, m) {
  const cards = [];

  // 1. Pipeline Starvation Trade-Off
  if (m.pipelineGap < -500000) {
    const neededMktSpend = Math.round(
      Math.min(1200000, (Math.abs(m.pipelineGap) / Math.max(4, plan.marketing.avgSqlDealSize * (plan.marketing.mqlToSqlPct / 100) / Math.max(25, plan.marketing.costPerMql)))) / 50000
    ) * 50000;
    const spendDelta = Math.max(150000, neededMktSpend);
    cards.push({
      id: 'fix_pipeline_gap',
      severity: 'high',
      category: 'Pipeline Interlock',
      title: 'Unlock Pipeline-Starved Sales Quota',
      rationale: `Direct Sales is leaving $${(m.pipelineConstrainedArrLoss / 1e6).toFixed(2)}M of booked capacity on the table due to a $${(Math.abs(m.pipelineGap) / 1e6).toFixed(1)}M pipeline shortfall.`,
      actionLabel: `+$${(spendDelta / 1000).toFixed(0)}K Demand Gen & +3% Outbound`,
      impactSummary: `Closes pipeline gap without adding AE headcount`,
      apply: (draft) => {
        draft.marketing.programBudget += spendDelta;
        draft.sales.outboundSelfSourcePct = Math.min(50, draft.sales.outboundSelfSourcePct + 3);
      }
    });
  }

  // 2. CSM Overload Trade-Off
  if (m.csmUtilizationPct > 105 && m.recommendedExtraCsms > 0) {
    const addCsms = Math.min(5, m.recommendedExtraCsms);
    const cost = addCsms * plan.expansion.csmLoadedCost;
    cards.push({
      id: 'fix_csm_overload',
      severity: 'high',
      category: 'Retention Interlock',
      title: `Relieve CSM Book Overload (${m.csmUtilizationPct.toFixed(0)}%)`,
      rationale: `Projected Ending ARR exceeds CSM coverage limits, exposing ~$${(m.csmChurnPenaltyArr / 1000).toFixed(0)}K in avoidable churn risk.`,
      actionLabel: `Add ${addCsms} CSM${addCsms > 1 ? 's' : ''} (+$${(cost / 1000).toFixed(0)}K)`,
      impactSummary: `Protects GRR and recovers $${(m.csmChurnPenaltyArr / 1000).toFixed(0)}K Net ARR`,
      apply: (draft) => {
        draft.expansion.csmHeadcount += addCsms;
      }
    });
  }

  // 3. Budget Overrun Concession
  if (m.budgetVariance < -100000) {
    const overrun = Math.abs(m.budgetVariance);
    cards.push({
      id: 'trim_budget_overrun',
      severity: 'high',
      category: 'Budget Envelope',
      title: `Rebalance $${(overrun / 1e6).toFixed(2)}M Budget Overrun`,
      rationale: `Combined GTM asks exceed Leadership's $${(plan.leadership.budgetCap / 1e6).toFixed(1)}M cap. Shift mix toward higher-leverage Self-Serve & Partner channels.`,
      actionLabel: 'Trim 2 AE Hires & 10% Paid Media, +4 Partners',
      impactSummary: 'Brings spend back toward cap while preserving ARR efficiency',
      apply: (draft) => {
        draft.sales.plannedNewAEs = Math.max(0, draft.sales.plannedNewAEs - 2);
        draft.marketing.programBudget = Math.round(draft.marketing.programBudget * 0.9 / 25000) * 25000;
        draft.partners.newPartnersPlanned += 4;
      }
    });
  }

  // 4. ARR Shortfall Closure
  if (m.arrGap < -250000) {
    const gapM = Math.abs(m.arrGap);
    if (plan.leadership.allocationStrategy === 'plg') {
      cards.push({
        id: 'close_gap_plg',
        severity: 'medium',
        category: 'ARR Shortfall',
        title: `Close $${(gapM / 1e6).toFixed(2)}M Gap via PLG & Expansion`,
        rationale: `Under your PLG-First strategy, lifting activation conversion and expansion upsell closes the ARR gap at lower CAC than adding AEs.`,
        actionLabel: '+1.0% Paid Conv, +1.5% Expansion, +$150K PLG',
        impactSummary: 'Improves Magic Number and narrows ARR deficit',
        apply: (draft) => {
          draft.selfServe.paidConversionPct = Number((draft.selfServe.paidConversionPct + 1.0).toFixed(1));
          draft.expansion.grossExpansionPct = Number((draft.expansion.grossExpansionPct + 1.5).toFixed(1));
          draft.selfServe.programBudget += 150000;
        }
      });
    } else if (plan.leadership.allocationStrategy === 'partner') {
      cards.push({
        id: 'close_gap_partner',
        severity: 'medium',
        category: 'ARR Shortfall',
        title: `Close $${(gapM / 1e6).toFixed(2)}M Gap via Partner Acceleration`,
        rationale: `Partner-Leveraged strategy favors recruiting transacting resellers & co-sell partners to multiply ARR without proportional AE headcount.`,
        actionLabel: '+10 New Partners, +1 PAM, +$150K MDF',
        impactSummary: 'Boosts both Resell ARR and Sales Co-Sell pipeline',
        apply: (draft) => {
          draft.partners.newPartnersPlanned += 10;
          draft.partners.headcount += 1;
          draft.partners.mdfBudget += 150000;
        }
      });
    } else {
      const addAEs = Math.max(1, Math.min(4, Math.round(gapM / (plan.sales.aeAnnualQuota * 0.55))));
      cards.push({
        id: 'close_gap_balanced',
        severity: 'medium',
        category: 'ARR Shortfall',
        title: `Close $${(gapM / 1e6).toFixed(2)}M ARR Gap Across Sales & CS`,
        rationale: `Bottom-up capacity falls short of Leadership's $${(plan.leadership.targetNetNewArr / 1e6).toFixed(1)}M goal. Pair AE capacity with demand gen and upsell lift.`,
        actionLabel: `+${addAEs} AEs, +$250K Demand Gen, +1.5% Upsell`,
        impactSummary: 'Balanced multi-function push toward annual ARR target',
        apply: (draft) => {
          draft.sales.plannedNewAEs += addAEs;
          draft.marketing.programBudget += 250000;
          draft.expansion.grossExpansionPct = Number((draft.expansion.grossExpansionPct + 1.5).toFixed(1));
        }
      });
    }
  }

  // 5. Efficiency / CAC Payback Guardrail Check
  if (m.cacPaybackMonths > plan.leadership.maxCacPaybackMonths) {
    cards.push({
      id: 'improve_payback',
      severity: 'medium',
      category: 'Efficiency Guardrail',
      title: `Bring CAC Payback Under ${plan.leadership.maxCacPaybackMonths} Mo`,
      rationale: `Current blended payback (${m.cacPaybackMonths.toFixed(1)} mo) breaches Leadership's ${plan.leadership.maxCacPaybackMonths} mo guardrail. Shift Marketing toward organic/ABM and raise PQL handoff.`,
      actionLabel: 'Shift 10% Paid → Content/ABM & +1% PQL Handoff',
      impactSummary: 'Lowers blended CPL and improves SQL conversion quality',
      apply: (draft) => {
        draft.marketing.channelMix.paidDigital = Math.max(15, draft.marketing.channelMix.paidDigital - 10);
        draft.marketing.channelMix.contentSeo += 5;
        draft.marketing.channelMix.abm += 5;
        draft.marketing.costPerMql = Math.max(70, Math.round(draft.marketing.costPerMql * 0.92));
        draft.selfServe.pqlHandoffRatePct = Number((draft.selfServe.pqlHandoffRatePct + 1.0).toFixed(1));
      }
    });
  }

  // If plan is healthy across the board, offer an optimization card
  if (cards.length === 0) {
    cards.push({
      id: 'optimize_surplus',
      severity: 'low',
      category: 'Optimization Opportunity',
      title: 'Plan is Balanced — Optional Upside Buffer',
      rationale: 'All interlocks, budget caps, headcount limits, and ARR targets are aligned. You can add a 5% pipeline buffer to de-risk Q4 execution.',
      actionLabel: 'Add +$150K Q3/Q4 Demand Buffer',
      impactSummary: 'Raises pipeline coverage cushion while staying within guardrails',
      apply: (draft) => {
        draft.marketing.programBudget += 150000;
      }
    });
  }

  return cards;
}

/**
 * Auto-Orchestrate Solver:
 * Rebalances the 5 GTM functions iteratively to align bottom-up ARR with
 * Leadership's target, respect budget & headcount caps, eliminate pipeline
 * starvation, and relieve CSM overload according to Leadership's strategy.
 */
export function autoOrchestratePlan(inputPlan) {
  const draft = structuredClone(inputPlan);
  const strategy = draft.leadership.allocationStrategy;

  // Iterative solver (up to 12 passes of coordinated adjustments)
  for (let pass = 0; pass < 12; pass++) {
    const res = evaluatePlan(draft);
    const { arrGap, budgetVariance, headcountVariance } = res.summary;
    const { pipeline, csmCapacity } = res.interlocks;

    let changed = false;

    // Step 1: Always protect retention (CSM overload) first
    if (csmCapacity.utilizationPct > 103 && headcountVariance > 0 && budgetVariance > draft.expansion.csmLoadedCost) {
      draft.expansion.csmHeadcount += 1;
      changed = true;
    }

    // Step 2: Fix pipeline starvation before adding AEs
    if (pipeline.gap < -400000 && budgetVariance > 150000) {
      const addMkt = Math.min(Math.max(150000, budgetVariance * 0.35), 400000);
      draft.marketing.programBudget += Math.round(addMkt / 50000) * 50000;
      changed = true;
    }

    // Step 3: Close ARR shortfall using Leadership's strategic preference
    if (arrGap < -250000) {
      if (strategy === 'plg' && budgetVariance > 100000) {
        draft.selfServe.programBudget += 100000;
        draft.selfServe.paidConversionPct = Math.min(14, Number((draft.selfServe.paidConversionPct + 0.4).toFixed(1)));
        draft.expansion.grossExpansionPct = Math.min(35, Number((draft.expansion.grossExpansionPct + 0.6).toFixed(1)));
        changed = true;
      } else if (strategy === 'partner' && budgetVariance > 150000) {
        draft.partners.newPartnersPlanned += 3;
        draft.partners.mdfBudget += 75000;
        if (headcountVariance > 0) draft.partners.headcount += 1;
        changed = true;
      } else if (headcountVariance >= 2 && budgetVariance >= 350000) {
        draft.sales.plannedNewAEs += 1;
        draft.marketing.programBudget += 125000;
        changed = true;
      } else if (budgetVariance > 100000) {
        draft.partners.newPartnersPlanned += 2;
        draft.expansion.grossExpansionPct = Math.min(35, Number((draft.expansion.grossExpansionPct + 0.5).toFixed(1)));
        changed = true;
      }
    }

    // Step 4: Trim if over budget or over headcount cap
    if (budgetVariance < -150000 || headcountVariance < 0) {
      if (draft.sales.plannedNewAEs > 1 && (headcountVariance < 0 || budgetVariance < -300000)) {
        draft.sales.plannedNewAEs -= 1;
        changed = true;
      } else if (draft.marketing.programBudget > 600000 && budgetVariance < -150000) {
        draft.marketing.programBudget -= 150000;
        changed = true;
      } else if (draft.marketing.headcount > 5 && headcountVariance < 0) {
        draft.marketing.headcount -= 1;
        changed = true;
      }
    }

    if (!changed) break;
  }

  return draft;
}
