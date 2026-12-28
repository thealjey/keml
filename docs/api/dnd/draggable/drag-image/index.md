# drag-image

This attribute accepts the id of any element rendered on the page.
It can be hidden outside the viewport using negative absolute positioning,
but it still needs to be rendered. Setting `display: none` disables rendering.

The element with that id is supplied as the first argument to the native
[setDragImage](https://developer.mozilla.org/en-US/docs/Web/API/DataTransfer/setDragImage)
method and becomes the custom image used as drag feedback.
