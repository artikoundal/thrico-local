export const ROI_TABS = [
  {
    "target": "tab-projects",
    "label": "D2C Brands"
  },
  {
    "target": "tab-marketing",
    "label": "Enterprise"
  },
  {
    "target": "tab-product-eng",
    "label": "Associations"
  },
  {
    "target": "tab-it",
    "label": "Academia"
  },
  {
    "target": "tab-hr",
    "label": "Creators"
  },
  {
    "target": "tab-cb",
    "label": "Community Builders"
  }
];

export const ROI_PANES = [
  {
    "id": "tab-projects",
    "inBg": "startups-bg",
    "outBg": "startups-bg",
    "badgeCount": "9",
    "inHeader": "YOUR INPUTS",
    "sliders": [
      {
        "id": "slider-cust-d2c",
        "min": 1000.0,
        "max": 1000000.0,
        "step": 1000.0,
        "defaultVal": 100000.0,
        "label": "Total customers (annual)",
        "sublabel": "Unique customers who ordered in the last 12 months",
        "valId": "val-cust-d2c"
      },
      {
        "id": "slider-aov-d2c",
        "min": 100.0,
        "max": 10000.0,
        "step": 50.0,
        "defaultVal": 1500.0,
        "label": "Average order value",
        "sublabel": "Typical order size in ₹",
        "valId": "val-aov-d2c"
      },
      {
        "id": "slider-rep-rate-d2c",
        "min": 1.0,
        "max": 80.0,
        "step": 1.0,
        "defaultVal": 25.0,
        "label": "Current repeat purchase rate",
        "sublabel": "% of customers who order more than once",
        "valId": "val-rep-rate-d2c"
      },
      {
        "id": "slider-lift-d2c",
        "min": 1.0,
        "max": 30.0,
        "step": 1.0,
        "defaultVal": 10.0,
        "label": "Expected repeat-rate lift",
        "sublabel": "Percentage-point increase from community (industry range: 5–15pp)",
        "valId": "val-lift-d2c"
      },
      {
        "id": "slider-repeat-orders-d2c",
        "min": 1.0,
        "max": 10.0,
        "step": 1.0,
        "defaultVal": 3.0,
        "label": "Repeat orders per re-engaged customer",
        "sublabel": "Extra orders/year per customer who now repeats",
        "valId": "val-repeat-orders-d2c"
      },
      {
        "id": "slider-ref-rate-d2c",
        "min": 1.0,
        "max": 50.0,
        "step": 1.0,
        "defaultVal": 12.0,
        "label": "Member referral rate",
        "sublabel": "% of community members who refer at least one new customer/year",
        "valId": "val-ref-rate-d2c"
      },
      {
        "id": "slider-cac-d2c",
        "min": 50.0,
        "max": 5000.0,
        "step": 50.0,
        "defaultVal": 600.0,
        "label": "Current paid CAC",
        "sublabel": "Cost to acquire one customer via paid channels",
        "valId": "val-cac-d2c"
      },
      {
        "id": "slider-cac-red-d2c",
        "min": 10.0,
        "max": 90.0,
        "step": 5.0,
        "defaultVal": 60.0,
        "label": "CAC reduction on referred customers",
        "sublabel": "% cheaper a referral-driven customer is vs. paid CAC",
        "valId": "val-cac-red-d2c"
      },
      {
        "id": "slider-plat-cost-d2c",
        "min": 10000.0,
        "max": 1000000.0,
        "step": 10000.0,
        "defaultVal": 340000.0,
        "label": "Thrico platform cost (monthly)",
        "sublabel": "Estimated community platform investment",
        "valId": "val-plat-cost-d2c"
      }
    ],
    "impactLabel": "PROJECTED ANNUAL IMPACT",
    "impactId": "out-impact-d2c",
    "impactSub": "in combined annual value: repeat revenue, referrals, UGC & CAC savings",
    "gridItems": [
      {
        "label": "REFERRED CUSTOMERS/YR",
        "id": "out-referred-d2c"
      },
      {
        "label": "EST. ROI MULTIPLE",
        "id": "out-roi-d2c"
      },
      {
        "label": "ANNUAL PLATFORM COST",
        "id": "out-plat-cost-d2c"
      },
      {
        "label": "NET GAIN AFTER COST",
        "id": "out-net-gain-d2c"
      }
    ],
    "formulaBanner": "THE FORMULA",
    "formulaBar": "Total Value = Repeat Revenue + Referral Revenue + UGC Value Offset + CAC Savings",
    "formulaRows": [
      {
        "label": "Repeat revenue (lapsed × lift × orders × AOV)",
        "id": "f-repeat-rev-d2c",
        "isTotal": false
      },
      {
        "label": "+ Referral revenue (members × referral rate × AOV)",
        "id": "f-referral-rev-d2c",
        "isTotal": false
      },
      {
        "label": "+ UGC value offset (members × 10% of AOV)",
        "id": "f-ugc-val-d2c",
        "isTotal": false
      },
      {
        "label": "+ CAC savings (referred × CAC reduction)",
        "id": "f-cac-savings-d2c",
        "isTotal": false
      },
      {
        "label": "= Total annual value",
        "id": "f-total-d2c",
        "isTotal": true
      }
    ],
    "whyExplanation": "Repeat purchase lift is the core lever, but a community compounds through three more channels: members refer new customers at a measurable rate (a CAC-free acquisition source), members generate UGC that offsets paid content production cost, and referral-driven customers convert at a materially lower CAC than paid channels—so every referred customer also saves you money, not just earns it."
  },
  {
    "id": "tab-marketing",
    "inBg": "enterprise-bg",
    "outBg": "enterprise-bg",
    "badgeCount": "8",
    "inHeader": "YOUR INPUTS",
    "sliders": [
      {
        "id": "slider-emp-ent",
        "min": 100.0,
        "max": 50000.0,
        "step": 100.0,
        "defaultVal": 5000.0,
        "label": "Total employees",
        "sublabel": "Headcount across the organisation",
        "valId": "val-emp-ent"
      },
      {
        "id": "slider-cost-ent",
        "min": 100000.0,
        "max": 5000000.0,
        "step": 50000.0,
        "defaultVal": 850000.0,
        "label": "Avg. fully-loaded cost per employee",
        "sublabel": "Annual salary + benefits + overhead",
        "valId": "val-cost-ent"
      },
      {
        "id": "slider-eng-rate-ent",
        "min": 5.0,
        "max": 80.0,
        "step": 1.0,
        "defaultVal": 20.0,
        "label": "Current engagement rate",
        "sublabel": "% of employees rated \"engaged\" (global avg: ~20%)",
        "valId": "val-eng-rate-ent"
      },
      {
        "id": "slider-lift-ent",
        "min": 1.0,
        "max": 25.0,
        "step": 1.0,
        "defaultVal": 5.0,
        "label": "Expected engagement-point lift",
        "sublabel": "Realistic gain from a unified engagement platform",
        "valId": "val-lift-ent"
      },
      {
        "id": "slider-dis-factor-ent",
        "min": 1.0,
        "max": 35.0,
        "step": 1.0,
        "defaultVal": 9.0,
        "label": "Disengagement cost factor",
        "sublabel": "Est. productivity loss per disengaged employee (Gallup benchmark: ~9%)",
        "valId": "val-dis-factor-ent"
      },
      {
        "id": "slider-advocacy-ent",
        "min": 1.0,
        "max": 50.0,
        "step": 1.0,
        "defaultVal": 15.0,
        "label": "Employees actively sharing content",
        "sublabel": "% of employees who reshare company content monthly",
        "valId": "val-advocacy-ent"
      },
      {
        "id": "slider-media-ent",
        "min": 1000.0,
        "max": 50000.0,
        "step": 500.0,
        "defaultVal": 6000.0,
        "label": "Equivalent paid media value per advocate",
        "sublabel": "Annual paid-reach value one active employee advocate replaces",
        "valId": "val-media-ent"
      },
      {
        "id": "slider-plat-cost-ent",
        "min": 100000.0,
        "max": 10000000.0,
        "step": 100000.0,
        "defaultVal": 2500000.0,
        "label": "Thrico platform cost (annual)",
        "sublabel": "Estimated engagement platform investment",
        "valId": "val-plat-cost-ent"
      }
    ],
    "impactLabel": "PROJECTED ANNUAL IMPACT",
    "impactId": "out-impact-ent",
    "impactSub": "in recovered productivity + employee advocacy media value",
    "gridItems": [
      {
        "label": "ACTIVE EMPLOYEE ADVOCATES",
        "id": "out-advocates-ent"
      },
      {
        "label": "EST. ROI MULTIPLE",
        "id": "out-roi-ent"
      },
      {
        "label": "ANNUAL PLATFORM COST",
        "id": "out-plat-cost-ent"
      },
      {
        "label": "NET GAIN AFTER COST",
        "id": "out-net-gain-ent"
      }
    ],
    "formulaBanner": "THE FORMULA",
    "formulaBar": "Total Value = Engagement Recovery + Employee Advocacy Media Value",
    "formulaRows": [
      {
        "label": "Total disengagement cost (payroll basis)",
        "id": "f-dis-cost-ent",
        "isTotal": false
      },
      {
        "label": "× Engagement lift ÷ disengaged pool",
        "id": "f-lift-ent",
        "isTotal": false
      },
      {
        "label": "= Engagement recovery value",
        "id": "f-recovery-ent",
        "isTotal": false
      },
      {
        "label": "+ Advocates × media value/advocate",
        "id": "f-advocacy-ent",
        "isTotal": false
      },
      {
        "label": "= Total annual value",
        "id": "f-total-ent",
        "isTotal": true
      }
    ],
    "whyExplanation": "Disengagement costs are the primary lever — Gallup estimates ~9% of payroll cost lost to disengaged employees globally. On top of that, employees who share company content organically generate reach that would otherwise require paid media: content shared by employees gets ~8× the engagement of the same content on brand channels (MSLGroup), which this model values as an equivalent paid-media cost avoided."
  },
  {
    "id": "tab-product-eng",
    "inBg": "associations-bg",
    "outBg": "associations-bg",
    "badgeCount": "8",
    "inHeader": "YOUR INPUTS",
    "sliders": [
      {
        "id": "slider-mem-ass",
        "min": 1000.0,
        "max": 100000.0,
        "step": 1000.0,
        "defaultVal": 10000.0,
        "label": "Total members",
        "sublabel": "Current paid membership base",
        "valId": "val-mem-ass"
      },
      {
        "id": "slider-churn-ass",
        "min": 1.0,
        "max": 50.0,
        "step": 1.0,
        "defaultVal": 20.0,
        "label": "Current annual churn rate",
        "sublabel": "% of members who don't renew each year",
        "valId": "val-churn-ass"
      },
      {
        "id": "slider-churn-red-ass",
        "min": 5.0,
        "max": 60.0,
        "step": 1.0,
        "defaultVal": 25.0,
        "label": "Expected churn reduction",
        "sublabel": "% of at-risk members retained via community engagement",
        "valId": "val-churn-red-ass"
      },
      {
        "id": "slider-dues-ass",
        "min": 500.0,
        "max": 50000.0,
        "step": 500.0,
        "defaultVal": 8000.0,
        "label": "Average annual dues",
        "sublabel": "Typical membership fee per member",
        "valId": "val-dues-ass"
      },
      {
        "id": "slider-nondues-ass",
        "min": 100.0,
        "max": 20000.0,
        "step": 100.0,
        "defaultVal": 1500.0,
        "label": "Non-dues revenue per retained member",
        "sublabel": "Events, sponsorships, marketplace revenue per member",
        "valId": "val-nondues-ass"
      },
      {
        "id": "slider-ref-rate-ass",
        "min": 1.0,
        "max": 40.0,
        "step": 1.0,
        "defaultVal": 8.0,
        "label": "Member referral rate",
        "sublabel": "% of engaged members who refer a new member/year",
        "valId": "val-ref-rate-ass"
      },
      {
        "id": "slider-ref-conv-ass",
        "min": 5.0,
        "max": 90.0,
        "step": 5.0,
        "defaultVal": 40.0,
        "label": "Referral-to-member conversion",
        "sublabel": "% of referrals who actually join as paying members",
        "valId": "val-ref-conv-ass"
      },
      {
        "id": "slider-plat-cost-ass",
        "min": 50000.0,
        "max": 3000000.0,
        "step": 50000.0,
        "defaultVal": 600000.0,
        "label": "Thrico platform cost (annual)",
        "sublabel": "Estimated community platform investment",
        "valId": "val-plat-cost-ass"
      }
    ],
    "impactLabel": "PROJECTED ANNUAL IMPACT",
    "impactId": "out-impact-ass",
    "impactSub": "in retained dues + non-dues revenue + referral-driven new members",
    "gridItems": [
      {
        "label": "MEMBERS RETAINED",
        "id": "out-retained-ass"
      },
      {
        "label": "NEW MEMBERS VIA REFERRAL",
        "id": "out-new-mem-ass"
      },
      {
        "label": "ANNUAL PLATFORM COST",
        "id": "out-plat-cost-ass"
      },
      {
        "label": "EST. ROI MULTIPLE",
        "id": "out-roi-ass"
      }
    ],
    "formulaBanner": "THE FORMULA",
    "formulaBar": "Total Value = Retained Dues + Non-Dues Revenue + Referral-Driven New Members",
    "formulaRows": [
      {
        "label": "Members retained (at-risk × churn reduction)",
        "id": "f-retained-count-ass",
        "isTotal": false
      },
      {
        "label": "× (Dues + Non-dues revenue)",
        "id": "f-per-mem-rev-ass",
        "isTotal": false
      },
      {
        "label": "= Retention value",
        "id": "f-retention-val-ass",
        "isTotal": false
      },
      {
        "label": "+ Referrals × conversion × dues",
        "id": "f-referral-val-ass",
        "isTotal": false
      },
      {
        "label": "= Total annual value",
        "id": "f-total-ass",
        "isTotal": true
      }
    ],
    "whyExplanation": "52% of association members cite 'lack of engagement,' not price, as the top reason they don't renew — retention is the primary lever. On top of that, engaged members refer new members at a measurable rate; this model adds that referral-driven growth as new first-year dues, since referred members are typically the cheapest and highest-retention acquisition channel an association has."
  },
  {
    "id": "tab-it",
    "inBg": "academia-bg",
    "outBg": "academia-bg",
    "badgeCount": "7",
    "inHeader": "YOUR INPUTS",
    "sliders": [
      {
        "id": "slider-alumni-aca",
        "min": 1000.0,
        "max": 500000.0,
        "step": 1000.0,
        "defaultVal": 25000.0,
        "label": "Contactable alumni base",
        "sublabel": "Alumni with a valid, reachable contact record",
        "valId": "val-alumni-aca"
      },
      {
        "id": "slider-giving-rate-aca",
        "min": 1.0,
        "max": 50.0,
        "step": 1.0,
        "defaultVal": 10.0,
        "label": "Current giving participation rate",
        "sublabel": "% of alumni who donate annually",
        "valId": "val-giving-rate-aca"
      },
      {
        "id": "slider-mentor-conv-aca",
        "min": 1.0,
        "max": 30.0,
        "step": 1.0,
        "defaultVal": 8.0,
        "label": "Alumni converted to mentors",
        "sublabel": "% of contactable alumni who become active mentors",
        "valId": "val-mentor-conv-aca"
      },
      {
        "id": "slider-mentor-uplift-aca",
        "min": 10.0,
        "max": 100.0,
        "step": 5.0,
        "defaultVal": 90.0,
        "label": "Mentor giving-uplift rate",
        "sublabel": "Increased donation likelihood for mentoring alumni (benchmark: ~89%)",
        "valId": "val-mentor-uplift-aca"
      },
      {
        "id": "slider-avg-gift-aca",
        "min": 500.0,
        "max": 50000.0,
        "step": 500.0,
        "defaultVal": 5000.0,
        "label": "Average annual gift size",
        "sublabel": "Typical individual donation amount",
        "valId": "val-avg-gift-aca"
      },
      {
        "id": "slider-alumni-ref-aca",
        "min": 1.0,
        "max": 30.0,
        "step": 1.0,
        "defaultVal": 6.0,
        "label": "Alumni referral rate",
        "sublabel": "% of engaged alumni who refer a new donor or prospective student/year",
        "valId": "val-alumni-ref-aca"
      },
      {
        "id": "slider-plat-cost-aca",
        "min": 50000.0,
        "max": 2000000.0,
        "step": 50000.0,
        "defaultVal": 400000.0,
        "label": "Thrico platform cost (annual)",
        "sublabel": "Estimated community & mentorship platform investment",
        "valId": "val-plat-cost-aca"
      }
    ],
    "impactLabel": "PROJECTED ANNUAL IMPACT",
    "impactId": "out-impact-aca",
    "impactSub": "in additional annual giving from mentorship + alumni referrals",
    "gridItems": [
      {
        "label": "ACTIVE ALUMNI MENTORS",
        "id": "out-mentors-aca"
      },
      {
        "label": "REFERRALS GENERATED/YR",
        "id": "out-referrals-aca"
      },
      {
        "label": "ANNUAL PLATFORM COST",
        "id": "out-plat-cost-aca"
      },
      {
        "label": "EST. ROI MULTIPLE",
        "id": "out-roi-aca"
      }
    ],
    "formulaBanner": "THE FORMULA",
    "formulaBar": "Total Value = Mentor Giving Uplift + Referral Value (new donors + admits)",
    "formulaRows": [
      {
        "label": "Alumni mentors × giving rate × uplift",
        "id": "f-mentor-donors-aca",
        "isTotal": false
      },
      {
        "label": "× Avg. gift size",
        "id": "f-avg-gift-val-aca",
        "isTotal": false
      },
      {
        "label": "= Mentor giving uplift",
        "id": "f-giving-uplift-val-aca",
        "isTotal": false
      },
      {
        "label": "+ Referrals (engaged alumni × referral rate)",
        "id": "f-referral-count-aca",
        "isTotal": false
      },
      {
        "label": "× Value per referral (50% of avg. gift)",
        "id": "f-ref-unit-val-aca",
        "isTotal": false
      },
      {
        "label": "= Total annual value",
        "id": "f-total-aca",
        "isTotal": true
      }
    ],
    "whyExplanation": "Alumni who mentor a current student are 88.7% more likely to donate in the future (Gravyty, 2025) — the primary lever. On top of that, engaged alumni also refer new donors and prospective students into your community; this model adds that referral value using a conservative per-referral value based on your average gift size."
  },
  {
    "id": "tab-hr",
    "inBg": "creators-bg",
    "outBg": "creators-bg",
    "badgeCount": "8",
    "inHeader": "YOUR INPUTS",
    "sliders": [
      {
        "id": "slider-followers-cre",
        "min": 10000.0,
        "max": 5000000.0,
        "step": 10000.0,
        "defaultVal": 500000.0,
        "label": "Total social followers",
        "sublabel": "Combined following across platforms",
        "valId": "val-followers-cre"
      },
      {
        "id": "slider-conv-rate-cre",
        "min": 0.5,
        "max": 20.0,
        "step": 0.5,
        "defaultVal": 2.0,
        "label": "Social-to-community conversion",
        "sublabel": "% of followers who join your owned community",
        "valId": "val-conv-rate-cre"
      },
      {
        "id": "slider-arpm-cre",
        "min": 100.0,
        "max": 10000.0,
        "step": 100.0,
        "defaultVal": 1200.0,
        "label": "Avg. revenue per community member",
        "sublabel": "Membership fees, digital products, brand-deal premium (annual)",
        "valId": "val-arpm-cre"
      },
      {
        "id": "slider-deal-prem-cre",
        "min": 5000.0,
        "max": 500000.0,
        "step": 5000.0,
        "defaultVal": 75000.0,
        "label": "Brand deal premium",
        "sublabel": "Extra value per campaign from verified, segmented audience data",
        "valId": "val-deal-prem-cre"
      },
      {
        "id": "slider-deals-yr-cre",
        "min": 1.0,
        "max": 50.0,
        "step": 1.0,
        "defaultVal": 6.0,
        "label": "Brand deals per year",
        "sublabel": "Number of sponsored campaigns run annually",
        "valId": "val-deals-yr-cre"
      },
      {
        "id": "slider-fan-ref-cre",
        "min": 1.0,
        "max": 50.0,
        "step": 1.0,
        "defaultVal": 15.0,
        "label": "Fan referral rate",
        "sublabel": "% of community members who refer another fan/year",
        "valId": "val-fan-ref-cre"
      },
      {
        "id": "slider-ref-conv-cre",
        "min": 5.0,
        "max": 90.0,
        "step": 5.0,
        "defaultVal": 35.0,
        "label": "Referral-to-member conversion",
        "sublabel": "% of referred fans who actually join as members",
        "valId": "val-ref-conv-cre"
      },
      {
        "id": "slider-plat-cost-cre",
        "min": 50000.0,
        "max": 5000000.0,
        "step": 50000.0,
        "defaultVal": 1000000.0,
        "label": "Thrico platform cost (annual)",
        "sublabel": "Estimated community platform investment",
        "valId": "val-plat-cost-cre"
      }
    ],
    "impactLabel": "PROJECTED ANNUAL IMPACT",
    "impactId": "out-impact-cre",
    "impactSub": "in annual community, brand-deal & referral revenue",
    "gridItems": [
      {
        "label": "COMMUNITY MEMBERS",
        "id": "out-members-cre"
      },
      {
        "label": "NEW MEMBERS VIA REFERRAL",
        "id": "out-new-mem-cre"
      },
      {
        "label": "ANNUAL PLATFORM COST",
        "id": "out-plat-cost-cre"
      },
      {
        "label": "EST. ROI MULTIPLE",
        "id": "out-roi-cre"
      }
    ],
    "formulaBanner": "THE FORMULA",
    "formulaBar": "Total Value = Membership Revenue + Brand Deal Premium + Fan Referral Revenue",
    "formulaRows": [
      {
        "label": "Community members (Followers × Conversion %)",
        "id": "f-mem-count-cre",
        "isTotal": false
      },
      {
        "label": "× Avg. revenue per member",
        "id": "f-arpm-val-cre",
        "isTotal": false
      },
      {
        "label": "= Membership revenue",
        "id": "f-mem-rev-cre",
        "isTotal": false
      },
      {
        "label": "+ Brand deal premium × deals/yr",
        "id": "f-deals-val-cre",
        "isTotal": false
      },
      {
        "label": "+ Referred members × ARPM",
        "id": "f-ref-rev-cre",
        "isTotal": false
      },
      {
        "label": "= Total annual value",
        "id": "f-total-cre",
        "isTotal": true
      }
    ],
    "whyExplanation": "Owned-channel push reach runs 70–80% vs. 5–10% organic social reach, and community members convert to paying supporters at meaningfully higher rates than passive followers — the core membership + brand-deal levers. On top of that, superfans refer other fans directly into the community at no acquisition cost; this model adds that referral-driven membership growth as a third, compounding value stream."
  },
  {
    "id": "tab-cb",
    "inBg": "community-builder-bg",
    "outBg": "community-builder-bg",
    "badgeCount": "6",
    "inHeader": "YOUR COMMUNITY",
    "sliders": [
      {
        "id": "slider-members-cb",
        "min": 500.0,
        "max": 100000.0,
        "step": 500.0,
        "defaultVal": 10000.0,
        "label": "Total community members",
        "sublabel": "From a first 500 to a community in the lakhs — Thrico’s pricing scales with you automatically",
        "valId": "val-members-cb"
      },
      {
        "id": "slider-avg-val-cb",
        "min": 100.0,
        "max": 10000.0,
        "step": 50.0,
        "defaultVal": 1200.0,
        "label": "Average value per active member / year",
        "sublabel": "Revenue, subscription value, or estimated worth of one engaged member",
        "valId": "val-avg-val-cb"
      },
      {
        "id": "slider-active-rate-cb",
        "min": 1.0,
        "max": 60.0,
        "step": 1.0,
        "defaultVal": 15.0,
        "label": "Current active/engaged member rate",
        "sublabel": "% of your community that's genuinely active today",
        "valId": "val-active-rate-cb"
      },
      {
        "id": "slider-lift-cb",
        "min": 1.0,
        "max": 50.0,
        "step": 1.0,
        "defaultVal": 20.0,
        "label": "Expected engagement lift from Thrico",
        "sublabel": "Percentage-point increase in active members from gamification & loyalty",
        "valId": "val-lift-cb"
      },
      {
        "id": "slider-ref-rate-cb",
        "min": 1.0,
        "max": 40.0,
        "step": 1.0,
        "defaultVal": 10.0,
        "label": "Referral rate among engaged members",
        "sublabel": "% of active members who bring in one new member/year",
        "valId": "val-ref-rate-cb"
      },
      {
        "id": "slider-content-val-cb",
        "min": 10.0,
        "max": 1000.0,
        "step": 10.0,
        "defaultVal": 150.0,
        "label": "Content value per active member / year",
        "sublabel": "Value of UGC & peer answers an active member creates for you",
        "valId": "val-content-val-cb"
      }
    ],
    "impactLabel": "PROJECTED ANNUAL IMPACT",
    "impactId": "out-impact-cb",
    "impactSub": "in combined annual value: engagement, referrals & member-made content",
    "gridItems": [
      {
        "label": "ACTIVE MEMBERS",
        "id": "out-active-mem-cb"
      },
      {
        "label": "EST. ROI MULTIPLE",
        "id": "out-roi-cb"
      },
      {
        "label": "ANNUAL PLATFORM COST",
        "id": "out-plat-cost-cb"
      },
      {
        "label": "NET GAIN AFTER COST",
        "id": "out-net-gain-cb"
      }
    ],
    "formulaBanner": "THE FORMULA",
    "formulaBar": "Total Value = Engagement Value + Referral Value + Content Value",
    "formulaRows": [
      {
        "label": "Engagement value (newly active × value/member)",
        "id": "f-eng-val-cb",
        "isTotal": false
      },
      {
        "label": "+ Referral value (active × referral rate × value/member)",
        "id": "f-ref-val-cb",
        "isTotal": false
      },
      {
        "label": "+ Content value (active members × content value)",
        "id": "f-content-val-cb",
        "isTotal": false
      },
      {
        "label": "= Total annual value",
        "id": "f-total-cb",
        "isTotal": true
      }
    ],
    "whyExplanation": "Every community, regardless of size or category, creates value the same three ways: members who become newly active are worth more to you than passive followers (engagement value), engaged members bring in others without a marketing budget (referral value), and active members create content and answers that a builder would otherwise have to pay for (content value). What makes Thrico’s pricing democratic is the fourth line: platform cost itself grows far slower than your community does, so the ratio of value created to cost keeps improving as you scale — a 500-member community and a 5,00,000-member community both start from the same ₹8,500 entry point per 500 members, priced on the same curve."
  }
];

export const ROI_FAQS = [
  {
    "question": "What is the Thrico ROI Calculator?",
    "answer": "The Thrico ROI Calculator is an indicative tool that helps organisations estimate the potential value of building and growing a community based on selected inputs and assumptions."
  },
  {
    "question": "How does the ROI Calculator work?",
    "answer": "It uses inputs such as community size, engagement levels, and other key metrics to generate indicative estimates of potential community value."
  },
  {
    "question": "Are the results guaranteed?",
    "answer": "No. The results are indicative estimates, not guarantees. Actual outcomes depend on participation, implementation, engagement, and business objectives."
  },
  {
    "question": "What should I use the calculated ROI for?",
    "answer": "Use it to build an initial business case, compare different growth scenarios, and understand how engagement can influence community value."
  },
  {
    "question": "Can I use the results to plan my community strategy?",
    "answer": "Yes. The calculator provides a strong starting point for planning, but organisations should validate the estimates against their own goals, audience, and engagement strategy."
  }
];
