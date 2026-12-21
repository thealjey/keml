# Reference Actions

Reference actions can be defined on any element with the following pattern:

`ref:<attribute>="hello KEML"`

---

Reference actions can then be used with the following pattern:

`link:<attribute>="hello"`

This reads like the following:

- assign the `hello` action of type `reference` to the input channel of
  `link:<attribute>`

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="reference/color.html" v-model="html" />
:::
::: tab App class="pa3"
<div v-html="html"></div>
:::
::::
