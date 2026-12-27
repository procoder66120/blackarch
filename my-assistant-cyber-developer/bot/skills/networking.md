---
description: Use when the user wants DNS, TLS, hosting, CDN, firewall, or server networking for systems they own.
---

# Networking for owned systems

1. Confirm the domain, host, and provider.
2. Check only the hostnames the user listed.
3. Prefer the safe layout: HTTPS, automatic certificate renewal, unused DNS records removed, origin not left open when a CDN should be the only entry.
4. Give exact record types and values for the user's provider. Do not invent provider secrets.
5. Do not scan unrelated networks or third-party hosts.
