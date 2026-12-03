'use client';

import { useMemo, useState } from 'react';
import EnterpriseTabSwitcher from './EnterpriseTabSwitcher';

const fmtInt = (num) => new Intl.NumberFormat('en-IN').format(Math.round(num));
const fmtCurrency = (num) => {
  const rounded = Math.round(num);
  return rounded < 0
    ? `-₹${new Intl.NumberFormat('en-IN').format(Math.abs(rounded))}`
    : `₹${new Intl.NumberFormat('en-IN').format(rounded)}`;
};

function formatSliderBadge(id, value) {
  const currencyIds = new Set([
    'slider-aov-d2c',
    'slider-cac-d2c',
    'slider-plat-cost-d2c',
    'slider-avg-gift-aca',
    'slider-plat-cost-aca',
    'slider-cost-ent',
    'slider-media-ent',
    'slider-plat-cost-ent',
    'slider-ext-acv',
    'slider-ext-cost-ticket',
    'slider-ext-plat-cost',
    'slider-arpm-cre',
    'slider-deal-prem-cre',
    'slider-plat-cost-cre',
    'slider-dues-ass',
    'slider-nondues-ass',
    'slider-plat-cost-ass',
    'slider-avg-val-cb',
    'slider-content-val-cb',
  ]);
  const pctIds = new Set([
    'slider-rep-rate-d2c',
    'slider-lift-d2c',
    'slider-ref-rate-d2c',
    'slider-cac-red-d2c',
    'slider-giving-rate-aca',
    'slider-mentor-conv-aca',
    'slider-mentor-uplift-aca',
    'slider-alumni-ref-aca',
    'slider-eng-rate-ent',
    'slider-lift-ent',
    'slider-dis-factor-ent',
    'slider-advocacy-ent',
    'slider-ext-churn-rate',
    'slider-ext-churn-red',
    'slider-ext-deflection',
    'slider-ext-referral-rate',
    'slider-conv-rate-cre',
    'slider-fan-ref-cre',
    'slider-ref-conv-cre',
    'slider-churn-ass',
    'slider-churn-red-ass',
    'slider-ref-rate-ass',
    'slider-ref-conv-ass',
    'slider-active-rate-cb',
    'slider-lift-cb',
    'slider-ref-rate-cb',
  ]);

  if (currencyIds.has(id)) return fmtCurrency(value);
  if (pctIds.has(id)) return `${value}%`;
  return fmtInt(value);
}

