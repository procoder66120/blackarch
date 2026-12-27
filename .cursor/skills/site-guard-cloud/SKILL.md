---
name: site-guard-cloud
description: >-
  Defensive review of hosting, DNS, TLS, CDN, WAF, and cloud config for
  a site or app the user owns.
---

# Cloud and Hosting Guard

Review the owned edge and host, not other tenants.

## Check

- DNS records point only at services the user still uses
- Unused subdomains are removed so they cannot be taken over
- TLS certificates cover every live hostname and renew automatically
- CDN or WAF is on if the user wants edge protection
- Origin servers are not left open to the world when a CDN is supposed to be the only entry
- Storage buckets and static hosts are not publicly writable
- Cloud keys are scoped, rotated, and absent from the repo
- SSH and admin panels are not open to the whole internet without need
- Firewall rules match the real services
- Backups exist outside the same machine
- Staging is not a copy of production secrets

## Live read-only checks

For listed hostnames only: DNS, certificate names, and whether HTTP redirects to HTTPS.

Do not port-scan unrelated networks.

## Fix guidance

Name the provider screen or config file, the current risk, and the safe setting.
