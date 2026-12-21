# about:blank

This selects a special resolver that sends no network requests, does no work and
always produces an empty result.

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="blank.html" v-model="html" />
:::
::: tab App class="pa3"
<div v-html="html"></div>
:::
::::
