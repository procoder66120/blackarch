---
name: site-guard-ecommerce
description: >-
  Defensive review of a shop, checkout, or payment flow the user owns.
---

# Shop and Payment Guard

Protect checkout, prices, and payment data on the owned store.

## Check

- Prices, discounts, and quantities are recalculated on the server
- Payment status is confirmed from the payment provider, not from the browser
- Webhooks verify the provider signature
- Card data is handled by the payment provider; the site does not store raw card numbers
- Order pages require the buyer or staff authz
- Admin order tools are staff-only
- Refund and coupon tools are audited
- Checkout and login are rate limited
- Receipts and emails omit full payment secrets
- Test keys are not used in production, and live keys are not in the repo

## Fix guidance

Treat price and payment-status bugs as high severity. Give the server-side check that must be added.
