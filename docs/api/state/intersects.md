# intersects

The `intersects` state is `true` if an element intersects the viewport or its
parent scrolling container element, and `false` otherwise.

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="state/intersects.html" v-model="html" />
:::
::: tab App class="pa3"
<div v-html="html"></div>
:::
::::
