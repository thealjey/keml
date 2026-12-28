# accept

The native
[accept attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/accept)
allows the draggable and the dropzone to establish compatibility with each
other.

Only once both sides agree on compatibility may the drop operation be accepted.
The operation is accepted if at least one pair of `accept` attributes is in
agreement.

The `accept` attribute may be applied to the dropzone element itself as well as
any of its children. It marks the specific destinations for data transferred
from the draggable.

Since DnD only supports two basic data types - `file` and `string`, file inputs
communicate through their selected files and everything else through the `value`
attribute.

The dropzone's `accept` attribute can be a fully qualified MIME type, a wildcard
MIME type in the format `<scope>/*` (where `<scope>` can be any string), a file
extension with a leading dot, or a comma-separated list of any of the above.

Each source element with an `accept` attribute may match only one destination
element with an `accept` attribute. If it matches more than one, compatibility
is ambiguous and the drop is rejected.

::: tip
Try adding a `log` attribute to the dropzone to see the result of a
compatibility check with a draggable that enters it.
:::
