# Zoe Design

Hand-painted custom sneakers, boots and apparel. Made to order.
Built by Finesse Media LLC.

## Stack
React 18 + Vite + TypeScript · Supabase (Postgres, Auth, Storage, Edge Functions)
· Netlify · Stripe embedded Checkout

## Language
English + Haitian Creole (`en` / `ht`). All content tables carry paired
`_en` / `_ht` columns. `t()` falls back to English when a Kreyòl string is
missing — it never renders a raw key.

> The Kreyòl in `src/i18n/strings.ts` is a first pass and needs native-speaker
> review before launch.

## Setup
```bash
npm install
cp .env.example .env      # fill in Supabase URL + anon key
npm run dev
```

## Deploy (Netlify)
1. Connect the GitHub repo.
2. Build `npm run build`, publish `dist` (already in netlify.toml).
3. **Set env vars BEFORE the first build.** Vite inlines them at build time —
   adding a variable after a build has no effect until you redeploy.
4. Point the GoDaddy domain at Netlify. Keep the registrar at GoDaddy.

## Database
Run `migrations/001_foundation.sql` then `002_commerce.sql` in the Supabase
SQL Editor, in order. Then insert yourself into `admin_users` and verify with
a SELECT — an insert matching no `auth.users` row reports success and inserts
nothing.

## Security notes
- `AdminGate` is convenience, not security. RLS + `is_admin()` is the real gate.
- Never expose the service role key to the client. No `VITE_` prefix on secrets.
- The Stripe webhook is the only writer of `orders.payment_status`.

## Structure
```
public/images/     logo kit — referenced by relative path, never base64
src/styles/        tokens.css (the contract) + app.css (components)
src/i18n/          EN/HT strings + LocaleProvider
src/lib/           supabase client, formatters, data hooks
src/components/    Nav, Footer, ProductCard, LocaleToggle, States
src/routes/        public pages + admin/
```
