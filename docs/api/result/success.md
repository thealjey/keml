# success

This is an output channel for result actions.

When a successful result becomes available to an element it gets associated with
every result action listed in the `success` and `result` attributes.

After they are subsequently rendered to the DOM, the corresponding `success` and
`result` events are dispatched, meaning that by the time these events fire, the
document is always up-to-date with the latest server results.

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="result/success.html" v-model="html" />
:::
::: tab Server
<Playground snippet="result/success.mts" />
:::
::: tab App class="pa3"
<div v-html="html"></div>
:::
::::
