---
name: site-guard-data
description: >-
  Defensive review of databases, backups, and personal data for a site
  or app the user owns.
---

# Data Guard

Protect stored data and the ability to restore it.

## Check

- Database is not open to the public internet without need
- App accounts have least privilege
- Queries use parameters
- Backups run on a schedule and restore has been tested
- Backups are encrypted and stored apart from the app server
- Personal data is collected only as needed
- Exports and admin downloads require authz
- Logs omit passwords, tokens, and full payment data
- Retention and delete paths exist if the product stores user accounts
- Production data is not copied into public demos

## Fix guidance

Say what data is at risk, who can reach it today, and the access or backup change.
