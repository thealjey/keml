# Migration v3 -> v4

First, the mandatory PSA:

* if you are here for the first time, skip this page and go explore the API
  pages instead
* if you have an application using v3 and its feature set already does
  everything that you need, don't feel like you have to transition right away or
  at all, but do stick around to find out what's new

## Why the change

KEML is too ambitious for its own good, its feature wish list started pushing
against its own architectural hard ceiling.

A number of inconsistencies in the API were discovered.

And the very definition of "server-driven architecture" was redefined and
expanded.

## Server-driven architecture

The biggest change is the above mentioned redefinition of "server-driven
architecture". v4 leans much more heavily into web standards such as `Request`
and `Response`.

It defines a server endpoint as a function with the following type signature:

```ts
type Resolver = (req: Request) => Response | Promise<Response>;
```

Where that function resides is irrelevant, whether it is on a remote server or
locally in the browser, doing things that genuinely do not require a network
roundtrip simply because it doesn't need any information not already available
in the browser.

If your application is "driven" by server endpoints, then it is a
"server-driven" application, according to this new definition, irrespective of
their physical location.

Don't confuse this with having to write all your server-side code in JavaScript
now, just to follow that type signature exactly. Simply by being able to process
HTTP requests and produce HTTP responses, all of your server endpoints already
do.

## Local resolvers

You can create local functions that act as server endpoints. They are completely
interchangeable and indistinguishable from their remote counterparts.

All you need to do is to create a global function that conforms to the above
type signature and then reference it as an endpoint in HTML:

```ts
globalThis["myLocalEndpoint"] = (req: Request) =>
  new Response(`
<title>
  Hello KEML
</title>
`);
```

```html
<button
  href="javascript:myLocalEndpoint"
  ...
>
  send
</button>
```

## Selective rendering

When a browser parses an HTML string and constructs a `Document` object out of
it, it will always create a full document structure, including the `<head>` and
`<body>` tags, even if the original string did not contain them (KEML calls this
document a "result").

Most of the elements your endpoints produce will be placed under `<body>`, but
sometimes the browser may move things around in a way that isn't really under
our control.

v3 always read from `<body>` when rendering. All elements that rendered the same
result would end up displaying the exact same output. All you could control was
the `position` attribute.

v4 also defaults to reading from `<body>`, but now you can customize which parts
of the result you actually want to render using an
[XPath](https://www.w3schools.com/xml/xpath_syntax.asp) expression.

Now different elements can freely render different parts of the same result onto
themselves:

```html
<button
  href="javascript:myLocalEndpoint"
  result="newTitleTag"
  ...
>
  send
</button>

<!--
  We know that the title tag will be placed into head.
  Which means that we can render the title tag and not just its contents easily.
-->
<title
  render="newTitleTag"
  position="replaceWith"
  select="//head/title"
  ...
>
  Hello World
</title>
```

## Result actions, events and states

<table class="tc">
  <thead>
    <tr>
      <th class="tc">attribute</th>
      <th class="tc">event</th>
      <th class="tc">state</th>
      <th class="tc">attribute</th>
      <th class="tc">event</th>
      <th class="tc">state</th>
    </tr>
    <tr>
      <th colspan="3" class="tc">v3</th>
      <th colspan="3" class="tc">v4</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>error</td>
      <td>failure</td>
      <td>error</td>
      <td>failure</td>
      <td>failure</td>
      <td>failure</td>
    </tr>
    <tr>
      <td>timeout</td>
      <td>timeout</td>
      <td>timeout</td>
      <td>timeout</td>
      <td>timeout</td>
      <td>timeout</td>
    </tr>
    <tr>
      <td>result</td>
      <td>result</td>
      <td>n.a.</td>
      <td>success</td>
      <td>success</td>
      <td>n.a.</td>
    </tr>
    <tr>
      <td>-</td>
      <td>-</td>
      <td>n.a.</td>
      <td>result</td>
      <td>result</td>
      <td>n.a.</td>
    </tr>
  </tbody>
</table>

The table should speak for itself:

There was a discrepancy between the naming of the `error` attribute and the
`failure` event. Additionally, `result` meant `success`, and there was no
catch-all attribute or event that would let you handle either outcome, which is
the purpose of `result` now.

## Navigation

<table class="tc">
  <thead>
    <tr>
      <th class="tc">attribute</th>
      <th class="tc">event</th>
      <th class="tc">attribute</th>
      <th class="tc">event</th>
    </tr>
    <tr>
      <th colspan="2" class="tc">v3</th>
      <th colspan="2" class="tc">v4</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>on + redirect</td>
      <td>navigate</td>
      <td>navigate</td>
      <td>navigate</td>
    </tr>
    <tr>
      <td>redirect</td>
      <td>n.a.</td>
      <td>navigate-method</td>
      <td>n.a.</td>
    </tr>
  </tbody>
</table>

The old `on` attribute, which handled both network requests and redirects
depending on the presence of a `redirect` attribute, has been removed.

Those are separate responsibilities and are handled by separate attributes now.

The new `navigate` attribute is an event action input channel that only handles
browser navigation.

The value of the `navigate-method` attribute defaults to `assign`, following the
same default behavior as browser navigation.

Before:

```html
<a
  href="/some-path"
  on:click="someActionName"
  on="someActionName"
  redirect="assign"
>
  Go to some path
</a>
```

After:

```html
<a
  href="/some-path"
  on:click="someActionName"
  navigate="someActionName"
>
  Go to some path
</a>
```

## Streaming

All requests now support streaming, with no extra configuration required, using
the same response-delimiting comment as before.

So, the `stream` attribute was simply removed.

There are no artificial limitations or stipulations saying "this and that is not
applicable when streaming is enabled", imposed solely by technical limitations.

## New endpoint attributes

| Attribute | Default HTTP method |
| :-------: | :-----------------: |
| data      | GET                 |
| patch     | PATCH               |
| query     | QUERY               |

These are additions to the existing set of endpoint attributes.

## Request

The concept of a `Request` is now separate from any work or network calls. It's
just an object that exists.

Nothing changes externally, though, apart from the selection of attributes that
we have available.

Previously, we've only had the two: `credentials` (which was a boolean
attribute) and `timeout`.

