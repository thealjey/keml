# dragging

The `dragging` state is `true` while the element is being dragged, and `false`
otherwise.

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="dragging.html" v-model="html" />
:::
::: tab App class="pa3"
<div v-html="html"></div>
:::
::::
