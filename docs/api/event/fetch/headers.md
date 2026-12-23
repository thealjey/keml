# Headers

This object lets you attach HTTP headers to requests.

An attribute like `h-<header name>="<header value>"` sets a header.

::: info
This object always attaches an extra implicit `X-Requested-With` header set to
`XMLHttpRequest`, allowing the server to distinguish XHR requests from full page
navigation when needed.
:::

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="request/headers.html" v-model="html" />
:::
::: tab Server
<Playground snippet="request/headers.mts" />
:::
::: tab App class="pa3"
<div v-html="html"></div>
:::
::::
