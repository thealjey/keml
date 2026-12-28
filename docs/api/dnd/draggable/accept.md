# accept

The native
[accept attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/accept)
allows the draggable and the dropzone to establish compatibility with each
other.

Only once both sides agree on compatibility may the drop operation be accepted.
The operation is accepted if at least one pair of `accept` attributes is in
agreement.

The `accept` attribute may be applied to the draggable element itself as well
as any of its children. It marks the specific sources of data that the dropzone
will read from.

Since DnD only supports two basic data types - `file` and `string`, file inputs
communicate through their selected files and everything else through the `value`
attribute.

Since the draggable side provides concrete data, its `accept` attribute value
must be a fully qualified MIME type. Wildcards and file extensions, as well as
a list of comma-separated values are disallowed.

No two elements on the draggable side may have the same `accept` value, but the
attribute does permit arbitrary strings.

With natively draggable elements, like images, links, text, or files dragged
from the file system, their `accept` values are implicit and provided by either
the browser or the operating system.
