# timeout

The `timeout` state is `true` if an element's most recent resolver has been
stopped by a [timeout](../event/fetch/url/timeout), and `false` otherwise.

This nicely complements the corresponding `timeout` event.

A `timeout` is also considered a `failure`.

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="state/timeout.html" v-model="html" />
:::
::: tab Server
<Playground snippet="state/delay.mts" />
:::
::: tab App class="pa3"
<div v-html="html"></div>
:::
::::
