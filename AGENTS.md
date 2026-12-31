# Agent Guidelines: oracle-export-ddl

This document provides essential information for autonomous agents working on the `oracle-export-ddl` repository.

## Project Overview

A Node.js CLI tool to export Oracle procedural objects (Packages, Procedures, Functions, Types, Triggers) from `USER_SOURCE` to individual physical files.

## Build, Lint, and Test Commands

All workflows use **pnpm** with Node.js 26+.

### Core Commands

- **Install dependencies:** `pnpm install`
- **Build project:** `pnpm run build` (uses `tsdown` to bundle into `dist/`)
- **Type-check:** `pnpm run typecheck` (`tsc --noEmit` for source and tests)
- **Lint code:** `pnpm run lint` (Oxlint with type-aware linting and type checking)
- **Check unused code/dependencies:** `pnpm run knip`
- **Format code:** `pnpm run format` (Oxfmt); verify with `pnpm run format:check`
- **Run all tests:** `pnpm run test` (uses `vitest`)
- **Run coverage:** `pnpm run test:coverage`
- **Run full verification:** `pnpm run verify` (typecheck, lint, knip, format check, build, coverage)
- **Development watch mode:** `pnpm run dev`

### Targeted Testing

- **Run a single test file:** `pnpm exec vitest run test/lib.test.ts`
- **Run tests matching a pattern:** `pnpm exec vitest run -t "resolveExt"`
- **Watch mode:** `pnpm exec vitest`

## Code Style & Conventions

### Language & Runtime

- **TypeScript:** Strict mode with `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, and related strictness flags.
- **Node.js:** Targets >= 26.0.0.
- **ESM:** The project uses ES Modules (`"type": "module"` in `package.json`).

### Imports

- **Extensions:** Use `.js` extensions in relative imports (e.g., `import {main} from './lib.js';`) to comply with Node.js ESM resolution, even though the source files are `.ts`.
- **Built-ins:** Use the `node:` prefix for built-in modules (e.g., `import path from 'node:path';`).
- **Type imports:** Use inline type specifiers (`import {type Foo}`) and named exports only.

### Formatting

- **Tooling:** Oxfmt is the sole formatter (`pnpm run format` / `pnpm run format:check`).
- **Settings:** Tabs for indentation, single quotes, semicolons, no bracket spacing, print width 160.
- **Linting:** Oxlint is the sole linter (`pnpm run lint`). Keep semantic rules in `oxlint.config.ts` and formatting rules in `oxfmt.config.ts`.

### Types & Schema Validation

- **Zod:** Use `zod` for runtime schema validation, especially for database results (see `SourceRowSchema`).
- **Inference:** Prefer `z.infer<typeof Schema>` for defining types derived from schemas.
- **No `any`:** Use `unknown` or specific types; narrow external data explicitly.

### Naming Conventions

- **Variables/Functions:** `camelCase`.
- **Constants:** `UPPER_SNAKE_CASE`.
- **Files:** `camelCase` for modules; `PascalCase` for React components.
- **Oracle Types:** Oracle-specific strings (like object types) should be handled as `UPPER CASE` as they appear in the data dictionary.

### Error Handling

- **CLI Errors:** Throw descriptive errors in `main` or core logic; `src/index.ts` handles logging to stderr and sets a nonzero exit code.
- **Database:** Ensure connections are always closed in a `finally` block.
- **Environment access:** `src/environment.ts` is the only module that reads `process.env`.

### Project Structure

- `src/index.ts`: CLI entry point (argument handling and top-level error reporting).
- `src/environment.ts`: Environment variable adapter (`getEnv`).
- `src/lib.ts`: Core business logic and exports.
- `test/lib.test.ts`: Unit tests for the library.
- `dist/`: Build artifacts (do not edit directly).
- `oxc.config.ts`, `oxlint.config.ts`, `oxfmt.config.ts`: Shared lint/format baseline and project overrides.
- `knip.config.ts`: Unused-code and dependency analysis.
- `tsconfig.json`, `tsconfig.test.json`: Type-checking configurations for source and tests.

## Git Workflow

- **Conventional Commits:** Follow the [Conventional Commits](https://www.conventionalcommits.org/) specification (e.g., `feat:`, `fix:`, `chore:`, `test:`).
- **Hooks:** Husky is configured to run `pnpm run verify` on pre-commit and `commitlint` on commit-msg. Do not bypass these hooks.

## Environment Variables

- `ORACLE_SERVER`: Default Oracle connection string.
- `ORACLE_USER`: Default Oracle username.
- `ORACLE_PASSWORD`: Default Oracle password.
