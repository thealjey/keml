# invalid

The `invalid` state is `true` if an element's value is invalid, and `false`
otherwise.

::: tip
For custom elements (e.g. Web Components) to participate, they must implement
the standard
[checkValidity](https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement/checkValidity)
method and notify the system of their value changes by emitting one or more of
the following event types: `change`, `input`, `reset`.
:::

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="state/invalid.html" v-model="html" />
:::
::: tab App class="pa3"
<div v-html="html"></div>
:::
::::
