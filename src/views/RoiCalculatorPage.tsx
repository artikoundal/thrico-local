'use client';

import React, { useMemo, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ROI_FAQS, ROI_PANES, ROI_TABS } from '../data/roiCalculatorData';
import '../styles/roi-calculator-page.css';

const fmtInt = (num) => new Intl.NumberFormat('en-IN').format(Math.round(num));
const fmtCurrency = (num) => `₹${new Intl.NumberFormat('en-IN').format(Math.round(num))}`;

const PERCENT_SLIDER_IDS = new Set([
  'slider-rep-rate-d2c',
  'slider-lift-d2c',
  'slider-ref-rate-d2c',
  'slider-cac-red-d2c',
  'slider-eng-rate-ent',
  'slider-lift-ent',
  'slider-dis-factor-ent',
  'slider-advocacy-ent',
  'slider-churn-ass',
  'slider-churn-red-ass',
  'slider-ref-rate-ass',
  'slider-ref-conv-ass',
  'slider-giving-rate-aca',
  'slider-mentor-conv-aca',
  'slider-mentor-uplift-aca',
  'slider-alumni-ref-aca',
  'slider-conv-rate-cre',
  'slider-fan-ref-cre',
  'slider-ref-conv-cre',
  'slider-active-rate-cb',
  'slider-lift-cb',
  'slider-ref-rate-cb',
]);

const COUNT_SLIDER_IDS = new Set([
  'slider-cust-d2c',
  'slider-repeat-orders-d2c',
  'slider-emp-ent',
  'slider-mem-ass',
  'slider-alumni-aca',
  'slider-followers-cre',
  'slider-deals-yr-cre',
  'slider-members-cb',
]);

function formatInputVal(id, value) {
  if (PERCENT_SLIDER_IDS.has(id)) return `${value}%`;
  if (COUNT_SLIDER_IDS.has(id)) return fmtInt(value);
  return fmtCurrency(value);
}

