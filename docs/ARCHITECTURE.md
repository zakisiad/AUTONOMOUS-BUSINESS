# Technical Architecture — AUTONOMOUS BUSINESS

- Status: Proposed architecture
- Scope: MVP foundation
- Principle: modular monolith first; asynchronous agent execution behind explicit interfaces.

## 1. System context

```text
Browser
  |
  v
Next.js Web App
  |-- Authentication / Organization context
  |-- Dashboard / Goals / Tasks / Approvals / Artifacts
  |
  v
Application API and domain services
  |-- Organization and membership service
  |-- Goal and task planner
  |-- Approval policy service
  |-- Agent orchestration interface
  |-- Usage and audit services
  |
  +------> Supabase PostgreSQL (RLS)
  +------> Supabase Storage
  +------> AI Gateway / model providers
  +------> Agent runtime / durable worker
  +------> Allowlisted external tools
```

## 2. Proposed stack

| Concern | Initial choice | Notes |
|---|---|---|
| Web | Next.js + TypeScript | App Router; server-side authorization |
| UI | Tailwind CSS + accessible component primitives | Responsive SaaS interface |
| Auth | Supabase Auth | Organization membership is application-managed |
| Database | Supabase PostgreSQL | Migrations are version-controlled |
| Tenant security | PostgreSQL RLS | Policies tested as non-owner roles |
| Files | Supabase Storage | Private buckets and organization-scoped paths |
| Model access | Vercel AI Gateway | Provider-neutral model adapter |
| Agent execution | Runtime adapter; evaluate Vercel agent runtime | Do not couple domain logic to one runtime |
| Validation | Zod | Validate all model and tool outputs |
| Tests | Vitest + Playwright | Unit, integration, and browser tests |
| CI | GitHub Actions | Lint, typecheck, tests, build |

Validate current SDK APIs and deployment compatibility before implementation. Keep a provider-neutral interface around model and runtime calls.

## 3. Application modules

- `auth`: sessions, profiles, membership checks
- `organizations`: organization lifecycle and settings
- `business`: business profile, goals, metrics
- `agents`: agent definitions, prompts, tool grants
- `orchestration`: planning, scheduling, run lifecycle
- `tasks`: task graph, dependencies, state transitions
- `approvals`: action classification and approval workflow
- `artifacts`: generated files and provenance
- `usage`: token/tool usage and cost ledger
- `audit`: append-only security and action events
- `integrations`: credential references and allowlisted connectors

## 4. Agent execution contract

Every agent run receives:
- `run_id`, `organization_id`, `task_id`, `agent_id`
- A minimal, authorized context snapshot
- A typed task input schema
- An explicit list of permitted tools
- Deadline, retry budget, and usage budget

Every run returns:
- Structured result matching a Zod schema
- Artifact references
- Evidence/source references where relevant
- Tool-call summary
- Usage metadata
- Status: succeeded, failed, blocked, or awaiting_approval

Never trust model-generated organization IDs, user IDs, permissions, or approval states. These are injected and enforced by trusted server-side code.

## 5. Task lifecycle

```text
draft -> planned -> ready -> running -> succeeded
                                  |-> failed
                                  |-> blocked
                                  |-> awaiting_approval
awaiting_approval -> ready (approved) | blocked (rejected/expired)
```

State transitions must be validated server-side. Use idempotency keys for task dispatch and external tool calls. Retries must not duplicate side effects.

## 6. Multi-tenancy and data model

Core tables:
- `profiles`
- `organizations`
- `memberships`
- `business_profiles`
- `goals`
- `agents`
- `agent_runs`
- `tasks`
- `task_dependencies`
- `approvals`
- `artifacts`
- `integrations`
- `usage_ledger`
- `audit_logs`

All tenant-owned tables include `organization_id`. Membership is checked in RLS policies. Do not rely only on client-side filters. Service-role credentials must never be exposed to the browser. Audit and usage records should be append-only to normal application roles.

## 7. Approval boundary

External tools are classified:
- Read-only: allowed within organization policy.
- Internal write: allowed only within the tenant and tool scope.
- External side effect: approval required.
- Financial, legal, destructive, or security-sensitive: approval required and may remain disabled in MVP.

Approval records bind to a specific action type, normalized payload hash, requester, expiry, and decision. Any payload change invalidates the prior approval.

## 8. Secrets and integrations

- Store provider credentials only in server-side secret storage.
- Persist secret references and metadata, not plaintext credentials, in ordinary tables.
- Never include secrets in prompts, logs, artifacts, or model context.
- Apply per-organization tool allowlists and rate limits.
- Start with internal tools; add external connectors one at a time.

## 9. Cost and reliability controls

- Record provider, model, input/output units when available, and estimated cost.
- Enforce run-level and organization-level budgets before and during execution.
- Bound tool calls, recursion, parallelism, wall-clock time, and retries.
- Use durable queue/runtime semantics for long-running work.
- Use outbox or equivalent reliable dispatch to avoid database/queue dual-write gaps.
- Provide pause/cancel controls and reconcile interrupted runs.

## 10. Observability

Every request and run should be traceable by correlation ID. Capture structured events for:
- Run started/completed/failed
- Task state transitions
- Tool invocation and result metadata
- Approval requested/decided
- Budget warning/limit reached
- Authentication and authorization failures

Do not log sensitive prompt content or secrets by default.

## 11. Deployment environments

- Local: Supabase local stack or isolated development project
- Preview: isolated test data and non-production credentials
- Production: separate Supabase project, restricted secrets, backups, monitoring

Use database migrations for every schema change. Production data must never be used in tests.

## 12. Architecture decision records to create

- ADR-001: agent runtime and durable execution
- ADR-002: tenant isolation and authorization model
- ADR-003: model gateway and provider fallback
- ADR-004: approval and tool permission model
- ADR-005: usage metering and budget enforcement
