# Rate Limiting

There are two attributes that allow you to rate limit resolver invocation.
They both take a number of milliseconds as input and schedule delayed work.
Where they differ is what happens when previously scheduled work hasn't yet
executed and you try to schedule it again.

1. `debounce` - cancel the previous work and schedule the new one, effectively
   extending the delay
1. `throttle` - do not schedule new work if the previous one has not yet run,
   effectively ensuring that the work happens at most once per interval

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="expensive/work.html" v-model="html" />
:::
::: tab Server
<Playground snippet="expensive/work.mts" />
:::
::: tab App class="pa3"
<div v-html="html"></div>
:::
::::
