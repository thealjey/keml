# FormData

This object collects form data, but it is not limited to forms.

Any element that has a `name` and a `value` attributes can contribute to form
data; forms and form controls are not special in this regard.

When the request method is `GET`, which cannot hold a request body, all
compatible values are automatically transferred to the `URL` query parameters.

---

The sub-pages will demonstrate it more in-depth.
