# log

Sometimes, the information available statically, just by reading the HTML, may
not be enough, and you may need to peek at the runtime value of an important
variable.

With a well-designed API, such situations should be rare. But the real world is
messy, and they cannot be avoided entirely.

This is where the dedicated `log` attribute comes in.

Most of the time, it does nothing and is generally harmless to add, even to
every single element. However, it is still a debugging flag and, from a purely
aesthetic point of view, should not be left enabled in production.

All it ever does is log information to the JavaScript console that the element
deems important at a particular moment in time.

* `event:` modifier invoked
* URL error
* local resolver not found
* resolver error - unable to obtain a `Response` for some reason
* XPath expression invoked
* etc, the list may not be exhaustive

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Server
<Playground snippet="log.html" v-model="html" />
:::
::: tab App
<Browser href="https://www.example.com/log/" :sources="[html]" console />
:::
::::
