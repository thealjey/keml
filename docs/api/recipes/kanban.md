# Kanban Board

This page replicates the same demo as the one shown on
[MDN](https://developer.mozilla.org/en-US/docs/Web/API/HTML_Drag_and_Drop_API/Kanban_board).

It uses practically the same markup and styles, down to the individual CSS class
names, but makes the whole thing declarative and server-driven.

At the end, I'll leave you with just one question: Which would you rather? 😀

---

Features:

* tasks can be moved between columns and reordered within them
* each dropzone automatically adjusts its height to match the draggable task
* both the dropzone and the draggable react to their respective states by
  changing their styling
* after a successful drop, changes are persisted on the server

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="recipe/kanban.html" v-model="html" />
:::
::: tab Styles
<Playground snippet="recipe/kanban.css" />
:::
::: tab Server
<Playground snippet="recipe/kanban.mts" />
:::
::: tab App
<div v-html="html"></div>
:::
::::
