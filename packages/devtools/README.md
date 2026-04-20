# @json-render/devtools

Framework-agnostic devtools core for `json-vue-render`.

This package contains the shared event store, panel UI, picker logic, and stream-tap utilities. In this fork, the primary runtime adapter is `@json-render/devtools-vue`.

## Install

```bash
npm install @json-render/devtools
```

## Includes

- event store with snapshot/subscription APIs
- floating panel shell and tab system
- DOM picker helpers
- stream tap utilities for JSON and YAML flows

## Typical usage

Most Vue apps should install both packages:

```bash
npm install @json-render/devtools @json-render/devtools-vue
```

If you need low-level stream instrumentation:

```ts
import { createEventStore, tapJsonRenderStream } from "@json-render/devtools";

const events = createEventStore({ bufferSize: 500 });
const tapped = tapJsonRenderStream(stream, events);
```
