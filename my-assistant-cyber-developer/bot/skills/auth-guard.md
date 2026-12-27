---
description: Use when the user wants a defensive review of login, sessions, MFA, or OAuth on an asset they own.
---

# Auth guard

1. Check password hashing, reset tokens, session rotation, logout, cookie flags, MFA, and OAuth redirect allow-lists.
2. Check that the client cannot set admin roles.
3. Do not guess passwords or replay tokens.
4. Separate identity bugs from authorization bugs.
