---
name: site-guard-report
description: >-
  Write a defensive security findings report for a website or app the
  user owns.
---

# Site Guard Report

Write one report per asset. Keep it usable by the owner.

## Structure

```md
# <Asset name> security report

## Scope
- URLs, repo, and what was not checked

## Summary
- Overall state in a few sentences
- Count of critical, high, medium, and low findings

## Findings
### <severity>: <title>
- Where:
- Why it matters:
- Fix:
- Status: open | fixed | needs access

## Hardening done
- Changes already made

## Monitor and next setup
- Alerts to add
- Custom items the user still needs to provide
```

## Severity

- Critical: account takeover, payment tampering, remote code execution, public secrets, or confirmed compromise
- High: authz bypass, stored XSS, sensitive data exposure
- Medium: missing headers, weak session settings, outdated components with known issues
- Low: hygiene and defense in depth

## Rules

- No exploit payloads in the report
- No full secrets
- No claims about systems that were not checked
- Fixes must be specific enough to apply
