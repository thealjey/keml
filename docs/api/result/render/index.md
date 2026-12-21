# render

This is an input channel for result actions that renders server results.

This attribute can appear on any number of elements. If they all take the same
result action, they will all render the same server result, unless further
customized with a `select`.

Rendering is always a granular operation, applying the smallest possible number
of DOM mutations. If the server result already matches the current state of the
DOM, no changes are applied at all.

---

The sub-pages will outline any additional attributes that can customize its
behavior.
