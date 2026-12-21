# cancel

This is an input channel for event actions that cancels the work scheduled by a
[rate limiting](./fetch/rate-limiting) attribute before it has a chance to
run.

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="increment/cancel.html" v-model="html" />
:::
::: tab Server
<Playground snippet="increment/input.mts" />
:::
::: tab App class="pa3"
<div v-html="html"></div>
:::
::::
