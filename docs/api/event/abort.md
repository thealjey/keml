# abort

This is an input channel for event actions that aborts all currently pending
requests issued by an element.

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="increment/abort.html" v-model="html" />
:::
::: tab Server
<Playground snippet="increment/delayed-input.mts" />
:::
::: tab App class="pa3"
<div v-html="html"></div>
:::
::::
