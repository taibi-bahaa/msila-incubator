# Contributing to BISpace (M'sila Incubator)

Contributions and improvements are welcome!

## Local Verification

```bash
npm ci
npm run lint
npm run typecheck
npm run build
```

## Guidelines

- Never commit `.env*` secrets, real Supabase project keys, or personal student/staff data.
- Keep all server-privileged Supabase operations restricted to server routes (`app/api/*`) with explicit session and role verification.
- Keep EN / FR / AR localization and Light / Dark themes working consistently across new views.
