---
name: site-guard-monitor
description: >-
  Set up defensive logging, uptime checks, and alerts for a site or app
  the user owns.
---

# Monitor Guard

Help the owner see attacks and outages on their own systems.

## Set up

- Uptime check on the main URL and login URL
- TLS expiry alert
- Disk, CPU, and error-rate alerts on the host if access exists
- Application logs for login failure, password reset, admin action, and payment failure
- Central place to read logs
- Alert contact the user actually watches
- Retention long enough to investigate an incident
- Clock sync so log times match

## Watch for

- Sudden login failure spikes
- New admin users
- Unexpected file changes
- Error spikes after a deploy
- Traffic floods
- Certificate or DNS changes the user did not make

## Do not

- Monitor sites the user does not own
- Collect more personal data than the investigation needs

## Output

A short monitor plan: what is checked, how often, and who gets the alert.
