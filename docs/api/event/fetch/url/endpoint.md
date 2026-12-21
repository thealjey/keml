# Endpoint

These attributes allow you to configure just the endpoint, while keeping the
default method unchanged: `action`, `data`, `get`, `href` and `src`.

They are all equivalent.

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="endpoint/get-override.html" v-model="html" />
:::
::: tab Server
<Playground snippet="endpoint/override.mts" />
:::
::: tab App class="pa3"
<div v-html="html"></div>
:::
::::
