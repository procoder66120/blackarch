---
name: site-guard-api
description: >-
  Defensive review of an HTTP API the user owns. Use for REST, GraphQL,
  webhooks, and backend JSON services.
---

# API Guard

Protect the owned API. Review auth, authorization, input handling, and abuse limits.

## Check

- Every private route authenticates the caller
- Authorization is checked on the server for the specific object, not only "logged in"
- IDs from the client cannot read or change another user's data
- Input is validated by type, length, and allow-list
- Database access uses parameters, never string-built queries
- File and URL fetch features cannot be pointed at internal addresses by a visitor
- Rate limits exist on login, password reset, search, and expensive routes
- CORS allows only the user's real frontends
- Webhooks verify signatures and reject replay where the provider supports it
- Errors return generic messages; logs keep detail without secrets
- Admin or internal APIs are not on the public internet without extra controls
- GraphQL, if used, limits depth, cost, and introspection in production

## Do not

- Send injection payloads
- Enumerate other users' IDs against a live system unless the user asked for a bounded check on their own staging data
- Dump tokens or secrets into the report

## Fix guidance

Name the route, the missing check, and the server-side change.
