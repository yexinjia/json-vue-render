# @json-render/yaml

YAML wire format helpers for `json-vue-render`.

This package turns fenced YAML output into json-render patches so Vue apps can stream progressively without relying on JSONL directly.

## Install

```bash
npm install @json-render/yaml @json-render/core yaml
```

## What it provides

- `yamlPrompt()` for YAML-oriented system prompts
- `createYamlTransform()` and `pipeYamlRender()` for stream transforms
- `createYamlStreamCompiler()` for low-level incremental parsing
- merge and diff helpers re-exported from the core workflow

## Example

```ts
import { yamlPrompt } from "@json-render/yaml";

const system = yamlPrompt(catalog, {
  mode: "standalone",
  editModes: ["merge"],
});
```

```ts
import { createYamlStreamCompiler } from "@json-render/yaml";

const compiler = createYamlStreamCompiler();
compiler.push("root: card\n");
compiler.push("elements:\n  card:\n    type: Card\n");
```

`@json-render/yaml` is renderer-agnostic, but in this fork it is primarily intended to pair with `@json-render/vue`.