function computePaneOutputs(paneId, v) {
  switch (paneId) {
    case 'tab-projects': {
      const cust = v['slider-cust-d2c'];
      const aov = v['slider-aov-d2c'];
      const repRate = v['slider-rep-rate-d2c'] / 100;
      const lift = v['slider-lift-d2c'] / 100;
      const repeatOrders = v['slider-repeat-orders-d2c'];
      const refRate = v['slider-ref-rate-d2c'] / 100;
      const cac = v['slider-cac-d2c'];
      const cacRed = v['slider-cac-red-d2c'] / 100;
      const platCostMonthly = v['slider-plat-cost-d2c'];

      const lapsedCustomers = cust * (1 - repRate);
      const reEngaged = lapsedCustomers * lift;
      const repeatRevenue = reEngaged * repeatOrders * aov;
      const members = cust * (repRate + (1 - repRate) * lift);
      const referred = members * refRate;
      const referralRevenue = referred * aov;
      const ugcValue = members * (0.1 * aov);
      const cacSavings = referred * (cac * cacRed);
      const totalValue = repeatRevenue + referralRevenue + ugcValue + cacSavings;
      const annualCost = platCostMonthly * 12;
      const netGain = totalValue - annualCost;
      const roi = annualCost > 0 ? (totalValue / annualCost).toFixed(1) : '0';

      return {
        'out-impact-d2c': fmtCurrency(totalValue),
        'out-referred-d2c': fmtInt(referred),
        'out-roi-d2c': `${roi}×`,
        'out-plat-cost-d2c': fmtCurrency(annualCost),
        'out-net-gain-d2c': fmtCurrency(netGain),
        'f-repeat-rev-d2c': fmtCurrency(repeatRevenue),
        'f-referral-rev-d2c': fmtCurrency(referralRevenue),
        'f-ugc-val-d2c': fmtCurrency(ugcValue),
        'f-cac-savings-d2c': fmtCurrency(cacSavings),
        'f-total-d2c': fmtCurrency(totalValue),
      };
    }

    case 'tab-marketing': {
      const emp = v['slider-emp-ent'];
      const cost = v['slider-cost-ent'];
      const engRatePct = v['slider-eng-rate-ent'];
      const liftPct = v['slider-lift-ent'];
      const disFactorPct = v['slider-dis-factor-ent'];
      const advocacyPct = v['slider-advocacy-ent'];
      const mediaVal = v['slider-media-ent'];
      const platCostAnnual = v['slider-plat-cost-ent'];

      const disengagedRate = (100 - engRatePct) / 100;
      const disengagedEmp = emp * disengagedRate;
      const disengagementCost = disengagedEmp * cost * (disFactorPct / 100);
      const liftRatio = disengagedRate > 0 ? (liftPct / 100) / disengagedRate : 0;
      const recoveryValue = disengagementCost * liftRatio;
      const advocates = emp * (advocacyPct / 100);
      const advocacyMediaValue = advocates * mediaVal;
      const totalValue = recoveryValue + advocacyMediaValue;
      const netGain = totalValue - platCostAnnual;
      const roi = platCostAnnual > 0 ? (totalValue / platCostAnnual).toFixed(1) : '0';

      return {
        'out-impact-ent': fmtCurrency(totalValue),
        'out-advocates-ent': fmtInt(advocates),
        'out-roi-ent': `${roi}×`,
        'out-plat-cost-ent': fmtCurrency(platCostAnnual),
        'out-net-gain-ent': fmtCurrency(netGain),
        'f-dis-cost-ent': fmtCurrency(disengagementCost),
        'f-lift-ent': `${liftPct}pp ÷ ${Math.round(disengagedRate * 100)}%`,
        'f-recovery-ent': fmtCurrency(recoveryValue),
        'f-advocacy-ent': `${fmtInt(advocates)} × ${fmtCurrency(mediaVal)}`,
        'f-total-ent': fmtCurrency(totalValue),
      };
    }

    case 'tab-product-eng': {
      const totalMem = v['slider-mem-ass'];
      const churnRatePct = v['slider-churn-ass'];
      const churnRedPct = v['slider-churn-red-ass'];
      const dues = v['slider-dues-ass'];
      const nonDues = v['slider-nondues-ass'];
      const refRatePct = v['slider-ref-rate-ass'];
      const refConvPct = v['slider-ref-conv-ass'];
      const platCostAnnual = v['slider-plat-cost-ass'];

      const atRiskMem = totalMem * (churnRatePct / 100);
      const retainedMem = atRiskMem * (churnRedPct / 100);
      const perMemRev = dues + nonDues;
      const retentionValue = retainedMem * perMemRev;
      const activeEngagedMem = totalMem - atRiskMem + retainedMem;
      const referrals = activeEngagedMem * (refRatePct / 100);
      const newMembers = referrals * (refConvPct / 100);
      const referralRevenue = newMembers * dues;
      const totalValue = retentionValue + referralRevenue;
      const roi = platCostAnnual > 0 ? (totalValue / platCostAnnual).toFixed(1) : '0';

      return {
        'out-impact-ass': fmtCurrency(totalValue),
        'out-retained-ass': fmtInt(retainedMem),
        'out-new-mem-ass': fmtInt(newMembers),
        'out-plat-cost-ass': fmtCurrency(platCostAnnual),
        'out-roi-ass': `${roi}×`,
        'f-retained-count-ass': fmtInt(retainedMem),
        'f-per-mem-rev-ass': fmtCurrency(perMemRev),
        'f-retention-val-ass': fmtCurrency(retentionValue),
        'f-referral-val-ass': `${fmtInt(newMembers)} new × ${fmtCurrency(dues)}`,
        'f-total-ass': fmtCurrency(totalValue),
      };
    }

    case 'tab-it': {
      const alumniBase = v['slider-alumni-aca'];
      const givingRatePct = v['slider-giving-rate-aca'];
      const mentorConvPct = v['slider-mentor-conv-aca'];
      const mentorUpliftPct = v['slider-mentor-uplift-aca'];
      const avgGift = v['slider-avg-gift-aca'];
      const alumniRefPct = v['slider-alumni-ref-aca'];
      const platCostAnnual = v['slider-plat-cost-aca'];

      const mentors = alumniBase * (mentorConvPct / 100);
      const mentorDonors = mentors * (givingRatePct / 100) * (mentorUpliftPct / 100);
      const givingUpliftVal = mentorDonors * avgGift;
      const currentDonors = alumniBase * (givingRatePct / 100);
      const engagedAlumni = currentDonors + mentors;
      const referrals = engagedAlumni * (alumniRefPct / 100);
      const valuePerRef = avgGift * 0.5;
      const referralVal = referrals * valuePerRef;
      const totalValue = givingUpliftVal + referralVal;
      const roi = platCostAnnual > 0 ? (totalValue / platCostAnnual).toFixed(1) : '0';

      return {
        'out-impact-aca': fmtCurrency(totalValue),
        'out-mentors-aca': fmtInt(mentors),
        'out-referrals-aca': fmtInt(referrals),
        'out-plat-cost-aca': fmtCurrency(platCostAnnual),
        'out-roi-aca': `${roi}×`,
        'f-mentor-donors-aca': `${fmtInt(mentorDonors)} donors`,
        'f-avg-gift-val-aca': fmtCurrency(avgGift),
        'f-giving-uplift-val-aca': fmtCurrency(givingUpliftVal),
        'f-referral-count-aca': fmtInt(referrals),
        'f-ref-unit-val-aca': fmtCurrency(valuePerRef),
        'f-total-aca': fmtCurrency(totalValue),
      };
    }

    case 'tab-hr': {
      const followers = v['slider-followers-cre'];
      const convRatePct = v['slider-conv-rate-cre'];
      const arpm = v['slider-arpm-cre'];
      const dealPrem = v['slider-deal-prem-cre'];
      const dealsYr = v['slider-deals-yr-cre'];
      const fanRefPct = v['slider-fan-ref-cre'];
      const refConvPct = v['slider-ref-conv-cre'];
      const platCostAnnual = v['slider-plat-cost-cre'];

      const members = followers * (convRatePct / 100);
      const membershipRevenue = members * arpm;
      const brandDealValue = dealPrem * dealsYr;
      const referredFans = members * (fanRefPct / 100);
      const newMembersViaRef = referredFans * (refConvPct / 100);
      const referralRevenue = newMembersViaRef * arpm;
      const totalValue = membershipRevenue + brandDealValue + referralRevenue;
      const roi = platCostAnnual > 0 ? (totalValue / platCostAnnual).toFixed(1) : '0';

      return {
        'out-impact-cre': fmtCurrency(totalValue),
        'out-members-cre': fmtInt(members),
        'out-new-mem-cre': fmtInt(newMembersViaRef),
        'out-plat-cost-cre': fmtCurrency(platCostAnnual),
        'out-roi-cre': `${roi}×`,
        'f-mem-count-cre': fmtInt(members),
        'f-arpm-val-cre': fmtCurrency(arpm),
        'f-mem-rev-cre': fmtCurrency(membershipRevenue),
        'f-deals-val-cre': fmtCurrency(brandDealValue),
        'f-ref-rev-cre': `${fmtInt(newMembersViaRef)} × ${fmtCurrency(arpm)}`,
        'f-total-cre': fmtCurrency(totalValue),
      };
    }

    case 'tab-cb': {
      const totalMembers = v['slider-members-cb'];
      const avgMemberVal = v['slider-avg-val-cb'];
      const currentActiveRatePct = v['slider-active-rate-cb'];
      const liftPct = v['slider-lift-cb'];
      const refRatePct = v['slider-ref-rate-cb'];
      const contentValPerMember = v['slider-content-val-cb'];

      const activeRateTotal = (currentActiveRatePct + liftPct) / 100;
      const activeMembers = totalMembers * activeRateTotal;
      const newlyActive = totalMembers * (liftPct / 100);
      const engagementValue = newlyActive * avgMemberVal;
      const referralValue = activeMembers * (refRatePct / 100) * avgMemberVal;
      const contentValue = activeMembers * contentValPerMember;
      const totalValue = engagementValue + referralValue + contentValue;
      const annualCost = Math.round(totalMembers * 52.9867);
      const netGain = totalValue - annualCost;
      const roi = annualCost > 0 ? (totalValue / annualCost).toFixed(1) : '0';

      return {
        'out-impact-cb': fmtCurrency(totalValue),
        'out-active-mem-cb': fmtInt(activeMembers),
        'out-roi-cb': `${roi}×`,
        'out-plat-cost-cb': fmtCurrency(annualCost),
        'out-net-gain-cb': fmtCurrency(netGain),
        'f-eng-val-cb': fmtCurrency(engagementValue),
        'f-ref-val-cb': fmtCurrency(referralValue),
        'f-content-val-cb': fmtCurrency(contentValue),
        'f-total-cb': fmtCurrency(totalValue),
      };
    }

    default:
      return {};
  }
}

