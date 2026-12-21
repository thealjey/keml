# reset

This is an input channel for event actions that restores the element's default
value.

::: tip
Custom elements (e.g. Web Components) can also be made resettable; all they
must do is implement the standard
[reset](https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement/reset)
method.
:::

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="reset.html" v-model="html" />
:::
::: tab App class="pa3"
<div v-html="html"></div>
:::
::::
