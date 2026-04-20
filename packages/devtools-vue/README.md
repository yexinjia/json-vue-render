# @json-render/devtools-vue

Vue adapter for `@json-render/devtools`.

Drop `<JsonRenderDevtools />` anywhere inside your Vue provider tree to inspect specs, state, actions, and streamed patches.

## Install

```bash
npm install @json-render/devtools @json-render/devtools-vue
```

## Usage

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

## Features

- floating toggle button
- picker integration via `data-jr-key`
- action dispatch and settle events
- state and spec inspection
- message-part stream reconstruction
