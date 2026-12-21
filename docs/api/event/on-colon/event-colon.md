# event:* modifier

The output channel of event actions can be conditionally blocked by an `event:`
modifier.

`event:<event>="<expression>"`

The attribute accepts a practically arbitrary JavaScript expression that is
evaluated in the context of an event object.

If the expression does not evaluate to a truthy value, no actions will be 
produced.

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="event/modifier.html" v-model="html" />
:::
::: tab Server
<Playground snippet="event/modifier.mts" />
:::
::: tab App class="pa3"
<div v-html="html"></div>
:::
::::
