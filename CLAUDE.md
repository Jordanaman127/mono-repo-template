# Project

## React Query — Queries, Mutations & Invalidation

All query keys, query option factories, mutation helpers, and cache invalidation logic live in `packages/query` (`@repo/query`). When working on anything that involves queries, mutations, or query invalidation:

- **Read the package first**: review `packages/query/src/` before adding or modifying query logic
- **Query keys**: always use `queryKeys` from `@repo/query/keys` — never hardcode key arrays in app code
- **Query options**: use the shared factory functions (e.g. `healthQueries.check(api)`) that accept an `ApiClient` and return `queryOptions()` objects
- **Mutations**: add mutation factories to `packages/query/src/options.ts` alongside the query factories — they should handle invalidation via `onSuccess` using the shared `queryKeys`
- **Invalidation**: always invalidate using `queryKeys` (e.g. `queryClient.invalidateQueries({ queryKey: queryKeys.organizations.all })`) — never use raw string arrays
- **New endpoints**: when adding a new API endpoint, add corresponding keys to `packages/query/src/keys.ts` and option factories to `packages/query/src/options.ts`
- **API client**: both apps get their client via `createApiClient()` from `@repo/query` — don't import `hc` directly in app code

See the full design doc: `.claude/plans/distributed-herding-newell.md`

## Authentication — Better Auth

This project uses [Better Auth](https://www.better-auth.com) for authentication across both web and mobile (via `@better-auth/expo`). When working on anything auth-related, refer to the Better Auth documentation at https://www.better-auth.com/llms.txt for API usage, configuration, and patterns.
