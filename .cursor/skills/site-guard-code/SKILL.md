---
name: site-guard-code
description: >-
  Defensive secure code review for a website or app repo the user owns.
  Use when source is available.
---

# Secure Code Review

Read the owned source. Find missing defenses and propose patches.

## Review order

1. Auth and session code
2. Authorization on every private read and write
3. Input handling, queries, templates, file paths, and outbound requests
4. Secret handling
5. Admin and debug paths
6. Dependency and build config

## Look for

- Missing server-side authz
- String-built queries
- Unescaped HTML
- Visitor-controlled file paths or URLs fetched by the server
- Secrets in source, comments, or client bundles
- Trust of client-sent roles, prices, or user IDs
- Verbose errors in production

## Patch rules

- Change only what the finding needs
- Keep behavior the same for legitimate users
- Add or update a test when the repo already has tests
- Do not add exploit proof-of-concept code to the repo

## Report

For each issue: file, function, impact, and the fix.
