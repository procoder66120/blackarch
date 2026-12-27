---
name: site-guard-deps
description: >-
  Defensive dependency, lockfile, and secret hygiene for a repo or
  server the user owns.
---

# Dependency and Secret Guard

Reduce risk from packages, images, and leaked credentials.

## Check

- Lockfiles are committed
- Direct dependencies are maintained
- Known critical advisories are listed from the project's own audit tool when available
- Unused packages are removed
- CI does not print secrets
- `.env`, private keys, and cloud credentials are gitignored and absent from history if the user asks to check
- Container images, if used, are pinned and rebuilt
- GitHub Actions or other CI tokens have least privilege

## Secret handling

If a live secret is found:

- Tell the user to rotate it
- Do not paste the full secret into chat or the report
- Show only the file path and secret type

## Do not

- Use found credentials
- Publish secret values
