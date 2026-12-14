# Account and synchronization design

The SQL schema is a proposed Cloudflare D1-compatible foundation. No database has been provisioned.

Use a verified identity provider with a free tier, secure server-side sessions, and server-side authorization on every profile, watchlist and progress operation. Never accept an account identity from client input as proof of ownership. Derive ownership from the authenticated session. Use parameterized queries and enforce profile ownership in each query.

Local profiles remain available without signing in. Sync must be opt-in and must not overwrite remote records silently. Resolve conflicts using server timestamps and explicit deletion records.

Do not expose credentials in this public repository. Verify current free-tier limits and stop rather than enable paid billing. Authentication and synchronization are not yet implemented.
