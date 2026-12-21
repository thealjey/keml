# Chart

How often have you had to use a charting library?

Did you ever wish you could customize its appearance as easily as just about any
vector image, by firing up a graphical editor real quick (or asking your UI
designer to do that 😅)?

Did you ever worry about the performance characteristics of SVG vs Canvas?

Did you ever have to give up on having a chart altogether because the amount of
data you had to visualize was just too big?

Well, I've got news for you 😁!

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="recipe/chart.html" v-model="html" />
:::
::: tab Server
<Playground snippet="recipe/chart.mts" />
:::
::: tab App class="pa3"
<div v-html="html"></div>
:::
::::
