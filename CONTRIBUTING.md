# Contributing

Thanks for helping improve AUTONOMOUS BUSINESS.

## Development workflow

1. Read the product requirements and technical architecture in `docs/`.
2. Create a focused branch from `main`.
3. Keep changes small and explain the user or operational problem they solve.
4. Add or update tests for behavior changes, including failure and authorization cases.
5. Run `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build`.
6. Open a pull request describing the change, test evidence, migration impact, and any security implications.

## Engineering rules

- Keep organization scoping and authorization on the server and in PostgreSQL RLS.
- Never commit secrets, tokens, private data, or production database exports.
- Validate all external input and model-generated output.
- Do not add paid services, paid model dependencies, or external side effects without product approval.
- External communications, purchases, payments, public publishing, legal commitments, and destructive actions require explicit user approval.
- Preserve provenance for market, research, and generated data.

## Pull request checklist

- [ ] Scope and acceptance criteria are clear.
- [ ] Tests cover success and failure paths.
- [ ] Authorization and tenant isolation are considered.
- [ ] Documentation and environment examples are updated.
- [ ] No secrets or private data are included.
