# method

The `method` attribute configures just the HTTP method.

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="endpoint/method-override.html" v-model="html" />
:::
::: tab Server
<Playground snippet="endpoint/override.mts" />
:::
::: tab App class="pa3"
<div v-html="html"></div>
:::
::::