function buildInitialSliderValues() {
  const initial = {};
  ROI_PANES.forEach((pane) => {
    pane.sliders.forEach((s) => {
      initial[s.id] = s.defaultVal;
    });
  });
  return initial;
}

export default function RoiCalculatorPage() {
  const [activeTabId, setActiveTabId] = useState(ROI_TABS[0]?.target || 'tab-projects');
  const [sliderValues, setSliderValues] = useState(buildInitialSliderValues);
  const [openFaqIndices, setOpenFaqIndices] = useState(() => new Set());

  const activePane = useMemo(
    () => ROI_PANES.find((p) => p.id === activeTabId) || ROI_PANES[0],
    [activeTabId]
  );

  const outputs = useMemo(
    () => computePaneOutputs(activePane.id, sliderValues),
    [activePane.id, sliderValues]
  );

  const handleSliderChange = (id, val) => {
    setSliderValues((prev) => ({ ...prev, [id]: parseFloat(val) }));
  };

  const toggleFaq = (idx) => {
    setOpenFaqIndices((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  return (
    <div className="roi-page-root">
      {/* Hero Section */}
      <section className="roi-calculator-section">
        <section id="hero" className="solution-hero">
          <div className="solution-hero-content">
            <h1 className="hero-title">Calculate Potential Community ROI</h1>
            <p className="hero-subtitle">
              The ROI figures shown are indicative potential estimates for illustrative purposes only and should not be
              considered guaranteed or actual results. Actual outcomes may vary based on community size, engagement,
              business model, implementation and other factors.
            </p>
          </div>
        </section>
      </section>

      {/* Tabbed ROI Calculator */}
      <section className="tab-sections roi-sec">
        <section className="ai-solutions-page">
          <div className="services-tabs" role="tablist" aria-label="Industry ROI Calculators">
            {ROI_TABS.map((tab) => (
              <button
                key={tab.target}
                type="button"
                role="tab"
                aria-selected={activeTabId === tab.target}
                className={`ai-solutions-tab ${activeTabId === tab.target ? 'active' : ''}`}
                onClick={(e) => {
                  setActiveTabId(tab.target);
                  e.currentTarget.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="ai-solutions-card ai-solutions-tab-pane active" id={activePane.id}>
            {/* Left Inputs Column */}
            <div className="ai-solutions-card-left">
              <div className={`roi-inputs-wrapper ${activePane.inBg}`}>
                <div className="roi-inputs-header">
                  <span className="roi-badge">{activePane.badgeCount}</span>
                  <span>{activePane.inHeader}</span>
                </div>

                {activePane.sliders.map((slider) => {
                  const val = sliderValues[slider.id] ?? slider.defaultVal;
                  const pct = slider.max > slider.min ? ((val - slider.min) / (slider.max - slider.min)) * 100 : 0;

                  return (
                    <div key={slider.id} className="roi-input-group">
                      <div className="roi-label-row">
                        <div className="roi-label-col">
                          <div className="roi-label">{slider.label}</div>
                          {slider.sublabel && <div className="roi-sublabel">{slider.sublabel}</div>}
                        </div>
                        <div className="roi-value" id={slider.valId}>
                          {formatInputVal(slider.id, val)}
                        </div>
                      </div>
                      <input
                        type="range"
                        className="roi-slider"
                        id={slider.id}
                        aria-label={slider.label}
                        min={slider.min}
                        max={slider.max}
                        step={slider.step}
                        value={val}
                        onChange={(e) => handleSliderChange(slider.id, e.target.value)}
                        style={{
                          background: `linear-gradient(to right, #111827 0%, #111827 ${pct}%, #e5e7eb ${pct}%, #e5e7eb 100%)`,
                        }}
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Outputs Column */}
            <div className="ai-solutions-card-right">
              <div className={`roi-outputs-wrapper ${activePane.outBg}`}>
                <div className="roi-impact-box">
                  <div className="roi-impact-label">{activePane.impactLabel}</div>
                  <div className="roi-impact-value" id={activePane.impactId}>
                    {outputs[activePane.impactId]}
                  </div>
                  <div className="roi-impact-sub">{activePane.impactSub}</div>
                </div>

                <div className="roi-grid">
                  {activePane.gridItems.map((item) => (
                    <div key={item.id} className="roi-grid-item">
                      <div className="roi-grid-label">{item.label}</div>
                      <div className="roi-grid-value" id={item.id}>
                        {outputs[item.id]}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="roi-formula-banner">{activePane.formulaBanner}</div>
                <div className="roi-formula-bar">{activePane.formulaBar}</div>

                <div className="roi-formula-breakdown">
                  {activePane.formulaRows.map((row) => (
                    <div
                      key={row.id}
                      className="roi-formula-row"
                      style={row.isTotal ? { marginTop: '8px' } : undefined}
                    >
                      <span
                        className="roi-f-label"
                        style={row.isTotal ? { fontWeight: 600, color: '#111827' } : undefined}
                      >
                        {row.label}
                      </span>
                      <span className={`roi-f-val ${row.isTotal ? 'blue' : ''}`} id={row.id}>
                        {outputs[row.id]}
                      </span>
                    </div>
                  ))}

                  {activePane.whyExplanation && (
                    <details key={activePane.id} className="roi-formula-dropdown">
                      <summary>
                        <span>Why this formula?</span>
                        <ChevronDown size={14} className="icon" aria-hidden="true" />
                      </summary>
                      <div className="roi-why-body">{activePane.whyExplanation}</div>
                    </details>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </section>

      {/* FAQs */}
      <section className="solution-faq-section top-space bottom-space">
        <div className="enterprise-heading-box">
          <h2 className="enterprise-title-main">Frequently Asked Questions</h2>
        </div>

        <div className="innerpage-faq-list">
          {ROI_FAQS.map((faq, idx) => {
            const isOpen = openFaqIndices.has(idx);
            return (
              <div key={faq.question} className={`innerpage-faq-item ${isOpen ? 'active' : ''}`}>
                <button
                  type="button"
                  className="innerpage-faq-question"
                  aria-expanded={isOpen}
                  onClick={() => toggleFaq(idx)}
                >
                  <h3>{faq.question}</h3>
                  <ChevronDown size={24} className="innerpage-faq-icon" aria-hidden="true" />
                </button>
                <div className="innerpage-faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

