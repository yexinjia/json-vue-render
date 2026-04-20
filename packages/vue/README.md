# @json-render/vue

Vue 3 renderer for `@json-render/core`.

Render JSON specs as Vue component trees with state binding, visibility, actions, validation, repeat scopes, and streaming helpers.

## Install

```bash
npm install @json-render/vue @json-render/core zod vue
```

## Quick Start

Create a catalog:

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
    Button: {
      props: z.object({
        label: z.string(),
      }),
      description: "Clickable button",
    },
  },
  actions: {
    submit: {
      description: "Submit the form",
    },
  },
});
```

Register renderers:

```ts
import { h } from "vue";
import { defineRegistry } from "@json-render/vue";
import { catalog } from "./catalog";

export const { registry } = defineRegistry(catalog, {
  components: {
    Card: ({ props, children }) =>
      h("section", null, [h("h2", null, props.title), children]),
    Button: ({ props, emit }) =>
      h("button", { onClick: () => emit("press") }, props.label),
  },
  actions: {
    submit: async () => {},
  },
});
```

Render in Vue:

```vue
<script setup lang="ts">
import { JSONUIProvider, Renderer } from "@json-render/vue";
import type { Spec } from "@json-render/core";
import { registry } from "./registry";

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

## Main Exports

- `Renderer`
- `JSONUIProvider`
- `StateProvider`
- `ActionProvider`
- `VisibilityProvider`
- `ValidationProvider`
- `defineRegistry`
- `schema`
- `useStateStore()`
- `useBoundProp()`
- `useUIStream()`
- `useJsonRenderMessage()`

## Notes

- `useStateStore().state` is a `ShallowRef<StateModel>`, so access the raw object with `state.value`.
- `children` passed into component renderers are Vue `VNode | VNode[]`.
- The spec shape matches the flat `root + elements + state` format used by `@json-render/core`.
