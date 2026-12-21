# Confirmation

Confirmation dialogs are a common UI pattern, but the usual alternatives aren't
particularly appealing.

A dedicated component can be overkill for something so simple, while
`window.confirm()` is blocking, intrusive, and offers virtually no
customization.

Here's how to build one using nothing but a few simple attributes.

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="recipe/confirmation.html" v-model="html" />
:::
::: tab Server
<Playground snippet="recipe/confirmation.mts" />
:::
::: tab App class="pa3"
<div v-html="html"></div>
:::
::::
