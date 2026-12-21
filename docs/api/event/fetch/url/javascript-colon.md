# javascript:*

The blank resolver is built-in, but you can define as many of your own as you
like.

HATEOAS gives us simple, predictable maintainability and a single source of
truth for the application's underlying data.

That's a huge asset that we clearly do not want to give up.

Some endpoints genuinely do not rely on any of our application's underlying
data, though. They're simple deciders that can deduce everything about their
response based on the incoming request alone.

Paying for network round-trips on such endpoints is pure overhead with no
upside. We just do it because everything is done that way in a server-driven
application.

Supposedly.

Or is it? Does it have to be?

Of course not :D

::: info
Yes, this does mean that we can even write fully network-detached apps that are
still completely server-driven and follow the single source of truth principle,
with the source of truth residing in the browser instead of on a remote server.
:::

It is as easy as 1, 2 (no, there is no 3, lol):

1. define a global function that conforms to the Resolver type
1. send requests to it as if it were a server endpoint, because it actually is
1. Bob's your uncle (oops, I lied)

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="local/resolver.html" v-model="html" />
:::
::: tab Server
<Playground snippet="local/resolver.mts" />
:::
::: tab App class="pa3"
<div v-html="html"></div>
:::
::::
