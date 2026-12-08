# Summerlie repository guide

## Product and deployment

Summerlie is a SaaS platform for small brands, salons, and independent professionals. Business owners manage their catalog and storefront design in a dashboard and pay a monthly subscription through lava.top.

The MVP uses one Next.js App Router application and one deployment.

| Public URL | Purpose | Next.js page file |
| --- | --- | --- |
| `https://summerlie.space/` | Summerlie marketing site | `app/page.tsx` |
| `https://app.summerlie.space/` | Business owner dashboard | `app/dashboard/page.tsx` |
| `https://clothbrand.summerlie.space/` | Business storefront on `*.summerlie.space` | `app/shops/[hostname]/page.tsx` |
| `https://clothbrand.ru/` | Same storefront on a verified custom domain | `app/shops/[hostname]/page.tsx` |

The browser and Telegram Mini App open the same HTTPS URL, such as `https://clothbrand.summerlie.space`. They share routes, components, and data. The layout adapts to the available viewport.

## Stack and working conventions

- Use the stable Next.js version pinned by the project, TypeScript in strict mode, Tailwind CSS, and pnpm.
- Plan for PostgreSQL and Zod validation at external boundaries, including server actions, route handlers, webhooks, and environment configuration. Choose Prisma or Drizzle when persistence is introduced and use the chosen ORM consistently. Keep schema changes and their migrations together.
- Prefer Server Components. Use Client Components where interactivity or browser APIs require them.
- Use domain terms consistently, including `businessId`, `storefront`, `subscription`, and `membership`. Use typed errors or results for expected failures.
- Run the relevant scripts defined in `package.json`, such as `pnpm lint`, `pnpm typecheck`, and `pnpm test`, once those scripts exist. Run `pnpm build` for changes to routing, Proxy, or build configuration.

## Code organization

Use the root `app/` directory for the Next.js App Router. Organize product code in `src/` using Feature-Sliced Design (FSD). Keep the root route files thin and add slices as features are implemented.

```text
proxy.ts
app/                         # Next.js App Router
  layout.tsx
  page.tsx
  dashboard/
    page.tsx
  shops/
    [hostname]/
      page.tsx
  api/
    webhooks/
      lava/
        route.ts
src/
  app/                       # FSD app layer
  views/                     # FSD pages layer
  widgets/
  features/
  entities/
  shared/
```

- Use `src/app/` for application-wide providers, global styles, and initialization. Use `src/views/` for the FSD pages layer and keep `src/pages/` reserved for the Next.js Pages Router.
- FSD dependencies flow from `src/app/` through `views`, `widgets`, `features`, `entities`, and `shared`. A layer may import any lower layer. The root Next.js route files delegate screen composition to `src/views/` and use `src/app/` for application-wide setup. Keep sibling slices independent and use public slice entry points for imports across slices. Separate server-only exports from client-facing exports.
- Keep request parsing, response handling, and screen composition close to the route. Put domain data access and reusable rules in the relevant module. For example, business lookup can live in `entities/business`, catalog editing in `features/catalog-management`, and subscription webhook processing in `features/billing`.
- Use the project's `@/` alias for imports across modules once configured. Use relative imports within a module.

## Host routing and tenant isolation

- Use the root `proxy.ts` to dispatch requests by normalized hostname. Match `summerlie.space` and `app.summerlie.space` before checking storefront hosts, since `app.summerlie.space` also matches the wildcard.
- For `summerlie.space`, let `/` resolve to `app/page.tsx`. For `app.summerlie.space`, rewrite `/` to `/dashboard`. For a storefront host, rewrite `/` to `/shops/<hostname>` using the full normalized hostname, such as `clothbrand.summerlie.space`. The browser URL stays at `/` on the requested host. Enforce host boundaries on direct requests to internal paths. [Next.js Proxy](https://nextjs.org/docs/app/getting-started/proxy)
- Resolve the storefront hostname on the server against registered business subdomains and verified custom domains. Return 404 for unmatched hosts.
- Keep database-backed host resolution in server-side data access. Cache mappings by normalized hostname if needed and invalidate affected mappings when a domain or slug changes.
- Scope all tenant data reads and writes to the resolved or authorized `businessId`. Scope tenant cache entries by `businessId` and include the hostname when the output depends on it.
- Treat a `businessId` from forms, paths, queries, or request bodies as untrusted input. Verify the session, membership, and required permissions on the server before reading or changing tenant data. Apply these checks to each protected server action, route handler, and data access path. [Next.js authentication guide](https://nextjs.org/docs/app/guides/authentication)

## Dashboard and storefront

- Use secure, HTTP-only cookies for dashboard sessions and verify the session on the server. Keep sign-in on `app.summerlie.space`. Grant business membership through the appropriate onboarding or invitation flow.
- Validate dashboard inputs at the server boundary, including the type and size of image uploads. Scope lists and selectors to the businesses the current user can access.
- Read branding, including colors, fonts, logos, and content blocks, from the business settings. Use CSS variables for theme values and choose structural templates from the set supported by the application.

## Telegram and domains

- Register each bot against its business and configure the storefront's stable Summerlie subdomain as its Mini App URL. Connect the first bot through BotFather. Add self-service onboarding through Managed Bots when that milestone starts. [Telegram Managed Bots](https://core.telegram.org/bots/features#managed-bots)
- Add Telegram SDK features only when needed. If the storefront uses Telegram identity, verify the raw `initData` and its age on the server using the bot associated with the resolved business. Use `initDataUnsafe` only for untrusted display information. [Telegram Mini Apps](https://core.telegram.org/bots/webapps)
- Configure wildcard DNS and HTTPS for `*.summerlie.space` once. Register new subdomains in the platform. Verify ownership and configure HTTPS before serving a custom domain.
- Keep bot tokens, webhook credentials, and lava.top API keys in server-side secret storage. Keep secrets out of client bundles and logs.

## Billing

- Authenticate lava.top webhooks using the configured method, validate the payload, and process retries idempotently. Update the subscription for the associated business and invalidate any affected subscription cache. Use the documented webhook contract when implementing the integration. [lava.top developer docs](https://developers.lava.top/en)
- Enforce storefront access on the server using the subscription state and paid-through time. Apply the same check in the browser and in Telegram. When access expires, show a neutral paused storefront and keep the dashboard available for renewal.

## Verification

Cover these behaviors as their implementation is introduced or changed.

- Routing to the marketing site, dashboard, registered subdomains, and verified custom domains. Unknown hosts return 404.
- Authorization for signed-in members, non-members, and unauthenticated users. Tenant data and cached content stay isolated.
- The same storefront opens in a mobile browser and in Telegram. If Telegram identity is enabled, test valid, tampered, and expired `initData`.
- lava.top webhook authentication, duplicate delivery, subscription updates, and storefront behavior before and after the paid period expires.

## Milestones

1. Scaffold Next.js and check host routing with the marketing site, a dashboard placeholder, and two demo storefronts with different themes.
2. Add persistence, owner authentication and membership, and storefront management from the dashboard.
3. Connect the first Telegram bot and verify the shared storefront in a mobile browser and inside Telegram.
4. Integrate lava.top subscriptions and enforce the paid access period.
5. Add verified custom domains and self-service bot onboarding.
