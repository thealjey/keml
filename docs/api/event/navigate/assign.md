# assign

Setting the `navigate-method` attribute to `assign`, or omitting it entirely,
selects full page navigation.

This is the default behavior of HTML links, but KEML lets you trigger navigation
through any event action produced by any element, so `assign` isn't limited to
links or clicks.

<script setup>
  import { ref } from "vue";

  const htmlA = ref("");
  const htmlB = ref("");
  const htmlC = ref("");
</script>

:::: tabs
::: tab Page A
<Playground snippet="navigate/assign/a.html" v-model="htmlA" />
:::
::: tab Page B
<Playground snippet="navigate/assign/b.html" v-model="htmlB" />
:::
::: tab Page C
<Playground snippet="navigate/assign/c.html" v-model="htmlC" />
:::
::: tab App
<Browser
  href="https://www.example.com/navigate/assign/a/"
  :sources="[htmlA, htmlB, htmlC]"
/>
:::
::::
