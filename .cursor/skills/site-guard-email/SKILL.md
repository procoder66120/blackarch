---
name: site-guard-email
description: >-
  Defensive review of domain email authentication for a site the user
  owns: SPF, DKIM, and DMARC.
---

# Email Domain Guard

Reduce spoofing of the owned domain.

## Check

For each domain from intake:

- SPF record exists and lists only real senders
- DKIM is enabled for the mail provider
- DMARC record exists, with a mailbox for reports
- DMARC policy can move from monitor to quarantine or reject after reports look clean
- Unused mail services are removed from SPF
- Website contact forms do not send as arbitrary visitor addresses

## Live read-only checks

Public DNS lookups for the listed domains only.

## Fix guidance

Give the exact DNS record type, host, and a safe example value for the user's mail provider. Do not invent provider-specific keys.
