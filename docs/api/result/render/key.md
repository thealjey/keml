# key

This attribute serves the same function as it does in frameworks such as
ReactJS: it is a hint to the DOM patcher that helps it distinguish between
otherwise similar-looking elements. In KEML, however, it is less restrictive and
is never strictly required.

There is no such thing as a free lunch, though. Everything a computer does has
some cost associated with it - some costs are just more desirable than others.

`key` is also not a silver bullet or a general performance optimization
applicable in every situation.

Rules of thumb:

- Use it only for same-tag siblings that can be reordered, inserted, or removed.
- Do not use it to represent text or attribute differences.
- Treat it as stable identity, not as data.

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="render/key.html" v-model="html" />
:::
::: tab Server
<Playground snippet="render/key.mts" />
:::
::: tab App class="pa3"
<div v-html="html"></div>
:::
::::
