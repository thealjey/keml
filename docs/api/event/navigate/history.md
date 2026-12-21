# pushState & replaceState

Setting the `navigate-method` attribute to `pushState` selects History API
navigation, adding a new entry to the browser's session history without
triggering a full page navigation.

`replaceState` does the same, but with the replacement of the current history
entry instead of the addition of a new one.

The current document remains loaded, allowing its content to be updated in
response to the `navigate` event.

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Server
<Playground snippet="navigate/history/[page].mts" v-model="html" />
:::
::: tab App
<Browser
  href="https://www.example.com/navigate/history/a/"
  ext="mts"
  :sources="[html]"
/>
:::
::::
