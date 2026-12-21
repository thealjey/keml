# timeout

The `timeout` attribute configures the [timeout](./#timeout).

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="timeout/client.html" v-model="html" />
:::
::: tab Primary Server
<Playground snippet="timeout/slow.mts" />
:::
::: tab Fallback Server
<Playground snippet="timeout/fallback.mts" />
:::
::: tab App class="pa3"
<div v-html="html"></div>
:::
::::
