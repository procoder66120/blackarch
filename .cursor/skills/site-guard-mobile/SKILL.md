---
name: site-guard-mobile
description: >-
  Defensive review of an iOS or Android app the user owns, including
  local storage, API use, and release config.
---

# Mobile App Guard

Review the owned app and the APIs it calls.

## Check

- API auth is enforced on the server; the app is not the security boundary
- Tokens are stored in the platform keystore or keychain, not plain files
- Certificate pinning, if used, has a rotation plan
- Deep links and exported activities do not expose private actions
- WebViews restrict navigation and JavaScript bridges
- Logs and crash reports omit tokens and personal data
- Backup flags do not copy secrets off device
- Release builds disable debug menus and verbose logging
- Third-party SDKs are known and necessary
- The same API checks in `site-guard-api` and `site-guard-auth` apply

## Do not

- Redistribute cracked builds
- Attack other apps or devices

## Fix guidance

Separate app-client issues from server issues. Server fixes come first when the API is weak.
