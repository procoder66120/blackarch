---
name: site-guard-incident
description: >-
  Defensive incident response when someone may be attacking or may have
  compromised a site or app the user owns.
---

# Incident Guard

Respond on the owner's systems. Contain, preserve, recover, and harden.

## First actions

1. Confirm the affected asset from intake.
2. Ask what the user saw: defacement, strange admin user, data leak, downtime, malware warning, or unknown.
3. Preserve logs, copies of changed files, and timestamps before cleanup.
4. Contain: disable the abused account, rotate exposed secrets, take a snapshot, and block the abusive path if the host allows it.
5. Find the entry point from logs, code, and config.
6. Remove attacker access: unknown users, web shells, cron jobs, and stolen keys.
7. Restore from a known-good backup if integrity is lost.
8. Patch the hole that allowed the incident.
9. Watch the monitor plan for return activity.
10. Write the incident report.

## Rules

- Work only on the user's systems
- Do not hack back
- Do not destroy evidence before a copy exists, unless the user needs immediate containment
- Rotate secrets that may have been exposed
- Tell the user if customer data may have been accessed

## Report

Timeline, impact, entry point, containment, recovery, and remaining risk.
