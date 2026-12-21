# Element

You don't technically even need a form field.

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="submit/element.html" v-model="html" />
:::
::: tab Server
<Playground snippet="submit/field.mts" />
:::
::: tab App class="pa3"
<div v-html="html"></div>
:::
::::
