<script setup lang="ts">
import { StateProvider } from "@json-render/vue";
import { JsonRenderDevtools } from "@json-render/devtools-vue";
import { demoSpec } from "./lib/spec";
import { catalog } from "./lib/catalog";
import DemoRenderer from "./DemoRenderer.vue";

const initialState = demoSpec.state ?? {};
</script>

<template>
  <!-- StateProvider sets up the reactive state store for the whole tree -->
  <StateProvider :initial-state="initialState">
    <DemoRenderer />
    <JsonRenderDevtools :spec="demoSpec" :catalog="catalog" />
  </StateProvider>
</template>
