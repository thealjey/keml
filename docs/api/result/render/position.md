# position

_Default_: `replaceChildren`

This attribute controls how the server result is applied to the element.

It can be set to one of the following values:

- `replaceChildren`
- `replaceWith`
- `before`
- `after`
- `prepend`
- `append`

All of these are logically equivalent to the DOM methods with the same names,
even if mechanically not identical.

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="render/position.html" v-model="html" />
:::
::: tab Server
<Playground snippet="render/position.mts" />
:::
::: tab App class="pa3"
<div v-html="html"></div>
:::
::::
