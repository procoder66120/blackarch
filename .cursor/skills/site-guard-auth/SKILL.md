---
name: site-guard-auth
description: >-
  Defensive review of login, sessions, passwords, MFA, OAuth, and account
  recovery for a site or app the user owns.
---

# Auth Guard

Review how the owned product proves identity and keeps sessions safe.

## Check

- Passwords are hashed with a modern password hash, never stored or logged in plain text
- Login, signup, and reset do not reveal whether an email exists, unless the product must
- Password reset tokens are single-use, short-lived, and sent only to the account email
- Sessions rotate after login and privilege change
- Logout invalidates the server session
- Cookies or tokens are not readable by page scripts when a cookie session is used
- MFA is available for admin and high-risk accounts
- OAuth redirect URIs are exact allow-lists
- OAuth `state` or equivalent CSRF protection is present
- JWT use, if any, verifies signature, issuer, audience, and expiry
- Admin roles cannot be set by the client
- Account lockout or rate limits slow password guessing without locking everyone out forever
- Support and impersonation flows are audited

## Do not

- Guess passwords
- Steal or replay session tokens
- Bypass MFA

## Fix guidance

Separate identity bugs from authorization bugs. Say which account type is affected: user, staff, or admin.
