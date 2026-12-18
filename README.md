# Multi-Channel Cart and Checkout Abandonment Recovery Flows (Luồng khôi phục giỏ hàng và thanh toán bị bỏ dở đa kênh)

> **Category / Danh mục:** Growth, Paid Ads & CRO | **Repository:** `vbc-official/gro-cart-checkout-abandonment-recovery` | **License:** MIT

- **EN:** Builds segmented multi-channel cart and checkout abandonment recovery flows across email, SMS, and retargeting without training customers to wait for discounts.
- **VI:** **Luồng khôi phục giỏ hàng và thanh toán bị bỏ dở đa kênh** - Xây dựng chuỗi nhắc nhở giỏ hàng bị bỏ quên phân khúc theo hành vi qua email, SMS và retargeting mà không tạo thói quen chờ mã giảm giá cho khách hàng.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Multi-Channel Cart and Checkout Abandonment Recovery Flows** (**Luồng khôi phục giỏ hàng và thanh toán bị bỏ dở đa kênh**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Checkout abandonment exceeds 65-70% and recovery flows rely on a single generic 10%-off email.
- Customers abandon carts repeatedly just to trigger automated discount codes.
- Adding SMS or push notifications alongside email requires strict suppression and timing rules.

**Sample Prompts (EN / VI):**
- *"Use `gro-cart-checkout-abandonment-recovery` to execute Multi-Channel Cart and Checkout Abandonment Recovery Flows for my current project."*
- *"Áp dụng skill `gro-cart-checkout-abandonment-recovery` (Luồng khôi phục giỏ hàng và thanh toán bị bỏ dở đa kênh) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Multi-Channel Cart and Checkout Abandonment Recovery Flows."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Separate Browse Abandonment, Add-to-Cart Abandonment, and Checkout-Started Abandonment.
- Lead with service, urgency, and trust proof before offering margin-eroding discounts.
- Suppress customers immediately upon purchase across all channels to prevent awkward post-buy promos.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Funnel Abandonment Rates** | View-to-Cart, Cart-to-Checkout, and Checkout-to-Purchase rates by device (mobile vs. desktop). |
| **ESP & SMS Stack** | Email/SMS platform (e.g., Klaviyo, Braze, Customer.io) and consent/opt-in rules. |
| **Margin & Discount Policy** | Gross margin floor, free-shipping threshold, and whether first-time vs. repeat buyers qualify for incentives. |
| **Checkout Technical Telemetry** | Page load speed, payment gateway error logs, and express-wallet adoption rate. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Funnel Abandonment Rates": "<View-to-Cart, Cart-to-Checkout, and Checkout-to->",
  "ESP & SMS Stack": "<Email/SMS platform (e.g., Klaviyo, Braze, Custom>",
  "Margin & Discount Policy": "<Gross margin floor, free-shipping threshold, and>",
  "Checkout Technical Telemetry": "<Page load speed, payment gateway error logs, and>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Fix Technical Checkout Friction First
  - Audit mobile checkout speed, guest-checkout availability, express wallets (Apple Pay/Shop Pay), and unexpected shipping fee shocks.
  - Display total landed cost (shipping + tax estimate) early in the cart drawer.

### Step 2: Segment Recovery Flows by Intent and Buyer History
  - Split Checkout-Started (highest intent) from Cart-Added (medium intent) and Browse-Abandoned (low intent).
  - Branch flows by First-Time Buyer vs. Repeat Buyer, and High Cart Value (>= 1.5x AOV) vs. Standard Cart Value.

### Step 3: Sequence Multi-Channel Touchpoints
  - Touch 1 (1-2 hours): Plain-text or clean dynamic cart reminder ('Did something go wrong?' + direct 1-click checkout restore link) with zero discount.
  - Touch 2 (20-24 hours): Address top objection (reviews, warranty, free returns, sizing help) via email or SMS (if opted in).
  - Touch 3 (48-72 hours): Conditional incentive (free shipping or time-boxed 10% off) ONLY for first-time buyers above minimum cart value.

### Step 4: Enforce Cross-Channel Suppression Rules
  - Configure real-time exit triggers when `Placed Order` fires or when a higher-priority checkout flow starts.
  - Cap SMS frequency and respect quiet hours (local time 8am-9pm) to prevent unsubscribes.

### Step 5: Measure Incremental Recovery Lift
  - Run a 10% holdout group on Touch 3 discounts to verify incremental revenue rather than cannibalized full-price sales.
  - Track Recovered Revenue per Recipient (RPR) and unsubscribe rate per message.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Discount Holdout Rule: Never offer a discount on Touch 1 (< 4 hours); 40-60% of recoverable carts convert on a simple reminder.
- Anti-Gaming Rule: Limit abandonment discount eligibility to once every 90-180 days per email/phone.
- Target Checkout Recovery Rate: 10-18% of abandoned checkouts recovered via email + SMS combined.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Sending an immediate 15%-off coupon 30 minutes after abandonment, training repeat buyers to game the cart.
- [!] Linking back to the homepage instead of a pre-populated, persistent cart/checkout restore URL.
- [!] Firing both Browse, Cart, and Checkout flows simultaneously to the same user.

### Verification Checklist
- [ ] Segmented flow architecture diagram (Checkout vs. Cart vs. Browse + First-Time vs. Repeat).
- [ ] 3-touch email and SMS copy templates with dynamic cart-restore links.
- [ ] Suppression, quiet-hours, and discount anti-gaming ruleset.
- [ ] Incremental holdout test plan for Touch 3 incentives.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/gro-cart-checkout-abandonment-recovery.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\gro-cart-checkout-abandonment-recovery` (Windows) or `~/.gemini/config/plugins/gro-cart-checkout-abandonment-recovery` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/gro-cart-checkout-abandonment-recovery/` into `.agents/skills/gro-cart-checkout-abandonment-recovery` or `.claude/skills/gro-cart-checkout-abandonment-recovery`.

### Repository Layout / Cấu trúc tệp
```text
gro-cart-checkout-abandonment-recovery/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/gro-cart-checkout-abandonment-recovery/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
