# failure

The `failure` state is `true` when an element's most recent resolver is
determined to have failed, and `false` otherwise.

This nicely complements the `failure` result action output channel and the
corresponding `failure` event.

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="state/failure.html" v-model="html" />
:::
::: tab Server
<Playground snippet="state/failure.mts" />
:::
::: tab App class="pa3"
<div v-html="html"></div>
:::
::::
