# Parent Handler

KEML does not interfere with normal browser event bubbling. This is not
bubbling, but simple parent lookup.

KEML also does not propagate element attribute configuration down to their
children. This does not change anything about the fact that elements do not know
about each other.

`on:*` does not have to be set directly on the event emitting element; it can
also be on any of its parents.

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="parent/handler.html" v-model="html" />
:::
::: tab Server
<Playground snippet="parent/handler.mts" />
:::
::: tab App class="pa3"
<div v-html="html"></div>
:::
::::
