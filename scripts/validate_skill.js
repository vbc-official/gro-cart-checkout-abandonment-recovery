#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
  "id": "338",
  "slug": "gro-cart-checkout-abandonment-recovery",
  "title": "Multi-Channel Cart and Checkout Abandonment Recovery Flows",
  "description": "Builds segmented multi-channel cart and checkout abandonment recovery flows across email, SMS, and retargeting without training customers to wait for discounts.",
  "category": "Growth, Paid Ads & CRO",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Funnel Abandonment Rates",
      "detail": "View-to-Cart, Cart-to-Checkout, and Checkout-to-Purchase rates by device (mobile vs. desktop)."
    },
    {
      "field": "ESP & SMS Stack",
      "detail": "Email/SMS platform (e.g., Klaviyo, Braze, Customer.io) and consent/opt-in rules."
    },
    {
      "field": "Margin & Discount Policy",
      "detail": "Gross margin floor, free-shipping threshold, and whether first-time vs. repeat buyers qualify for incentives."
    },
    {
      "field": "Checkout Technical Telemetry",
      "detail": "Page load speed, payment gateway error logs, and express-wallet adoption rate."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Fix Technical Checkout Friction First",
      "actions": [
        "Audit mobile checkout speed, guest-checkout availability, express wallets (Apple Pay/Shop Pay), and unexpected shipping fee shocks.",
        "Display total landed cost (shipping + tax estimate) early in the cart drawer."
      ]
    },
    {
      "stepTitle": "Segment Recovery Flows by Intent and Buyer History",
      "actions": [
        "Split Checkout-Started (highest intent) from Cart-Added (medium intent) and Browse-Abandoned (low intent).",
        "Branch flows by First-Time Buyer vs. Repeat Buyer, and High Cart Value (>= 1.5x AOV) vs. Standard Cart Value."
      ]
    },
    {
      "stepTitle": "Sequence Multi-Channel Touchpoints",
      "actions": [
        "Touch 1 (1-2 hours): Plain-text or clean dynamic cart reminder ('Did something go wrong?' + direct 1-click checkout restore link) with zero discount.",
        "Touch 2 (20-24 hours): Address top objection (reviews, warranty, free returns, sizing help) via email or SMS (if opted in).",
        "Touch 3 (48-72 hours): Conditional incentive (free shipping or time-boxed 10% off) ONLY for first-time buyers above minimum cart value."
      ]
    },
    {
      "stepTitle": "Enforce Cross-Channel Suppression Rules",
      "actions": [
        "Configure real-time exit triggers when `Placed Order` fires or when a higher-priority checkout flow starts.",
        "Cap SMS frequency and respect quiet hours (local time 8am-9pm) to prevent unsubscribes."
      ]
    },
    {
      "stepTitle": "Measure Incremental Recovery Lift",
      "actions": [
        "Run a 10% holdout group on Touch 3 discounts to verify incremental revenue rather than cannibalized full-price sales.",
        "Track Recovered Revenue per Recipient (RPR) and unsubscribe rate per message."
      ]
    }
  ],
  "rules": [
    "Discount Holdout Rule: Never offer a discount on Touch 1 (< 4 hours); 40-60% of recoverable carts convert on a simple reminder.",
    "Anti-Gaming Rule: Limit abandonment discount eligibility to once every 90-180 days per email/phone.",
    "Target Checkout Recovery Rate: 10-18% of abandoned checkouts recovered via email + SMS combined."
  ],
  "pitfalls": [
    "Sending an immediate 15%-off coupon 30 minutes after abandonment, training repeat buyers to game the cart.",
    "Linking back to the homepage instead of a pre-populated, persistent cart/checkout restore URL.",
    "Firing both Browse, Cart, and Checkout flows simultaneously to the same user."
  ],
  "checklist": [
    "Segmented flow architecture diagram (Checkout vs. Cart vs. Browse + First-Time vs. Repeat).",
    "3-touch email and SMS copy templates with dynamic cart-restore links.",
    "Suppression, quiet-hours, and discount anti-gaming ruleset.",
    "Incremental holdout test plan for Touch 3 incentives."
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function renderFullPlaybook(payload) {
  const val = validateInput(payload || {});
  const out = [
    `# Playbook: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `Ready: ${val.ready} (${val.readinessPercent}%)`,
    "",
    "## Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((s, i) => {
    out.push(`${i + 1}. ${s.stepTitle}`);
    s.actions.forEach((a) => out.push(`   - ${a}`));
  });
  out.push("", "## Rules");
  SKILL_SPEC.rules.forEach((r) => out.push(`- ${r}`));
  return out.join("\n");
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
