# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

### Root (runs both together)
```sh
npm run dev          # Start both server and client concurrently
npm run import       # Run the data import job
```

### Server (`cd server`)
```sh
npm run dev          # Start server with nodemon (ts-node, port 8080)
npm run build        # Compile TypeScript + copy .graphql and __generated__ files to dist/
npm run start        # Run compiled server from dist/
npm run setup        # Create DB tables, indexes, and materialized views
npm run clear        # Clear all data
npm run import       # Download + import latest OpenPowerlifting CSV into DB
npm run generate     # Run graphql-codegen to regenerate server types
```

### Client (`cd client`)
```sh
npm run dev          # Start Vite dev server (port 5173)
npm run build        # Type-check + Vite production build
npm run lint         # ESLint
npm run generate     # Run graphql-codegen against localhost:4000 to regenerate hooks/types
```

## Environment

- Root `.env` is loaded by the server (`dotenv` from `server/src/db.ts`). Required: `DATABASE_URL` (PostgreSQL connection string).
- Client `client/.env.local`: `VITE_GRAPHQL_URL` (defaults to `http://localhost:4000/graphql` if unset).
- Server `CLIENT_URLS` env var: comma-separated list of allowed CORS origins added at runtime.

## Architecture

This is a **powerlifting analytics dashboard** built on data from the [OpenPowerlifting project](https://www.openpowerlifting.org).

### Data flow
1. **Import job** (`server/src/jobs/importData.ts`) downloads a ZIP from OpenPowerlifting, streams the CSV, transforms rows, and upserts into PostgreSQL using `source_hash` (SHA-256 of key fields) as the deduplication key.
2. **Materialized views** (`mv_total_by_bodyweight`, `mv_yearly_totals`, `mv_federation_counts`, `mv_strength_by_country`, `mv_strength_by_region`) are refreshed concurrently after each import. Several analytics resolvers query these views instead of the raw `lifts` table for performance.
3. A **GitHub Actions nightly workflow** (`.github/workflows/nightly-import.yml`) builds and runs the import daily at 6am UTC using `DATABASE_URL_DIRECT` secret.

### Server (`server/`)
- **Runtime**: Node.js + Express 5 + Apollo Server 5, deployed as a Vercel serverless function (`server/vercel.json`). The `VERCEL` env check in `src/index.ts` switches between listening on a port vs. exporting a handler.
- **GraphQL schema**: `.graphql` files in `server/src/schema/` are merged at startup via `@graphql-tools`.
- **Resolvers**: One file per query in `server/src/resolvers/`, all assembled in `server/src/resolvers.ts`. The `Context` type (`src/context.ts`) carries the `pg.Pool`.
- **Enum conversion**: DB stores equipment values with hyphens (e.g. `Single-ply`); GraphQL uses underscores (`Single_ply`). `server/src/transformers/enumConverters.ts` handles this translation.
- **Codegen**: `server/codegen.ts` generates `src/__generated__/resolvers-types.ts` (TypeScript resolver types) from the `.graphql` schema.

### Client (`client/`)
- **Stack**: React 19 + Vite + MUI v7 + Apollo Client v4.
- **Apollo setup**: `client/src/apollo-client.ts` — appends `?op=<operationName>` to every request for Vercel log traceability.
- **GraphQL queries**: defined in `client/src/graphql/*.graphql`. `client/codegen.ts` generates typed hooks into `client/src/__generated__/graphql.ts` (requires the server to be running).
- **Charts**: chart sections live under `client/src/components/charts/<chartName>/`. Currently only `sbdByBodyweight` is implemented.
- **Theme**: MUI color scheme with a `DarkModeToggle` component; `useColorScheme` drives dark/light mode.

### Adding a new chart/query
1. Add the GraphQL type(s) and query to `server/src/schema/`.
2. Run `npm run generate` in `server/` to regenerate resolver types.
3. Write the resolver in `server/src/resolvers/<name>.ts` and register it in `server/src/resolvers.ts`.
4. Add the `.graphql` operation file in `client/src/graphql/`.
5. Run `npm run generate` in `client/` (server must be running) to regenerate typed hooks.
6. Build the chart component in `client/src/components/charts/<name>/`.
