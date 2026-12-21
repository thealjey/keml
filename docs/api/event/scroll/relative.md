# relative

This is a boolean attribute. When present, scrolling uses relative offsets
instead of an absolute position.

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="scroll/relative.html" v-model="html" />
:::
::: tab App
<div v-html="html"></div>
:::
::::
