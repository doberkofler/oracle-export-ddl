# Developer Guide: oracle-export-ddl

This guide provides instructions for developers and agentic coding assistants working in this repository.

## Instructions for AI Agents

When working in this repository, please:

1. **Always run verification:** Before submitting any change, run `pnpm run verify` and ensure all checks pass.
2. **Verify coverage:** Ensure test coverage remains at least at the configured thresholds.
3. **Fix diagnostics properly:** Resolve type, lint, Knip, and formatting findings instead of suppressing them.
4. **Follow conventions:** Use **Tabs** for indentation and **Single Quotes** for strings.
5. **Conventional Commits:** Use the `type(scope): subject` format for commits.

## Project Overview

`oracle-export-ddl` is a CLI tool that exports Oracle procedural objects (Packages, Procedures, Functions, Types, and Triggers) from the `USER_SOURCE` data dictionary view into individual, version-controllable physical files.

## Tech Stack

- **Runtime:** Node.js 26+
- **Package manager:** pnpm
- **Language:** TypeScript in strict ESM mode
- **Libraries:** `commander` (CLI), `zod` (validation), `debug` (diagnostics), `fs-extra` (filesystem), `oracledb` (database)
- **Bundler:** `tsdown` (based on Rolldown)
- **Testing:** `vitest` with `v8` coverage
- **Linting:** `oxlint` with `oxlint-tsgolint` type-aware linting and type checking
- **Formatting:** `oxfmt`
- **Unused-code analysis:** `knip`

## Build and Development Commands

- **Install dependencies:** `pnpm install`
- **Build project:** `pnpm run build`
- **Development mode (watch):** `pnpm run dev`
- **Type-check:** `pnpm run typecheck`
- **Lint:** `pnpm run lint`
- **Unused-code check:** `pnpm run knip`
- **Format:** `pnpm run format`
- **Check formatting:** `pnpm run format:check`
- **Run all tests:** `pnpm run test`
- **Run tests with coverage:** `pnpm run test:coverage`
- **Run all verification checks:** `pnpm run verify` (typecheck + lint + knip + format check + build + coverage)

### Running Specific Tests

To run a specific test file or test case:

- **By file path:** `pnpm exec vitest run test/lib.test.ts`
- **By test name:** `pnpm exec vitest run -t "test name"`
- **Watch mode for a specific file:** `pnpm exec vitest test/lib.test.ts`

## Code Style Guidelines

### 1. Formatting

- **Formatter:** Oxfmt is the sole formatter (`oxfmt.config.ts`).
- **Indentation:** Use **Tabs**.
- **Quotes:** Use **Single Quotes** (`'`) for strings, except when double quotes avoid escaping.
- **Semicolons:** Always use semicolons.
- **Line Endings:** LF.
- **Wrapping:** Print width 160, no bracket spacing.

### 2. TypeScript and Types

- **Strict Mode:** Adhere to `strict: true` and the strictness options in `tsconfig.json`, including `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes`.
- **Type Definitions:** Prefer `type` over `interface` for object definitions.
- **Explicit Returns:** Functions should have explicit return types.
- **No `any`:** Avoid using `any`. Use `unknown` or more specific types where possible.
- **Type imports:** Use inline type specifiers (`import {type Foo}`).

### 3. Naming Conventions

- **Variables/Functions:** `camelCase`.
- **Constants (Global):** `UPPER_SNAKE_CASE`.
- **Types/Classes:** `PascalCase`.
- **Modules:** `camelCase`.

### 4. Imports

- **Built-in Modules:** Always use the `node:` prefix for Node.js built-in modules (e.g., `import path from 'node:path'`).
- **Relative Modules:** Use `.js` extensions in relative imports for Node.js ESM compatibility.
- **Exports:** Named exports only.

### 5. Error Handling

- Use `try...catch` blocks for asynchronous operations and external integrations.
- Throw descriptive `Error` or `TypeError` objects for validation or logic failures.
- In the CLI entry point, catch and log errors to stderr gracefully before setting a nonzero exit code.

### 6. Documentation (JSDoc)

- All public-facing functions and types should have JSDoc comments.
- Omit types in JSDoc tags (like `@param` and `@returns`) since they are already specified in TypeScript, but provide meaningful descriptions.

### 7. Linting Practices

- Follow the rules defined in `oxc.config.ts` and `oxlint.config.ts`.
- Oxlint runs with type-aware linting and type checking across all strict categories.
- `eslint/curly` is enabled; always use braces.
- Avoid disabling lint rules unless absolutely necessary. If required, use a narrowly scoped override in `oxlint.config.ts` with a comment explaining why.

### 8. Commit Message Guidelines

We follow the **Conventional Commits** specification. This is **enforced** by `commitlint` and is required for automated changelog generation.

**Format:** `type(scope): subject`

**Common Types:**

- `feat`: A new feature
- `fix`: A bug fix
- `docs`: Documentation only changes
- `style`: Changes that do not affect the meaning of the code (white-space, formatting, missing semi-colons, etc)
- `refactor`: A code change that neither fixes a bug nor adds a feature
- `perf`: A code change that improves performance
- `test`: Adding missing tests or correcting existing tests
- `chore`: Changes to the build process or auxiliary tools and libraries such as documentation generation

**Examples:**

- `feat(cli): add support for object type filters`
- `fix(parser): handle empty source gracefully`
- `docs: update contributing guidelines`

## Project Structure

- `src/index.ts`: CLI entry point.
- `src/environment.ts`: Environment variable adapter.
- `src/lib.ts`: Core export logic, CLI parsing, and exports.
- `test/lib.test.ts`: Unit tests for the library.
- `dist/`: Compiled output (ignored by git).
- `package.json`: Dependencies and scripts.
- `oxc.config.ts`, `oxlint.config.ts`, `oxfmt.config.ts`: Linting and formatting configuration.
- `knip.config.ts`: Knip configuration.
- `tsconfig.json`, `tsconfig.test.json`: TypeScript configurations.
- `vitest.config.ts`: Testing configuration.

## Development Workflow

1. **Analyze:** Understand the task and the existing code.
2. **Plan:** Break down the implementation steps.
3. **Implement:** Write clean, type-safe code following the guidelines.
4. **Verify:**
   - Run `pnpm run verify` to check types, lint, Knip, formatting, build, and tests.
5. **Document:** Update JSDoc or `README.md` if necessary.

## Release Process

1. **Verify**: `pnpm run verify`
2. **Bump Version**: `pnpm version <patch|minor|major> --no-git-tag-version`
3. **Update Changelog**: `pnpm run create-changelog`
4. **Commit**: `git add . && git commit -m "chore(release): $(node -p 'require("./package.json").version')"`
5. **Tag & Push**: `git tag v$(node -p 'require("./package.json").version') && git push && git push --tags`
6. **Create GitHub Release**: `gh release create v$(node -p 'require("./package.json").version') --generate-notes`
7. **Publish**: `npm publish`
