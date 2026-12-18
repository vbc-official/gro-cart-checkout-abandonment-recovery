import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
