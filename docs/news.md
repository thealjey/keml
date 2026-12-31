# News

## v4.2

Added:

- [broadcast](./api/result/broadcast)
- [render event](./api/event/index#keml-defined-events)

## v4.1

Added:

- [Drag and Drop](./api/dnd/)

## v4

Read the [migration guide](./api/migrate-v4.md) for the details.

Added:

- [javascript:](./api/event/fetch/url/javascript-colon)
- [select](./api/result/render/select)
- [success](./api/result/success)
- `data`, `patch` and `query` endpoint attributes
- [abort](./api/event/abort)

Breaking:

- [result](./api/result/)
- [fetch](./api/event/fetch/)
- [navigate](./api/event/navigate/)
- [streaming](./api/event/fetch/streaming)
- `timeout`, `cache`, `credentials`, `integrity`, `keepalive`, `mode`,
  `priority`, `redirect`, `referrer` and `referrer-policy`
- [cancel](./api/event/cancel)
- [multiplex](./api/event/fetch/multiplex)
- [event:](./api/event/on-colon/event-colon)
- `conceal` event

## v3.11

Added:

- [allow:](./api/event/on-colon/allow-colon) modifier

## v3.10

Added:

- The [event:](./api/event/on-colon/event-colon) modifier now supports nested
  value matching.

Docs:

- Added a [confirmation](./api/recipes/confirmation) example.

## v3.9

Added:

- [request-mode](./api/event/fetch/multiplex)
- [timeout](./api/event/fetch/url/timeout)
- timeout event
- [if:timeout](./api/state/timeout)

Fixed:

- Handling of network errors.
- The renderer not skipping the unresolved results.

## v3.8

Added:

- [clear-timeout](./api/event/cancel)
- [about:blank](./api/event/fetch/url/blank)
- [Virtualization Demo](./api/recipes/virtualization)

Fixed:

- URL resolution error handling
- URL trailing slash consistency
- Form URL serialization overwrites instead of appending

## v3.7

Added:

- [Streaming Responses](./api/event/fetch/streaming)

## v3.6

Added:

- [View Transition](./api/result/render/transition) support

## v3.5

Added:

- [reference action type](./api/reference/)
- `attr:<name>` event type

Fixed:

- premature cleanup when removing one of multiple `if:` attributes
- missing SSE reconfiguration when dependent attributes change

## v3.4

Added:

- `failure` and `discover` event types

Changed:

- unified internal attribute resolution
- `name` + `value` attribute pairs now work at any nesting level
- documentation rewrite

## v3.3

Added:

- [SSE](./api/sse)
- [scroll](./api/event/scroll/)
- [log](./api/log)

## VS Code Extension

KEML now has an
[official VS Code extension](https://marketplace.visualstudio.com/items?itemName=eugene-kuzmenko.keml-vscode).

## v3.2

Fixed:

- removed auto-install for python dependencies

## v3.1

Added:

- [parent handler](./api/event/on-colon/parent)

## v3

Added:

- automatic tracking for all DOM changes
- [event:](./api/event/on-colon/event-colon) modifier

Breaking:

- removed special actions
