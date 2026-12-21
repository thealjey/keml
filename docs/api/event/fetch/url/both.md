# Endpoint & Method

These attributes allow you to configure both the endpoint and the method
simultaneously: `delete`, `patch`, `post`, `put` and `query`.

Their names match the methods that they configure.

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="endpoint/post-override.html" v-model="html" />
:::
::: tab Server
<Playground snippet="endpoint/override.mts" />
:::
::: tab App class="pa3"
<div v-html="html"></div>
:::
::::
