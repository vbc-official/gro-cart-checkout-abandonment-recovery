#!/usr/bin/env python3
"""Python runner and input validator for gro-cart-checkout-abandonment-recovery."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
