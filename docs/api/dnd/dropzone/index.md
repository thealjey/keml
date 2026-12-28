# dropzone

This attribute turns any element into a DnD dropzone.

It can be used as a boolean attribute without a value (preferred), or with a
value that corresponds to the native
[dropEffect](https://developer.mozilla.org/en-US/docs/Web/API/DataTransfer/dropEffect)
property:

* `copy` - A copy of the source item is made at the new location.
* `move` - An item is moved to a new location.
* `link` - A link is established to the source at the new location.
* `none` - The item may not be dropped.

::: tip
Prefer setting the value of [effect-allowed](../draggable/effect-allowed) over
giving this attribute a value.

The former adjusts the browser defaults, while the latter sets the value
imperatively, which goes against the very nature of HTML and only exists for
completeness.
:::

Dropzone elements have a [dropping](../../state/dropping) state and dispatch a
`dropcomplete` event at the end of a successful operation.

---

The sub-pages will show you how you can customize its behavior.
