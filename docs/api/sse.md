# SSE

::: tip
Persistent connections are subject to inherent limits across browser tabs on the
same domain when using HTTP/1.1.

KEML minimizes the number of connections when connecting to SSE streams, while
remaining spec compliant. But you are still advised to limit them as much as
possible.

Reuse the same endpoint for SSE communication and only change the event type.
:::

SSE, or
[Server-sent Events](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events),
is a standard web technology for receiving events from a server over a
long-lived connection.

The server can send updates whenever it has something to report. No polling, no
repeated requests.

But wait. Couldn't we do exactly the same thing with ordinary streaming `fetch`?

Absolutely! You could build the very same clock below using fetch. So what's
the catch?

Every fetching element gets its own dedicated connection and receives all
results from beginning to end (if any), every time.

SSE takes a different approach: connections are shared centrally, and
subscribers can receive only future results - there's no beginning.

A little more restrictive? Sure. Considerably cheaper when you have lots of
consumers? Also yes.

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
