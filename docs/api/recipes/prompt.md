# Prompt

This demonstrates a few things:

- A prompt is not much different from a confirmation dialog.
- A form inside a dialog can validate and submit just like any other form.
- The Cancel button can bypass validation.

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="recipe/prompt.html" v-model="html" />
:::
::: tab Server
<Playground snippet="recipe/prompt.mts" />
:::
::: tab App class="pa3"
<div v-html="html"></div>
:::
::::
