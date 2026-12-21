# behavior

<div class="warning custom-block reduced-motion-warning">
  <p class="custom-block-title custom-block-title-default">WARNING</p>
  <p>Smooth scrolling is disabled because of your system’s motion settings.</p>
  <p>You can enable it here:</p>
  <ul>
    <li><strong>Windows</strong>: Settings → Accessibility → Visual effects → Animation effects</li>
    <li><strong>macOS</strong>: System Settings → Accessibility → Display → Reduce motion</li>
    <li><strong>iOS</strong>: Settings → Accessibility → Motion → Reduce Motion</li>
    <li><strong>Android</strong>: Settings → System → Accessibility → Remove animations</li>
    <li><strong>Firefox</strong>: <code>about:config</code> -&gt; add <code>ui.prefersReducedMotion</code> (number) and set it to <code>0</code> or <code>1</code>. This overrides the system setting.</li>
  </ul>
</div>

Specifies whether the scrolling should animate smoothly (`smooth`), happen
instantly in a single jump (`instant`), or let the browser choose
(`auto`, default).

<script setup>
  import { ref } from "vue";

  const html = ref("");
</script>

:::: tabs
::: tab Client
<Playground snippet="scroll/behavior.html" v-model="html" />
:::
::: tab App
<div v-html="html"></div>
:::
::::
