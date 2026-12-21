# Virtualization

What if you had to display a table with 300,000 rows?

Rendering all of them at once would be rather impractical. But you don't need
to. You only need to render the rows that are currently visible, while
preserving the full scrollable area.

Here's how to build a virtualized table using nothing but ordinary HTML elements
and a few simple attributes.

---

The dataset is chunked by 100 rows. Visible chunks are loaded, and invisible
chunks are unloaded automatically.

Furthermore, a chunk that briefly enters view and is immediately scrolled away
from may decide not to load itself. And, conversely, a chunk that you scroll
away from and immediately back again, may decide not to unload itself.

This approach does come with certain limitations, however. Browsers have a hard
limit on total scrollable layout height, beyond which layout calculations and
scroll positioning may start to break down (e.g. `17895697px` in Firefox).

That means this example supports (only 😜) around 350,000 rows as a practical
maximum at typical row heights.

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="recipe/virtualization/client.html" v-model="html" />
:::
::: tab Branches
<Playground snippet="recipe/virtualization/branches.mts" />
:::
::: tab Leaves
<Playground snippet="recipe/virtualization/leaves.mts" />
:::
::: tab Cleanup
<Playground snippet="recipe/virtualization/cleanup.mts" />
:::
::: tab App class="pa3"
<div v-html="html"></div>
:::
::::
