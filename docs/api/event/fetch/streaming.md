# Streaming

::: tip
Use SSE when you want to send results to all subscribed clients, and use
streaming when you want to send the same kind of results in response to a single
request from a specific client.
:::

Streaming is not a feature that you need to enable. It is something that every
`Response` object supports natively.

What KEML gives you is a standard way to easily split the stream into multiple
renderable results.

This is made possible by a special delimiting HTML comment convention:
`<!-- KEML -->`. Each distinct portion of HTML you send must be separated by
this delimiter. You must ensure that the text between two delimiting comments is
a valid, complete, and parsable HTML fragment. The comment is case- and
whitespace-insensitive.

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="stream/poem.html" v-model="html" />
:::
::: tab Server
<Playground snippet="stream/poem.mts" />
:::
::: tab App class="pa3"
<div v-html="html"></div>
:::
::::
