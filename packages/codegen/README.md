# @json-render/codegen

Framework-agnostic traversal and serialization helpers for json-render specs.

In `json-vue-render`, this package is useful when you want to export a spec into another representation such as Vue SFC fragments, Nuxt page code, or a custom DSL.

## Install

```bash
npm install @json-render/codegen @json-render/core
```

## Scope

This package does not render UI by itself. It gives you reusable helpers for:

- traversing flat specs
- walking parent/child relationships
- building serializers and exporters

## Example

```ts
import { traverseSpec } from "@json-render/codegen";

traverseSpec(spec, {
  enterElement(element, key) {
    console.log(key, element.type);
  },
});
```

Use it as a foundation for your own Vue-oriented export pipeline.
