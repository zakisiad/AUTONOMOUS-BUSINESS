# AUTONOMOUS BUSINESS

**An AI-powered global SaaS platform for creating and operating virtual businesses with supervised AI workforces.**

AUTONOMOUS BUSINESS lets a user define a business, set measurable goals, and coordinate specialized AI agents that research, plan, create deliverables, and report outcomes.

> **Product principle:** Evidence before action. Human approval before consequential external actions.

## Product direction

- **Product:** Multi-tenant global SaaS platform
- **Initial experience:** English-first, designed for future Arabic and French localization
- **MVP workforce:** CEO, Research, Builder, Marketing, and QA & Finance agents
- **Operating model:** Agent orchestration with explicit task state, budgets, audit trails, and approval gates
- **Launch strategy:** Free-first pilot; billing and payment-provider selection after validation

## MVP capabilities

1. Account registration and isolated organizations
2. Business profile and goal creation
3. CEO-led task planning and agent assignment
4. Research reports and generated business deliverables
5. Task status, dependencies, and run history
6. Human approval queue for external actions
7. Per-organization usage and cost ledger
8. Audit log and basic business analytics

## Documentation

- [Product Requirements (PRD)](docs/PRD.md)
- [Technical Architecture](docs/ARCHITECTURE.md)
- [MVP Roadmap and Acceptance Criteria](docs/ROADMAP.md)

## Proposed technology direction

- Next.js + TypeScript for the web application
- Supabase Auth, PostgreSQL, Row Level Security, and Storage
- Vercel AI Gateway for model access and provider flexibility
- Agent orchestration behind a provider-neutral application interface; evaluate Vercel's agent runtime during implementation
- GitHub Actions for automated checks

Technology choices are proposals until validated against current SDK support, deployment constraints, security, and cost.

## Development status

**Stage:** Initial application, authentication, and organization onboarding implemented; CI verification is in progress.

The repository contains a Next.js App Router application, email/password sign-in and sign-up, cookie-based Supabase SSR sessions, a protected dashboard, organization creation and listing, a database-backed tenant membership model, RLS policies, role checks, and automated quality checks. Agent execution, tenant-isolation integration tests against a live Supabase project, billing, and external business actions are not implemented yet. A live Supabase project is required to verify the database migration end to end.

## Safety and trust

Agents must not independently spend money, sign agreements, send outbound communications, publish publicly, or irreversibly delete data. Such actions require explicit, logged user approval. Each organization must be isolated at the database and application layers.

## License

MIT. See [LICENSE](LICENSE).
