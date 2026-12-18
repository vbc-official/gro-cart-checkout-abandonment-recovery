---
name: gro-cart-checkout-abandonment-recovery
description: >-
  Use when: Checkout abandonment exceeds 65-70% and recovery flows rely on a single generic 10%-off email. Builds segmented multi-channel cart and checkout abandonment recovery flows across email, SMS, and retargeting without training customers to wait for discounts. Produces: Segmented flow architecture diagram (Checkout vs. Cart vs. Browse + First-Time vs. Repeat). | Kích hoạt khi cần: Luồng khôi phục giỏ hàng và thanh toán bị bỏ dở đa kênh - Xây dựng chuỗi nhắc nhở giỏ hàng bị bỏ quên phân khúc theo hành vi qua email, SMS và retargeting mà không tạo thói quen chờ mã giảm giá cho khách hàng..
---

# Multi-Channel Cart and Checkout Abandonment Recovery Flows (Luồng khôi phục giỏ hàng và thanh toán bị bỏ dở đa kênh)

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.
> **Category / Danh mục:** Growth, Paid Ads & CRO | **Repository:** `vbc-official/gro-cart-checkout-abandonment-recovery`
> **VI Summary:** Xây dựng chuỗi nhắc nhở giỏ hàng bị bỏ quên phân khúc theo hành vi qua email, SMS và retargeting mà không tạo thói quen chờ mã giảm giá cho khách hàng.

## 1. When to Use / Khi nào kích hoạt
- Checkout abandonment exceeds 65-70% and recovery flows rely on a single generic 10%-off email.
- Customers abandon carts repeatedly just to trigger automated discount codes.
- Adding SMS or push notifications alongside email requires strict suppression and timing rules.

## 2. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn
- Separate Browse Abandonment, Add-to-Cart Abandonment, and Checkout-Started Abandonment.
- Lead with service, urgency, and trust proof before offering margin-eroding discounts.
- Suppress customers immediately upon purchase across all channels to prevent awkward post-buy promos.

## 3. Required Inputs / Dữ liệu đầu vào
| Input Field | Requirement & Format |
| :--- | :--- |
| **Funnel Abandonment Rates** | View-to-Cart, Cart-to-Checkout, and Checkout-to-Purchase rates by device (mobile vs. desktop). |
| **ESP & SMS Stack** | Email/SMS platform (e.g., Klaviyo, Braze, Customer.io) and consent/opt-in rules. |
| **Margin & Discount Policy** | Gross margin floor, free-shipping threshold, and whether first-time vs. repeat buyers qualify for incentives. |
| **Checkout Technical Telemetry** | Page load speed, payment gateway error logs, and express-wallet adoption rate. |

## 4. Step-by-Step Workflow / Quy trình thực hiện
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

## 5. Rules, Formulas & Guardrails / Quy tắc kiểm soát
- Discount Holdout Rule: Never offer a discount on Touch 1 (< 4 hours); 40-60% of recoverable carts convert on a simple reminder.
- Anti-Gaming Rule: Limit abandonment discount eligibility to once every 90-180 days per email/phone.
- Target Checkout Recovery Rate: 10-18% of abandoned checkouts recovered via email + SMS combined.

## 6. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu
### Common Pitfalls to Avoid
- [!] Sending an immediate 15%-off coupon 30 minutes after abandonment, training repeat buyers to game the cart.
- [!] Linking back to the homepage instead of a pre-populated, persistent cart/checkout restore URL.
- [!] Firing both Browse, Cart, and Checkout flows simultaneously to the same user.

### Verification Checklist
- [ ] Segmented flow architecture diagram (Checkout vs. Cart vs. Browse + First-Time vs. Repeat).
- [ ] 3-touch email and SMS copy templates with dynamic cart-restore links.
- [ ] Suppression, quiet-hours, and discount anti-gaming ruleset.
- [ ] Incremental holdout test plan for Touch 3 incentives.
