# multiplex

_Default_: `parallel`

The `multiplex` attribute controls how requests and their results are handled
when an element sends multiple requests before the previous ones have concluded.

Supported options:

- `parallel` - all requests are permitted, and results are processed in the
  order they are received from the server
- `replace` - when a new request is made, all currently pending requests are
  cancelled first
- `ignore` - if there are pending requests, skip this one
- `queue` - like with `parallel`, all requests are sent immediately, but
  results are processed in the same order as the requests were sent, rather
  than in the order the results arrived

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="multiplex/client.html" v-model="html" />
:::
::: tab Clear Server
<Playground snippet="multiplex/clear.mts" />
:::
::: tab Log Server
<Playground snippet="multiplex/log.mts" />
:::
::: tab App class="pa3"
<div v-html="html"></div>
:::
::::
