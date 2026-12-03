# Security Policy

## Reporting a vulnerability

Please do not publish exploit details, credentials, personal data, or unpatched vulnerability information in a public issue.

Use GitHub's **Report a vulnerability** action in the repository Security tab when private vulnerability reporting is available. If it is not enabled, contact the repository owner through a private GitHub communication channel and request a secure disclosure route.

## Scope

Security-sensitive areas include:
- Authentication and session handling
- Organization membership and PostgreSQL Row Level Security
- Server-side secrets and provider credentials
- Agent tool permissions and approval enforcement
- Generated artifacts and file access
- Usage limits, billing-related data, and audit events

## Safe testing

Only test systems and data you own or have explicit permission to assess. Do not access another tenant's data, disrupt availability, or perform destructive tests against production.

## Secret handling

Never include API keys, service-role credentials, access tokens, database passwords, or personal data in issues, logs, screenshots, or pull requests. Revoke and rotate any credential that may have been exposed.
