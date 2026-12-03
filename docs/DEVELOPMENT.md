# Development setup

## Requirements

- Node.js 22.13 or newer
- npm 10 or newer
- A Supabase project for authenticated database workflows

## Install and run

```bash
npm install
cp .env.example .env.local
npm run dev
```

The landing page runs without Supabase credentials. Authentication and database features must fail closed until the public Supabase URL and anon key are configured.

## Quality checks

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

## Database

The initial tenant schema is in `supabase/migrations`. Apply it to a development Supabase project using the Supabase CLI. Never apply experimental migrations directly to production.

## Security notes

- Never commit `.env.local` or provider credentials.
- Never expose a Supabase service-role key to browser code.
- Tenant access is enforced by PostgreSQL RLS, not by UI filters.
- Organization creation uses an authenticated database function that creates the owner membership atomically.
- Membership invitations, deletion, role changes, and external agent actions remain disabled until their audited server-side flows are implemented.

## Supabase Auth configuration

Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in `.env.local`.
Use the project's publishable key; never expose a secret or service-role key through a
`NEXT_PUBLIC_` variable. Email/password sign-in and sign-up use cookie-based SSR sessions.
Email confirmation redirects through `/auth/callback`. Next.js 16's root `proxy.ts`
refreshes sessions with `auth.getClaims()`.

Supabase's Data API no longer automatically exposes new public-schema tables by default
for newer projects. The migration therefore grants only the required table privileges to
the authenticated role and relies on RLS for row-level access. Apply the migration to a
development project and verify grants, RLS, and database advisors before production use.
