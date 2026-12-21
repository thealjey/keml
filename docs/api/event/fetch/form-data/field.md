# Field

Having a form is nice, especially because it allows you to fall back to native
form submissions when JavaScript is unavailable.

But, you don't technically need a form at all.

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="submit/field.html" v-model="html" />
:::
::: tab Server
<Playground snippet="submit/field.mts" />
:::
::: tab App class="pa3"
<div v-html="html"></div>
:::
::::
