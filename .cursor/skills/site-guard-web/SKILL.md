---
name: site-guard-web
description: >-
  Defensive review and hardening for a public website the user owns.
  Use for marketing sites, blogs, dashboards, and other browser sites.
---

# Website Guard

Review the owned website as a defender. Fix weaknesses. Do not attack it.

## Check

- HTTPS everywhere, HTTP redirects to HTTPS, no mixed content
- Valid TLS certificate for every listed hostname
- Security headers: HSTS, CSP, frame protection, content-type sniffing protection, referrer policy, permissions policy
- Cookies: Secure, HttpOnly, SameSite where sessions exist
- Directory listing, backup files, `.git`, `.env`, and debug pages are not public
- Admin paths are not advertised and require strong auth
- Forms have CSRF protection and server-side validation
- User content is escaped before render
- File uploads check type, size, and storage location
- Error pages do not leak stack traces or secrets
- Third-party scripts are known and limited
- `security.txt` exists if the user wants a disclosure contact

## Live read-only checks

Only for hostnames from intake:

- Fetch response headers
- Confirm redirects and certificate names
- Look for public sensitive files by requesting well-known paths the owner expects to be private

Do not fuzz, inject, or brute-force.

## Fix guidance

Give the exact header, server, or code change. Prefer config the user's host actually supports.
