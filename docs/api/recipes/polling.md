# Polling

::: tip
Don't do this. Use a streaming fetch or SSE if possible.
:::

Sometimes, however, polling is unavoidable. Maybe the server or infrastructure
doesn't support persistent connections, or you simply need to check for updates
at regular intervals.

Here's how to implement it using nothing but a few simple attributes.

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="recipe/polling.html" v-model="html" />
:::
::: tab Server
<Playground snippet="recipe/polling.mts" />
:::
::: tab App class="pa3"
<div v-html="html"></div>
:::
::::
