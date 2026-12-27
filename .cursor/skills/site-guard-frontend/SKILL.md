---
name: site-guard-frontend
description: >-
  Defensive review of a browser frontend or SPA the user owns. Use for
  XSS, CSRF, client secrets, and unsafe rendering.
---

# Frontend Guard

Review what the browser app exposes and how it handles untrusted content.

## Check

- User or CMS HTML is sanitized or rendered as text
- No secrets, private API keys, or admin tokens ship in the JavaScript bundle
- Public keys that must be public are limited by server rules
- Auth tokens are not stored in `localStorage` when a safer cookie session is available
- State-changing requests are not possible as simple cross-site GETs
- Redirects and links reject `javascript:` and unexpected external targets
- `postMessage` handlers check origin
- Source maps are not public in production unless the user wants that
- Dependency scripts from CDNs use integrity checks when practical
- Content Security Policy matches the real script and connect sources

## Fix guidance

Point to the component or template, the untrusted value, and the safe render or storage change.
