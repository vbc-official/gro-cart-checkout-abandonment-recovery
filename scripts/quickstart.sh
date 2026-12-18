#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="338"
SKILL_SLUG="gro-cart-checkout-abandonment-recovery"
REPO_URL="https://github.com/vbc-official/gro-cart-checkout-abandonment-recovery.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Funnel Abandonment Rates" "View-to-Cart, Cart-to-Checkout, and Checkout-to-Purchase rates by device (mobile vs. desktop)."
  printf '  - %s: %s\n' "ESP & SMS Stack" "Email/SMS platform (e.g., Klaviyo, Braze, Customer.io) and consent/opt-in rules."
  printf '  - %s: %s\n' "Margin & Discount Policy" "Gross margin floor, free-shipping threshold, and whether first-time vs. repeat buyers qualify for incentives."
  printf '  - %s: %s\n' "Checkout Technical Telemetry" "Page load speed, payment gateway error logs, and express-wallet adoption rate."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Segmented flow architecture diagram (Checkout vs. Cart vs. Browse + First-Time vs. Repeat)."
  printf '%s\n' "2. [ ] 3-touch email and SMS copy templates with dynamic cart-restore links."
  printf '%s\n' "3. [ ] Suppression, quiet-hours, and discount anti-gaming ruleset."
  printf '%s\n' "4. [ ] Incremental holdout test plan for Touch 3 incentives."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
