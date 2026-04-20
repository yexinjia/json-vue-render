# @json-render/core

Framework-agnostic core for `json-vue-render`.

Use this package to define catalogs, generate prompts, validate specs, work with JSON patch streams, and manage a renderer-agnostic state store.

## Install

```bash
npm install @json-render/core zod
```

## What it provides

- `defineSchema()` and `defineCatalog()`
- catalog prompt generation for LLM-driven UI output
- `buildUserPrompt()` for fresh generation and edit flows
- RFC 6902 patch helpers and `createSpecStreamCompiler()`
- structural spec validation helpers
- a framework-agnostic `StateStore`

## Typical Vue pairing

In this fork, `@json-render/core` is most commonly paired with `@json-render/vue`:

```ts
import { defineCatalog } from "@json-render/core";
import { schema } from "@json-render/vue/schema";
import { z } from "zod";

export const catalog = defineCatalog(schema, {
  components: {
    Card: {
      props: z.object({
        title: z.string(),
      }),
      description: "Simple content card",
    },
  },
  actions: {},
});
```

## Core APIs

```ts
import {
  defineCatalog,
  defineSchema,
  buildUserPrompt,
  createSpecStreamCompiler,
  createStateStore,
  validateSpec,
  autoFixSpec,
} from "@json-render/core";
```

## State Store

`createStateStore()` is renderer-agnostic and can be passed into Vue through `@json-render/vue`'s `StateProvider`.

```ts
import { createStateStore } from "@json-render/core";

const store = createStateStore({
  form: { name: "Ada" },
});

store.set("/form/name", "Grace");
```

## Streaming

For JSONL patch streams:

```ts
import { createSpecStreamCompiler } from "@json-render/core";

const compiler = createSpecStreamCompiler();
compiler.push('{"op":"add","path":"/root","value":"card"}\n');
```

For YAML fences, pair this package with `@json-render/yaml`.
