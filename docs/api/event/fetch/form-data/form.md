# Form

HTML forms probably require no introduction :)

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="submit/form.html" v-model="html" />
:::
::: tab Server
<Playground snippet="submit/form.mts" />
:::
::: tab App class="pa3"
<div v-html="html"></div>
:::
::::
