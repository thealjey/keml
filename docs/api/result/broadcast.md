# broadcast

This is a boolean attribute, the presence of which allows sending result actions
across browser tabs using the
[Broadcast Channel API](https://developer.mozilla.org/en-US/docs/Web/API/Broadcast_Channel_API).

It is intended to be used alongside the result action output channel attributes
(`failure`, `success`, `result`).

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="broadcast/increment.html" v-model="html" />
:::
::: tab Server
<Playground snippet="broadcast/increment.mts" />
:::
::: tab App class="pa3"
<div v-html="html"></div>
:::
::::
