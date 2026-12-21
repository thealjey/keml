# loading

The `loading` condition is `true` when an element has at least one pending
resolver, and `false` otherwise.

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="state/loading.html" v-model="html" />
:::
::: tab Server
<Playground snippet="state/delay.mts" />
:::
::: tab App class="pa3"
<div v-html="html"></div>
:::
::::