Now, `timeout` has changed its scope (explained further down in the page), and
the rest follow the native
[RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/RequestInit)
type: `cache`, `credentials`, `integrity`, `keepalive` (a boolean, so only the
presence matters), `mode`, `priority`, `redirect`, `referrer` and
`referrer-policy`.

## fetch

This attribute replaces `on`, except it does not do redirects anymore.

Its job is constructing a `Request` object, selecting the appropriate `Resolver`
and obtaining the `Response`.

## cancel

This is simply a renamed version of `clear-timeout`; otherwise, it is completely
identical.

## multiplex

This is simply a renamed version of `request-mode`; otherwise, it is completely
identical.

## abort

Input channel for event actions that allows manually aborting all currently
pending `fetch` jobs.

```html
<button
  on:click="sendForm"
>
  send
</button>

<button
  on:click="abortForm"
>
  give up
</button>

<form
  fetch="sendForm"
  abort="abortForm"
  action="/takes-forever"
  ...
>
  ...
</form>
```

## timeout

Timeouts in v4 only apply to the initial resolution of a request. Once a
resolver returns a `Response`, the timeout is cleared, and its body can be
consumed for as long as necessary.

This is particularly important for streaming responses, which may intentionally
remain open indefinitely. The client has no reliable way of knowing whether a
stream is taking too long or simply hasn't finished yet.

Rather than imposing an arbitrary deadline on the entire response, v4 gives the
server control over its lifetime. The client only decides how long it is willing
to wait for the initial response.

## event: modifier

The basic use case and naming of this attribute remain unchanged.

What changes is the format of the value. No longer is there a custom syntax that
lets you compare an object to a specification that you write.

Instead, the attribute now accepts a practically arbitrary JavaScript expression
that runs in the context of the event object.

Almost all syntax is allowed with the exception of assignments and function
calls.

Before:

```html
<input
  on:keydown="submitEventModifier"
  event:keydown="key = Enter, ctrlKey"
>
```

After:

```html
<input
  on:keydown="submitEventModifier"
  event:keydown="key == 'Enter' && ctrlKey"
>
```

## Intersection events

The semantics of `reveal` and `conceal` have been corrected.

- `reveal` fires when an element is intersecting, including on its initial
  observation if it is already visible.
- `conceal` fires when an element stops intersecting. It is no longer fired on
  initial observation when the element has never been visible.

If your application relied on the initial `conceal` event to initialize hidden
elements, that logic will need to be adjusted.

## log

The log attribute works the same as before, but the diagnostics it produces now
cover more situations:

* the event modifier exists (same as before)
* URL error (same as before)
* local resolver not found
* resolver error - unable to obtain a `Response` for some reason
* selecting from a result using an XPath expression
