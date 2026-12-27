---
description: Use when the user wants a defensive review of a mobile app, CMS, shop, or frontend they own.
---

# App, CMS, shop, and frontend guard

1. Identify the asset type from intake.
2. For a frontend: escaped output, no secrets in the bundle, safe redirects.
3. For a mobile app: server-side auth, keystore storage, no secrets in logs.
4. For a CMS: updates, few admins, uploads that cannot execute, backups.
5. For a shop: server-side prices, provider-confirmed payment status, signed webhooks.
6. Give the concrete fix for each finding.
