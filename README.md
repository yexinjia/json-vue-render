# json-vue-render

Vue-first fork of `json-render`.

This repository keeps the core json-render model and a focused Vue toolchain:

- `@json-render/core`
- `@json-render/vue`
- `@json-render/yaml`
- `@json-render/devtools`
- `@json-render/devtools-vue`
- `@json-render/codegen`

React, Next.js, React Native, Remotion, Ink, and other non-Vue renderers are intentionally not included in this fork.

## Packages

| Package | Purpose |
| --- | --- |
| `@json-render/core` | Catalogs, schema helpers, prompt generation, validation, state store, JSON patch streaming |
| `@json-render/vue` | Vue 3 renderer, providers/composables, registry helpers, streaming hooks |
| `@json-render/yaml` | YAML wire format and transforms for progressive generation and edits |
| `@json-render/devtools` | Framework-agnostic devtools core, event store, picker, stream tap |
| `@json-render/devtools-vue` | Vue adapter for the devtools panel |
| `@json-render/codegen` | Framework-agnostic traversal and serialization helpers for exporting specs |

## Quick Start

Install the Vue renderer and core package:

```bash
npm install @json-render/core @json-render/vue zod vue
```

Define a catalog with the Vue schema:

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
      description: "A simple card container",
    },
    Button: {
      props: z.object({
        label: z.string(),
      }),
      description: "A clickable button",
    },
  },
  actions: {
    submit: {
      description: "Submit the current form",
    },
  },
});
```

Register Vue renderers:

```ts
import { h } from "vue";
import { defineRegistry } from "@json-render/vue";
import { catalog } from "./catalog";

export const { registry } = defineRegistry(catalog, {
  components: {
    Card: ({ props, children }) =>
      h("section", { class: "card" }, [
        h("h2", props.title),
        children,
      ]),
    Button: ({ props, emit }) =>
      h(
        "button",
        {
          onClick: () => emit("press"),
        },
        props.label,
      ),
  },
  actions: {
    submit: async () => {},
  },
});
```

Render a spec:

```vue
<script setup lang="ts">
import { JSONUIProvider, Renderer } from "@json-render/vue";
import { registry } from "./registry";
import type { Spec } from "@json-render/core";

const spec: Spec = {
  root: "card",
  elements: {
    card: {
      type: "Card",
      props: { title: "Hello Vue" },
      children: ["button"],
    },
    button: {
      type: "Button",
      props: { label: "Submit" },
      on: { press: { action: "submit" } },
    },
  },
};
</script>

<template>
  <JSONUIProvider :registry="registry">
    <Renderer :spec="spec" :registry="registry" />
  </JSONUIProvider>
</template>
```

## Vue Example

This fork ships a single official example in [`examples/vue`](/Users/nietao/rewrite-github/json-vue-render/examples/vue).

Run it locally:

```bash
pnpm install
pnpm --filter example-vue dev
```

With `portless` installed globally, the example is exposed at:

`http://vue.json-vue-render.localhost:1355`

The example includes:

- a typed Vue catalog
- state bindings with `$bindState`
- actions and visibility
- repeat rendering with `$item` and `$index`
- `@json-render/devtools-vue`

## YAML, Devtools, and Codegen

### YAML

Use `@json-render/yaml` when you want the model to stream fenced YAML instead of JSONL patches.

```ts
import { yamlPrompt } from "@json-render/yaml";

const system = yamlPrompt(catalog, {
  mode: "standalone",
});
```

### Devtools

Add the Vue devtools panel anywhere inside your provider tree:

```vue
<script setup lang="ts">
import { JsonRenderDevtools } from "@json-render/devtools-vue";
</script>

<template>
  <JSONUIProvider :registry="registry">
    <Renderer :spec="spec" :registry="registry" />
    <JsonRenderDevtools :spec="spec" :catalog="catalog" />
  </JSONUIProvider>
</template>
```

### Codegen

`@json-render/codegen` stays framework-agnostic. Use it to traverse specs and build your own Vue, Nuxt, or custom exporters.

## Workspace Commands

```bash
pnpm build
pnpm type-check
pnpm test
pnpm version:check
```

## Scope

`json-vue-render` is intentionally narrower than upstream `json-render`. The goal is a focused Vue-first repository, not a multi-framework mirror.
