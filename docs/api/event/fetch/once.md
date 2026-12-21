# once

The `once` attribute makes `fetch` self-destruct on the next render pass.

Removing `fetch` aborts all still pending resolvers.

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="once/log.html" v-model="html" />
:::
::: tab Server
<Playground snippet="once/log.mts" />
:::
::: tab App class="pa3"
<div v-html="html"></div>
:::
::::
