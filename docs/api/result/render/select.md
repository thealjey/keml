# select

_Default_: `/html/body/node()`

A server result in KEML is represented by a native `Document` object.

The `Document` object is always complete, including the `<head>` and `<body>`
tags, even if neither was present in the original server response string.

The browser imposes certain unconditional rules on how this is done.

Most elements retain their exact structure and are placed inside of `<body>`,
but some elements, like the `<title>` or `<meta>` tags may be forcefully
relocated under `<head>`.

The `render` feature, therefore, defaults to reading from the most sensible
part, which is the children of the `<body>` tag.

This behavior can be customized using the `select` attribute, which accepts an
[XPath expression](https://www.w3schools.com/xml/xpath_syntax.asp).

::: info
If you're wondering why not the much more familiar, and objectively nicer, CSS
selectors instead.

It's simple - they only allow you to select elements, while an XPath can be used
to select anything at all.
:::

This also gives us a nice bonus feature - multiple elements are free to render
completely different parts of the same server result at their discretion.

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="render/select.html" v-model="html" />
:::
::: tab Server
<Playground snippet="render/select.mts" />
:::
::: tab App class="pa3"
<div v-html="html"></div>
:::
::::
