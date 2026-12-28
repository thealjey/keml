# dropping

The `dropping` state is `true` while a compatible draggable element is over a
dropzone, and `false` otherwise.

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="dropping.html" v-model="html" />
:::
::: tab App class="pa3"
<div v-html="html"></div>
:::
::::