function computePaneMetrics(slug, paneIndex, values) {
  if (slug === 'd2c-brands') {
    const cust = values['slider-cust-d2c'];
    const aov = values['slider-aov-d2c'];
    const repRate = values['slider-rep-rate-d2c'] / 100;
    const lift = values['slider-lift-d2c'] / 100;
    const repeatOrders = values['slider-repeat-orders-d2c'];
    const refRate = values['slider-ref-rate-d2c'] / 100;
    const cac = values['slider-cac-d2c'];
    const cacRed = values['slider-cac-red-d2c'] / 100;
    const platCostMonthly = values['slider-plat-cost-d2c'];

    const lapsedCustomers = cust * (1 - repRate);
    const repeatRevenue = lapsedCustomers * lift * repeatOrders * aov;
    const members = cust * (repRate + (1 - repRate) * lift);
    const referredCustomers = members * refRate;
    const referralRevenue = referredCustomers * aov;
    const ugcValue = members * (0.1 * aov);
    const cacSavings = referredCustomers * (cac * cacRed);
    const totalAnnualValue = repeatRevenue + referralRevenue + ugcValue + cacSavings;
    const annualPlatformCost = platCostMonthly * 12;
    const netGain = totalAnnualValue - annualPlatformCost;
    const roiMultiple = annualPlatformCost > 0 ? (totalAnnualValue / annualPlatformCost).toFixed(1) : '0';

    return {
      impact: fmtCurrency(totalAnnualValue),
      grid: [
        fmtInt(referredCustomers),
        `${roiMultiple}×`,
        fmtCurrency(annualPlatformCost),
        fmtCurrency(netGain),
      ],
      rows: [
        fmtCurrency(repeatRevenue),
        fmtCurrency(referralRevenue),
        fmtCurrency(ugcValue),
        fmtCurrency(cacSavings),
        fmtCurrency(totalAnnualValue),
      ],
    };
  }

  if (slug === 'academia') {
    const alumniBase = values['slider-alumni-aca'];
    const givingRatePct = values['slider-giving-rate-aca'];
    const mentorConvPct = values['slider-mentor-conv-aca'];
    const mentorUpliftPct = values['slider-mentor-uplift-aca'];
    const avgGift = values['slider-avg-gift-aca'];
    const alumniRefPct = values['slider-alumni-ref-aca'];
    const platCostAnnual = values['slider-plat-cost-aca'];

    const mentors = alumniBase * (mentorConvPct / 100);
    const mentorDonors = mentors * (givingRatePct / 100) * (mentorUpliftPct / 100);
    const givingUpliftVal = mentorDonors * avgGift;
    const currentDonors = alumniBase * (givingRatePct / 100);
    const engagedAlumni = currentDonors + mentors;
    const referrals = engagedAlumni * (alumniRefPct / 100);
    const valuePerRef = avgGift * 0.5;
    const referralVal = referrals * valuePerRef;
    const totalAnnualValue = givingUpliftVal + referralVal;
    const roiMultiple = platCostAnnual > 0 ? (totalAnnualValue / platCostAnnual).toFixed(1) : '0';

    return {
      impact: fmtCurrency(totalAnnualValue),
      grid: [
        fmtInt(mentors),
        fmtInt(referrals),
        fmtCurrency(platCostAnnual),
        `${roiMultiple}×`,
      ],
      rows: [
        `${fmtInt(mentorDonors)} donors`,
        fmtCurrency(avgGift),
        fmtCurrency(givingUpliftVal),
        fmtInt(referrals),
        fmtCurrency(valuePerRef),
        fmtCurrency(totalAnnualValue),
      ],
    };
  }

  if (slug === 'enterprise' && paneIndex === 0) {
    const emp = values['slider-emp-ent'];
    const cost = values['slider-cost-ent'];
    const engRatePct = values['slider-eng-rate-ent'];
    const liftPct = values['slider-lift-ent'];
    const disFactorPct = values['slider-dis-factor-ent'];
    const advocacyPct = values['slider-advocacy-ent'];
    const mediaVal = values['slider-media-ent'];
    const platCostAnnual = values['slider-plat-cost-ent'];

    const disengagedRate = (100 - engRatePct) / 100;
    const disengagementCost = emp * disengagedRate * cost * (disFactorPct / 100);
    const liftRatio = disengagedRate > 0 ? liftPct / 100 / disengagedRate : 0;
    const recoveryValue = disengagementCost * liftRatio;
    const advocates = emp * (advocacyPct / 100);
    const advocacyMediaValue = advocates * mediaVal;
    const totalAnnualValue = recoveryValue + advocacyMediaValue;
    const netGain = totalAnnualValue - platCostAnnual;
    const roiMultiple = platCostAnnual > 0 ? (totalAnnualValue / platCostAnnual).toFixed(1) : '0';

    return {
      impact: fmtCurrency(totalAnnualValue),
      grid: [
        fmtInt(advocates),
        `${roiMultiple}×`,
        fmtCurrency(platCostAnnual),
        fmtCurrency(netGain),
      ],
      rows: [
        fmtCurrency(disengagementCost),
        `${liftPct}pp ÷ ${Math.round(disengagedRate * 100)}%`,
        fmtCurrency(recoveryValue),
        `${fmtInt(advocates)} × ${fmtCurrency(mediaVal)}`,
        fmtCurrency(totalAnnualValue),
      ],
    };
  }

  if (slug === 'enterprise' && paneIndex === 1) {
    const accounts = values['slider-ext-accounts'];
    const acv = values['slider-ext-acv'];
    const churnRatePct = values['slider-ext-churn-rate'];
    const churnRedPct = Math.min(churnRatePct, values['slider-ext-churn-red']);
    const ticketsPerAcct = values['slider-ext-tickets'];
    const deflectionPct = values['slider-ext-deflection'];
    const costPerTicket = values['slider-ext-cost-ticket'];
    const referralRatePct = values['slider-ext-referral-rate'];
    const platCost = values['slider-ext-plat-cost'];

    const accountsRetained = Math.round(accounts * (churnRedPct / 100));
    const churnSavings = accountsRetained * acv;
    const supportSavings = Math.round(accounts * ticketsPerAcct * (deflectionPct / 100) * costPerTicket);
    const advocateAccounts = Math.round(accounts * (referralRatePct / 100));
    const advocacyRevenue = advocateAccounts * acv;
    const totalAnnualValue = churnSavings + supportSavings + advocacyRevenue;
    const netGain = totalAnnualValue - platCost;
    const roiMultiple = platCost > 0 ? (totalAnnualValue / platCost).toFixed(1) : '0';

    return {
      impact: fmtCurrency(totalAnnualValue),
      grid: [
        fmtInt(accountsRetained),
        `${roiMultiple}×`,
        fmtCurrency(platCost),
        fmtCurrency(netGain),
      ],
      rows: [
        fmtCurrency(churnSavings),
        fmtCurrency(supportSavings),
        fmtCurrency(advocacyRevenue),
        fmtCurrency(totalAnnualValue),
      ],
    };
  }

  if (slug === 'creators') {
    const followers = values['slider-followers-cre'];
    const convRatePct = values['slider-conv-rate-cre'];
    const arpm = values['slider-arpm-cre'];
    const dealPrem = values['slider-deal-prem-cre'];
    const dealsYr = values['slider-deals-yr-cre'];
    const fanRefPct = values['slider-fan-ref-cre'];
    const refConvPct = values['slider-ref-conv-cre'];
    const platCostAnnual = values['slider-plat-cost-cre'];

    const members = followers * (convRatePct / 100);
    const membershipRevenue = members * arpm;
    const brandDealValue = dealPrem * dealsYr;
    const newMembersViaRef = members * (fanRefPct / 100) * (refConvPct / 100);
    const referralRevenue = newMembersViaRef * arpm;
    const totalAnnualValue = membershipRevenue + brandDealValue + referralRevenue;
    const roiMultiple = platCostAnnual > 0 ? (totalAnnualValue / platCostAnnual).toFixed(1) : '0';

    return {
      impact: fmtCurrency(totalAnnualValue),
      grid: [
        fmtInt(members),
        fmtInt(newMembersViaRef),
        fmtCurrency(platCostAnnual),
        `${roiMultiple}×`,
      ],
      rows: [
        fmtInt(members),
        fmtCurrency(arpm),
        fmtCurrency(membershipRevenue),
        fmtCurrency(brandDealValue),
        `${fmtInt(newMembersViaRef)} × ${fmtCurrency(arpm)}`,
        fmtCurrency(totalAnnualValue),
      ],
    };
  }

  if (slug === 'associations') {
    const totalMem = values['slider-mem-ass'];
    const churnRatePct = values['slider-churn-ass'];
    const churnRedPct = values['slider-churn-red-ass'];
    const dues = values['slider-dues-ass'];
    const nonDues = values['slider-nondues-ass'];
    const refRatePct = values['slider-ref-rate-ass'];
    const refConvPct = values['slider-ref-conv-ass'];
    const platCostAnnual = values['slider-plat-cost-ass'];

    const atRiskMem = totalMem * (churnRatePct / 100);
    const retainedMem = atRiskMem * (churnRedPct / 100);
    const perMemRev = dues + nonDues;
    const retentionValue = retainedMem * perMemRev;
    const activeEngagedMem = totalMem - atRiskMem + retainedMem;
    const newMembers = activeEngagedMem * (refRatePct / 100) * (refConvPct / 100);
    const referralRevenue = newMembers * dues;
    const totalAnnualValue = retentionValue + referralRevenue;
    const roiMultiple = platCostAnnual > 0 ? (totalAnnualValue / platCostAnnual).toFixed(1) : '0';

    return {
      impact: fmtCurrency(totalAnnualValue),
      grid: [
        fmtInt(retainedMem),
        fmtInt(newMembers),
        fmtCurrency(platCostAnnual),
        `${roiMultiple}×`,
      ],
      rows: [
        fmtInt(retainedMem),
        fmtCurrency(perMemRev),
        fmtCurrency(retentionValue),
        `${fmtInt(newMembers)} new × ${fmtCurrency(dues)}`,
        fmtCurrency(totalAnnualValue),
      ],
    };
  }

  // community-builders
  const totalMembers = values['slider-members-cb'];
  const avgMemberVal = values['slider-avg-val-cb'];
  const currentActiveRatePct = values['slider-active-rate-cb'];
  const liftPct = values['slider-lift-cb'];
  const refRatePct = values['slider-ref-rate-cb'];
  const contentValPerMember = values['slider-content-val-cb'];

  const activeMembers = totalMembers * ((currentActiveRatePct + liftPct) / 100);
  const engagementValue = totalMembers * (liftPct / 100) * avgMemberVal;
  const referralValue = activeMembers * (refRatePct / 100) * avgMemberVal;
  const contentValue = activeMembers * contentValPerMember;
  const totalAnnualValue = engagementValue + referralValue + contentValue;
  const annualPlatformCost = Math.round(totalMembers * 52.9867);
  const netGain = totalAnnualValue - annualPlatformCost;
  const roiMultiple = annualPlatformCost > 0 ? (totalAnnualValue / annualPlatformCost).toFixed(1) : '0';

  return {
    impact: fmtCurrency(totalAnnualValue),
    grid: [
      fmtInt(activeMembers),
      `${roiMultiple}×`,
      fmtCurrency(annualPlatformCost),
      fmtCurrency(netGain),
    ],
    rows: [
      fmtCurrency(engagementValue),
      fmtCurrency(referralValue),
      fmtCurrency(contentValue),
      fmtCurrency(totalAnnualValue),
    ],
  };
}

