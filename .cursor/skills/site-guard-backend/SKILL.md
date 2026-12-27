---
name: site-guard-backend
description: >-
  Defensive review of servers, frameworks, admin panels, and runtime
  config for a site or app the user owns.
---

# Backend Guard

Review the owned server and application runtime.

## Check

- Production debug mode is off
- Default admin accounts and sample apps are removed
- Secrets come from the environment or a secret manager, not the repo
- The process runs as a non-root user where the host allows it
- File reads and writes cannot follow visitor-controlled paths
- Shell or process calls do not include visitor input
- Deserialization of visitor data is avoided or tightly constrained
- Admin panels require strong auth and, if possible, network restriction
- Upload folders cannot execute code
- Dependency and OS updates are current enough for known critical issues
- Backups and logs are not web-accessible
- Health and metrics endpoints do not expose secrets

## Fix guidance

Give the config file, setting name, and safe value. If a code change is required, name the function and the missing check.
