# SSE

::: tip
Persistent connections are subject to inherent limits across browser tabs on the
same domain when using HTTP/1.1.

The good news is that you don't really need to worry about it. All `sse`
elements connecting to the same endpoint will automatically share a single
connection!
:::

SSE, or
[Server-sent Events](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events),
is a standard web technology for receiving events from a server over a
long-lived connection.

The server can send updates whenever it has something to report. No polling, no
repeated requests.

But wait. Couldn't we do exactly the same thing with ordinary streaming `fetch`?

Absolutely! You could build the very same clock below using fetch. Both
approaches allow the server to send updates whenever they're available.

The difference lies in what each approach assumes, and what those assumptions
allow.

With fetch, every element gets its own connection pool (yes, there could be more
than one), and receives all results from beginning to end (if any), every time.

With SSE, connections are managed centrally, and elements can only receive
future results (there is no beginning).

A little more restrictive? Sure. But if these restrictions fit your use case
and you want your server to continuously deliver new results to a large number
of elements, sharing connections does make a difference.

---

SSE is just as easy to use as ordinary fetch.

- The `sse` attribute specifies the event type to listen for, defaulting to
  `message`.
- It uses the same [URL](./event/fetch/url/) configuration as `fetch`.
- Result actions and events behave the same as with `fetch`, except there is no
  failure state.

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="sse/clock.html" v-model="html" />
:::
::: tab Server
<Playground snippet="sse/clock.mts" />
:::
::: tab App class="pa3"
<div v-html="html"></div>
:::
::::