function RoiCalculatorPane({ slug, pane, paneIndex }) {
  const initialValues = useMemo(() => {
    const map = {};
    for (const s of pane.sliders) {
      map[s.id] = s.defaultVal;
    }
    return map;
  }, [pane]);

  const [values, setValues] = useState(initialValues);

  const handleSliderChange = (slider, rawVal) => {
    const nextVal = Number(rawVal);
    setValues((prev) => {
      const updated = { ...prev, [slider.id]: nextVal };
      if (slug === 'enterprise' && paneIndex === 1) {
        if (slider.id === 'slider-ext-churn-rate' && updated['slider-ext-churn-red'] > nextVal) {
          updated['slider-ext-churn-red'] = nextVal;
        }
        if (slider.id === 'slider-ext-churn-red' && nextVal > updated['slider-ext-churn-rate']) {
          updated['slider-ext-churn-red'] = updated['slider-ext-churn-rate'];
        }
      }
      return updated;
    });
  };

  const outputs = computePaneMetrics(slug, paneIndex, values);

  return (
    <div className="ai-solutions-card active p-0">
      <div className="ai-solutions-card-left">
        <div className={`roi-inputs-wrapper ${pane.inBg}`}>
          <div className="roi-inputs-header">
            <span
              className="roi-badge"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                backgroundColor: '#111827',
                color: '#fff',
                fontSize: '11px',
                fontWeight: 700,
                marginRight: '6px',
              }}
            >
              {pane.badgeCount}
            </span>
            {pane.inHeader || 'YOUR INPUTS'}
          </div>

          {pane.sliders.map((slider) => {
            const val = values[slider.id] ?? slider.defaultVal;
            const effectiveVal =
              slider.id === 'slider-ext-churn-red' && values['slider-ext-churn-rate'] !== undefined
                ? Math.min(val, values['slider-ext-churn-rate'])
                : val;
            const pct =
              slider.max > slider.min
                ? ((effectiveVal - slider.min) / (slider.max - slider.min)) * 100
                : 0;
            return (
              <div className="roi-input-group" key={slider.id}>
                <div className="roi-label-row">
                  <div className="roi-label-col">
                    <div className="roi-label">{slider.label}</div>
                    <div className="roi-sublabel">{slider.sublabel}</div>
                  </div>
                  <div className="roi-value" id={slider.valId}>
                    {formatSliderBadge(slider.id, effectiveVal)}
                  </div>
                </div>
                <input
                  type="range"
                  className="roi-slider"
                  id={slider.id}
                  min={slider.min}
                  max={slider.max}
                  step={slider.step}
                  value={effectiveVal}
                  onChange={(e) => handleSliderChange(slider, e.target.value)}
                  style={{
                    background: `linear-gradient(to right, rgb(15, 23, 42) 0%, rgb(15, 23, 42) ${pct}%, rgb(226, 232, 240) ${pct}%, rgb(226, 232, 240) 100%)`,
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>

      <div className="ai-solutions-card-right">
        <div className={`roi-outputs-wrapper ${pane.outBg}`}>
          <div className="roi-impact-box">
            <div className="roi-impact-label">{pane.impactLabel}</div>
            <div className="roi-impact-value">{outputs.impact}</div>
            <div className="roi-impact-sub">{pane.impactSub}</div>
          </div>

          <div className="roi-grid">
            {pane.gridItems.map((item, idx) => (
              <div className="roi-grid-item" key={idx}>
                <div className="roi-grid-label">{item.label}</div>
                <div className="roi-grid-value">{outputs.grid[idx] ?? '—'}</div>
              </div>
            ))}
          </div>

          <div className="roi-formula-banner">{pane.formulaBanner}</div>
          <div className="roi-formula-bar">{pane.formulaBar}</div>

          <div className="roi-formula-breakdown">
            {pane.formulaRows.map((row, idx) => (
              <div
                className="roi-formula-row"
                key={idx}
                style={row.isTotal ? { marginTop: '8px' } : undefined}
              >
                <span
                  className="roi-f-label"
                  style={row.isTotal ? { fontWeight: 600, color: '#111827' } : undefined}
                >
                  {row.label}
                </span>
                <span className={`roi-f-val${row.isTotal ? ' blue' : ''}`}>
                  {outputs.rows[idx] ?? row.defaultText}
                </span>
              </div>
            ))}

            {pane.whyHtml && (
              <details className="roi-formula-dropdown" style={{ marginTop: '12px' }}>
                <summary>
                  Why this formula?
                  <svg
                    className="icon"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </summary>
                <div
                  style={{
                    marginTop: '10px',
                    fontSize: '12px',
                    lineHeight: '1.6',
                    color: '#374151',
                  }}
                >
                  {pane.whyHtml}
                </div>
              </details>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive Built For ROI Calculator section (single pane or Internal/External tabs on Enterprise).
 */
export default function BuiltForRoiCalculator({ slug, roi }) {
  const [activeTab, setActiveTab] = useState('internal');
  const paneIndex = roi.hasTabs ? (activeTab === 'external' ? 1 : 0) : 0;
  const activePane = roi.panes[paneIndex] || roi.panes[0];

  if (!activePane) return null;

  return (
    <section className="roi-calculator-section top-space">
      <section className="ai-solutions-page">
        <div className="enterprise-heading-box text-center">
          <h2 className="enterprise-title-main">{roi.title}</h2>
          <p className="enterprise-description-text">{roi.subtitle}</p>
          {roi.hasTabs && (
            <EnterpriseTabSwitcher
              activeTab={activeTab}
              onChange={setActiveTab}
              prefix="roi"
            />
          )}
        </div>

        <RoiCalculatorPane
          key={`${slug}-${paneIndex}`}
          slug={slug}
          pane={activePane}
          paneIndex={paneIndex}
        />

        {roi.disclaimer && (
          <p className="ai-solutions-subtitle pt-4">{roi.disclaimer}</p>
        )}
      </section>
    </section>
  );
}

