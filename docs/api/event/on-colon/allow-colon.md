# allow:* modifier

The browser's native `Event` class provides a `preventDefault()` method, which
can be called to prevent the browser's default handling of an event.

KEML calls this method by default before outputting an event action, since the
action is intended to take the place of the browser's normal event processing.

You can allow the browser's default handling to take place alongside the event
action by using an `allow:*` attribute.

`allow:<event>`

It's a boolean attribute, so it does not take a value and only its presence
determines its value.

This is an uncommon use case, which is why preventing the default behavior is
the default (pardon the tautology).

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="allow.html" v-model="html" />
:::
::: tab App class="pa3"
<div v-html="html"></div>
:::
::::
