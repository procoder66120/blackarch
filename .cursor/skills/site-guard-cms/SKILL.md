---
name: site-guard-cms
description: >-
  Defensive review of WordPress or another CMS site the user owns.
  Use for plugin, theme, admin, and update hygiene.
---

# CMS Guard

Review the owned CMS as an operator, not an attacker.

## Check

- Core, themes, and plugins are updated
- Unused plugins and themes are removed
- Admin users are few, named, and use strong unique passwords plus MFA if available
- Default `admin` username is not left in place when it can be changed
- File editing in the dashboard is disabled in production
- `wp-config` or equivalent secrets are not web-readable
- Uploads cannot execute scripts
- XML-RPC or other unused remote APIs are off if the site does not need them
- Login rate limits or a WAF rule protect the admin login
- Backups exist and can restore files plus database
- Directory listing is off

## Do not

- Brute-force the CMS login
- Install unknown "security" plugins from untrusted sources

## Fix guidance

Name the plugin, setting, or file permission and the safe change.
