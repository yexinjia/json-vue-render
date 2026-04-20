# AGENTS.md

Instructions for AI coding agents working with this codebase.

## Repository Shape

This is a Vue-first fork of `json-render`.

The supported workspace surface is intentionally limited to:

- `packages/core`
- `packages/vue`
- `packages/yaml`
- `packages/devtools`
- `packages/devtools-vue`
- `packages/codegen`
- `packages/typescript-config`
- `examples/vue`

Do not reintroduce React, Next.js, React Native, Remotion, Ink, or other non-Vue renderer packages unless the user explicitly asks for that scope expansion.

## Package Management

Always check the latest version before installing or upgrading a package:

```bash
npm view <package-name> version
```

This repo uses `pnpm`.

## Code Style

- Do not use emojis in code or UI
- Prefer ASCII when editing files unless the file already requires Unicode
- Keep public docs Vue-first or renderer-agnostic
- Do not add React-specific examples or instructions

## Dev Servers

Dev servers use `portless` to avoid hardcoded ports.

Naming convention:

- Vue example: `vue.json-vue-render` -> `vue.json-vue-render.localhost:1355`

When adding a new example that runs a dev server, wrap its `dev` script with `portless <name>` and use the `json-vue-render` hostname pattern.

## Workflow

- Run `pnpm type-check` after each turn
- For substantial changes, also run `pnpm build` and `pnpm test`
- When public behavior changes, update the relevant README files
- Preserve package versions in sync across all public `@json-render/*` packages

## Versioning

All public `@json-render/*` packages share the same version.

The canonical version lives in `packages/core/package.json`.

Scripts:

- `pnpm run version:sync`
- `pnpm run version:check`

## Documentation Expectations

This fork does not include the upstream docs site.

User-facing documentation lives in:

- root `README.md`
- `packages/*/README.md`
- `examples/vue`

Keep docs concise, accurate, and aligned with the Vue-first scope.
