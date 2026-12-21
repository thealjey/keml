# top

Specifies how much to scroll vertically.

Can be set to one of the following:

- a numeric pixel value
- `start` to scroll all the way to the top
- `center` to scroll to the middle
- `end` to scroll all the way to the bottom

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="scroll/top.html" v-model="html" />
:::
::: tab App
<div v-html="html"></div>
:::
::::
