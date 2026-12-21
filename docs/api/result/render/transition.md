# transition

The `transition` attribute enables
[view transitions](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API)
for the `render` feature.

The actual transition animations are controlled entirely through CSS.

<script setup>
  import { ref } from "vue";

  const htmlA = ref("");
  const htmlB = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="render/transition.css" v-model="htmlA" />
:::
::: tab Server
<Playground snippet="render/[page].mts" v-model="htmlB" />
:::
::: tab App
<Browser
  href="https://www.example.com/render/a/"
  ext="mts"
  :sources="[htmlB]"
/>
:::
::::
