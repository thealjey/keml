# replace

Setting the `navigate-method` attribute to `replace` selects full page
navigation, but with the replacement of the current history entry instead of the
addition of a new one.

<script setup>
  import { ref } from "vue";

  const htmlA = ref("");
  const htmlB = ref("");
  const htmlC = ref("");
</script>

:::: tabs
::: tab Page A
<Playground snippet="navigate/replace/a.html" v-model="htmlA" />
:::
::: tab Page B
<Playground snippet="navigate/replace/b.html" v-model="htmlB" />
:::
::: tab Page C
<Playground snippet="navigate/replace/c.html" v-model="htmlC" />
:::
::: tab App
<Browser
  href="https://www.example.com/navigate/replace/a/"
  :sources="[htmlA, htmlB, htmlC]"
/>
:::
::::
