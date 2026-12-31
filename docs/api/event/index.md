# Event Actions

Event actions can be defined on any element with the following pattern:

`on:<event>="hello KEML"`

This is not an event handler in the traditional sense, because it does not imply
any work being done.

This reads like the following:

- define `hello` and `KEML` as actions of type `event`
- assign them to the output channel of `<event>`

---

Event actions can then be used with the following pattern:

`<feature>="hello"`

This reads like the following:

- assign the `hello` action of type `event` to the input channel of `<feature>`

Again, this does not imply any work by itself - each individual feature will
decide what to do with the input.

::: info
Both sides are declarations - KEML has no event or signal system.

It runs in an event-driven browser, but itself is purely declarative:
nothing is emitted or observed, and neither side is aware of the other.
:::

## Supported events

All event types are supported, regardless of their origin:

- native events
- events defined by KEML itself
- custom events emitted by other JavaScript on an element

## KEML-defined events

1. `reveal` - element enters the viewport
1. `conceal` - element leaves the viewport
1. `dropcomplete` - finished dropping a draggable into a compatible dropzone
1. `navigate` - History API transition
1. `timeout` - request times out
1. `failure` - unsuccessful server result or time out
1. `success` - successful server result
1. `result` - regardless of success or failure, the server produced some results
1. `render` - an element with a render attribute has rendered a result (be
   warned that if the render operation results in the element no longer
   existing, the event cannot occur)
1. `discover` - the element becomes known to the system (if the `on:discover`
   attribute is removed and then added back, the event will be emitted again)
1. `attr:<name>` - the attribute named `<name>` is added, removed, or changed
