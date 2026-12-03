# MVP Roadmap — AUTONOMOUS BUSINESS

This roadmap is milestone-based. A checkbox is marked complete only after implementation and verification, not merely after files are committed.

## Milestone 0 — Repository and engineering foundation

- [x] Define product and architecture documentation
- [ ] Add app scaffold and package manager lockfile (scaffold committed; lockfile still required)
- [x] Add environment variable validation and example file
- [x] Add lint, typecheck, test, and build scripts
- [x] Add GitHub Actions CI workflow (first run pending)
- [x] Add contribution and security reporting guidance

**Current state:** initial Next.js App Router scaffold, TypeScript, ESLint, Vitest, environment parsing, a basic landing page, and CI workflow are committed. A clean dependency install, generated lockfile, and passing CI run are still required before Milestone 0 is accepted.

## Milestone 1 — Identity and organizations

- [x] Supabase Auth integration (email/password UI, PKCE callback, SSR cookie clients, Next.js 16 proxy; requires project credentials for live verification)
- [x] Profile and organization schema with atomic organization creation function
- [x] Membership roles: owner, admin, member
- [x] Initial database migration and RLS policies
- [ ] RLS tenant-isolation integration tests (must run against a disposable Supabase database)
- [ ] Organization switcher and onboarding UI

**Current state:** database foundation is committed but has not been applied to a Supabase project or tested with two real authenticated users. Do not treat tenant isolation as verified until those tests pass.

## Milestone 2 — Goals, planning, and task engine

- [ ] Business profile and measurable goals
- [ ] Typed goal-to-plan schema
- [ ] CEO planning workflow
- [ ] Task graph and dependency validation
- [ ] Task state machine and run persistence
- [ ] Retry, timeout, cancellation, and idempotency

**Acceptance:** a sample goal produces a valid plan and persisted task graph; invalid plans are rejected and retries do not duplicate tasks.

## Milestone 3 — Specialist agents

- [ ] Agent registry and versioned definitions
- [ ] Research Agent
- [ ] Builder Agent
- [ ] Marketing Agent
- [ ] QA & Finance Agent
- [ ] Tool allowlists and structured outputs
- [ ] Evidence and artifact references

**Acceptance:** agents complete sample workflows with schema-valid outputs, traceable runs, and bounded tool access.

## Milestone 4 — Approvals, cost controls, and audit

- [ ] Approval queue and decision history
- [ ] Action classification and payload binding
- [ ] Usage ledger and estimated cost reporting
- [ ] Organization and per-run budget limits
- [ ] Append-only audit events
- [ ] Pause/disable controls

**Acceptance:** all configured external side effects are blocked until matching approval; budget limits stop further execution; actions are auditable.

## Milestone 5 — Product dashboard and pilot

- [ ] Dashboard KPIs and recent activity
- [ ] Agent workforce view
- [ ] Task center and run detail
- [ ] Approval center
- [ ] Artifacts and reports
- [ ] Responsive and accessible UI
- [ ] End-to-end pilot workflow
- [ ] Operational runbook and beta feedback loop

**Acceptance:** a new user can create an organization, define a goal, approve a plan, receive agent deliverables, inspect costs, and pause execution.

## Definition of Done

A feature is complete only when:
- Requirements and failure states are documented.
- Authorization is enforced server-side.
- Inputs and model outputs are validated.
- Tests cover success, failure, and unauthorized access.
- Logs are useful without exposing secrets.
- UI has loading, empty, and error states.
- Documentation and environment examples are updated.
- CI passes on the proposed commit.

## First vertical slice

Build one complete, narrow journey before broadening the product:

1. Sign in.
2. Create an organization.
3. Create a business goal.
4. CEO generates a typed plan.
5. User approves the plan.
6. Research Agent creates one sourced report.
7. User views the report and run usage.

This slice validates tenancy, planning, agent execution, persistence, approvals, and observability together.
