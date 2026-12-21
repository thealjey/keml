# value

The `value` state is `true` if an element's value is truthy, and `false`
otherwise.


::: tip
Custom elements (e.g. Web Components) can participate:

- Expose a `value`, `checked`, `src`, or `files` property.
- Optionally expose a `type` property (`checkbox`, `radio`, `file`, or `image`)
  to explicitly select how their value is resolved.
- Without `type`, KEML falls back to detecting `checked`, `files` or `src`, then
  uses `value`.
- Dispatch `input`, `change`, or `reset` events as appropriate.
:::


<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="state/value.html" v-model="html" />
:::
::: tab App class="pa3"
<div v-html="html"></div>
:::
::::
