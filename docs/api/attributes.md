# Attributes

| Name                                                     | Applied With                     | Description                                                        |
| -------------------------------------------------------- | -------------------------------- | ------------------------------------------------------------------ |
| `abort`                                                  | `fetch`                          | abort all pending requests                                         |
| `accept`                                                 | \*                               | accepted MIME types and file extensions for file selection and DnD |
| `action`, `data`, `get`, `href`, `src`                   | `fetch` / `sse`                  | endpoint override                                                  |
| `allow:<event>`                                          | `on:<event>`                     | do not call preventDefault                                         |
| `behavior`                                               | `scroll`                         | scroll animation                                                   |
| `broadcast`                                              | `failure` / `success` / `result` | send results across browser tabs                                   |
| `cache`                                                  | `fetch`                          | config option of the fetch global function                         |
| `cancel`                                                 | `debounce` / `throttle`          | event action input channel for clearing timeouts                   |
| `credentials`                                            | `fetch` / `sse`                  | config option of the fetch global function                         |
| `debounce`                                               | `fetch`                          | debounce the `fetch` feature                                       |
| `delete`, `patch`, `post`, `put`, `query`                | `fetch` / `sse`                  | endpoint and method override                                       |
| `drag-image`                                             | \*                               | drag preview element ID                                            |
| `drag-image-x`                                           | `drag-image`                     | drag preview image horizontal offset                               |
| `drag-image-y`                                           | `drag-image`                     | drag preview image vertical offset                                 |
| `draggable`                                              | \*                               | enables or disables dragging                                       |
| `dropzone`                                               | \*                               | defines a drop target and its drop effect                          |
| `effect-allowed`                                         | \*                               | allowed effects for the drag operation                             |
| `event:<event>`                                          | `on:<event>`                     | block an event action output channel                               |
| `failure`                                                | `fetch`                          | result action output channel                                       |
| `fetch`                                                  | \*                               | event action input channel for sending requests                    |
| `h-<header>`                                             | `fetch`                          | request header                                                     |
| `if:dragging`, `if:intersects`, `if:invalid`, `if:value` | \*                               | state action output channel                                        |
| `if:dropping`                                            | `dropzone`                       | state action output channel                                        |
| `if:failure`, `if:loading`, `if:timeout`                 | `fetch`                          | state action output channel                                        |
| `if`                                                     | \*                               | state action input channel                                         |
| `integrity`                                              | `fetch`                          | config option of the fetch global function                         |
| `keepalive`                                              | `fetch`                          | config option of the fetch global function                         |
| `key`                                                    | \*                               | element identification for the DOM patcher                         |
| `left`                                                   | `scroll`                         | scroll horizontal offset                                           |
| `link:<attribute>`                                       | \*                               | reference action input channel                                     |
| `log`                                                    | \*                               | enables logging                                                    |
| `measure`                                                | `ref:width` / `ref:height`       | measurement method                                                 |
| `method`                                                 | `fetch`                          | method override                                                    |
| `mode`                                                   | `fetch`                          | config option of the fetch global function                         |
| `multiplex`                                              | `fetch`                          | controls concurrent request handling                               |
| `navigate-method`                                        | `navigate`                       | controls what type of navigation to perform                        |
| `navigate`                                               | \*                               | event action input channel for navigation                          |
| `on:<event>`                                             | \*                               | event action output channel                                        |
| `once`                                                   | `fetch`                          | `fetch` removed after first use                                    |
| `position`                                               | `render`                         | render position                                                    |
| `priority`                                               | `fetch`                          | config option of the fetch global function                         |
| `redirect`                                               | `fetch`                          | config option of the fetch global function                         |
| `ref:<attribute>`                                        | \*                               | reference action output channel                                    |
| `referrer-policy`                                        | `fetch`                          | config option of the fetch global function                         |
| `referrer`                                               | `fetch`                          | config option of the fetch global function                         |
| `relative`                                               | `scroll`                         | use relative scroll offsets                                        |
| `render`                                                 | \*                               | result action input channel                                        |
| `reset`                                                  | \*                               | event action input channel for resetting elements                  |
| `result`                                                 | `fetch` / `sse`                  | result action output channel                                       |
| `scroll`                                                 | \*                               | event action input channel for scrolling elements                  |
| `select`                                                 | `render`                         | XPath expression selecting what to render from a result            |
| `sse`                                                    | \*                               | SSE event type                                                     |
| `success`                                                | `fetch` / `sse`                  | result action output channel                                       |
| `throttle`                                               | `fetch`                          | throttle the `fetch` feature                                       |
| `timeout`                                                | `fetch`                          | request timeout                                                    |
| `top`                                                    | `scroll`                         | scroll vertical offset                                             |
| `transition`                                             | `render`                         | enables view transitions                                           |
| `x-<attribute>`                                          | `if`                             | state condition reactive switch                                    |
