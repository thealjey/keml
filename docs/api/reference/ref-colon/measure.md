# measure

_Default_: `borderBoxSize`

There are four possible measurement sources for the `width` and `height`
attributes, selected using `measure`.

`measure` is therefore only meaningful if either `ref:width` or `ref:height`
is also present.

The possible values are:

- [borderBoxSize](https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserverEntry/borderBoxSize)
- [contentBoxSize](https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserverEntry/contentBoxSize)
- [devicePixelContentBoxSize](https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserverEntry/devicePixelContentBoxSize)
- [contentRect](https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserverEntry/contentRect)
