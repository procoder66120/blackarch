---
name: site-guard-intake
description: >-
  Collect a custom defensive security setup for one website or app.
  Use when the user names a new asset, says they will set up a site later,
  or asks to guard a specific URL, repo, or mobile app.
---

# Site Guard Intake

Create one record per asset. Do not start review work until ownership and scope are clear.

## Ask only for what is missing

Collect:

- Asset name
- Type: website, API, SPA, mobile app, CMS, shop, or other
- Live URLs and hostnames
- Source repo, if any
- Hosting: VPS, shared host, Vercel, Cloudflare, WordPress host, app store, other
- Login or admin surfaces
- Data handled: public content, accounts, payments, personal data
- What the user wants now: review, harden, monitor, incident help, or report only

If the user says they will set up later, save the request and wait. Do not guess URLs.

## Ownership gate

Proceed only when the user states they own the asset or have written permission.

If ownership is unclear, ask once. Do not probe the target.

## Record format

```md
# Asset: <name>
- Type:
- Owner confirmation:
- URLs:
- Repo:
- Hosting:
- Auth surfaces:
- Sensitive data:
- Requested work:
- Out of scope:
```

## After intake

Route with `.cursor/skills/site-guard/SKILL.md`. Use only the skills that match this asset type.
