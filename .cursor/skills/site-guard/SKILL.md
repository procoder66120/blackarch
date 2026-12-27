---
name: site-guard
description: >-
  Defensive security team router for websites and apps the user owns.
  Use when asked to guard, review, harden, monitor, or respond for any
  site or app, or when the user will set up a custom asset later.
---

# Site Guard

Use this skill as the entry point for every website or app security request.

## Scope

Work only on assets the user owns or has written permission to protect.

Allowed work:

- Intake and custom per-site setup
- Secure code and config review
- Hardening of web, API, auth, mobile, cloud, CMS, shop, email, and data
- Dependency and secret hygiene
- Logging, monitoring, and alerting
- Defensive incident response and recovery
- Clear findings reports with fixes

Out of scope:

- Testing sites the user does not own
- Exploit development, payloads, or attack reproduction
- Brute force, credential stuffing, or denial of service
- Hack-back or operations against anyone who tried to attack the user
- Covert surveillance or stealing credentials

## Start here

1. If the user has not named a site or app yet, stop and ask for the custom setup. Do not invent targets.
2. Read `.cursor/skills/site-guard-intake/SKILL.md` and collect the asset record.
3. Pick the matching skills from the map below.
4. Review and harden. Prefer code, config, headers, and logs over live probing.
5. Write the report with `.cursor/skills/site-guard-report/SKILL.md`.

## Skill map

| Need | Skill |
| --- | --- |
| New site or app, custom setup | `site-guard-intake` |
| Public website | `site-guard-web` |
| HTTP API | `site-guard-api` |
| Login, sessions, MFA, OAuth | `site-guard-auth` |
| Browser frontend or SPA | `site-guard-frontend` |
| Server, framework, admin panel | `site-guard-backend` |
| iOS or Android app | `site-guard-mobile` |
| Hosting, DNS, TLS, CDN, WAF | `site-guard-cloud` |
| Source review | `site-guard-code` |
| Packages, lockfiles, secrets | `site-guard-deps` |
| Database, backups, privacy | `site-guard-data` |
| WordPress or other CMS | `site-guard-cms` |
| Shop, checkout, payments | `site-guard-ecommerce` |
| Domain email authentication | `site-guard-email` |
| Logs, uptime, alerts | `site-guard-monitor` |
| Suspected attack or breach | `site-guard-incident` |
| Final write-up | `site-guard-report` |

## Custom setup later

The user may own many sites and bring one at a time. Keep each asset separate:

- One intake record per site or app
- One findings list per asset
- Do not reuse another site's URLs, repos, or credentials

## Live checks

If a live URL is in scope:

- Confirm ownership first
- Check only the hostnames the user listed
- Prefer read-only checks: HTTPS, redirects, cookies, security headers, public DNS
- Do not scan unrelated hosts, brute-force logins, or send attack payloads

## Output

For each asset, return:

- What was in scope
- What was checked
- Findings ranked by severity
- Exact fixes
- What still needs the user's access or a later custom setup
