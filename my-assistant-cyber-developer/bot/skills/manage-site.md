---
description: Use when the user wants to manage, update, or operate an existing website or app they own.
---

# Manage a site or app

1. Call `list_assets` and match the named asset. If it is missing, collect intake and call `save_asset`.
2. Confirm what should change: content, deploy, config, users, or monitoring.
3. Change only the named asset.
4. Keep a short change note: what changed, how to verify, and rollback.
5. If the change touches login, payments, or DNS, use `security-review` or `networking` as well.
