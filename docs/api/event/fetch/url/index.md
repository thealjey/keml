# URL

This object allows you to decide what `Resolver` will be used for a request.

Through the use of a number of convenience attributes you ultimately configure
three things: an endpoint, a method and a timeout

## Endpoint

_Default value_: `""`

This is the primary way of selecting a resolver. It can be one of:

* `about:blank` - a no-op resolver that does no work, does not send any network
  requests and always produces a blank result
* `javascript:<function name>` - a global function identified by
  `<function name>`, that must conform to the [Resolver](../#resolver)
  type
* a string path for a remote server endpoint

Relative URLs are fully supported and trailing slashes are strictly enforced.

Automatic normalization:

- paths ending in a file extension → exactly zero trailing slashes
- paths without a file extension → exactly one trailing slash

Given the current URL:

```txt
https://www.example.com/some/path
```

| Configuration                | Result                                         |
| ---------------------------- | ---------------------------------------------- |
| _(empty)_                    | `https://www.example.com/some/path/`           |
| `list-todo` or `./list-todo` | `https://www.example.com/some/path/list-todo/` |
| `../list-todo`               | `https://www.example.com/some/list-todo/`      |
| `/list-todo`                 | `https://www.example.com/list-todo/`           |
| `/file.html`                 | `https://www.example.com/file.html`            |

## Method

_Default value_: `GET`

The HTTP method.

There are no restrictions on its value - it can be anything as long as your
server understands the verb and the format is allowed by the Fetch API
specification (don't worry about it 🫣).

Automatic normalization:

The value is automatically converted to all-uppercase, making it
case-insensitive.

## Timeout

_Default value_: `N.A.`

The maximum amount of time in milliseconds to wait for a resolver to respond
to a request.

Not the amount of time until the response fully concludes, as there is no time
limit on that, just the initial acknowledgement of the request.

This deliberately deviates from `XMLHttpRequest.timeout` and
`AbortSignal.timeout` because the timeout only applies to the initial handshake.
In a server-driven architecture, you can stop waiting for a response, but
shouldn't impose a time limit on the work that follows.

---

The sub-pages will outline the attributes that allow you to set it up.
