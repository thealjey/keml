# fetch

This is an input channel for event actions that handles the retrieval of
results from server resolvers, which includes but is not limited to sending
network requests.

All XHR requests include an `X-Requested-With` header set to `XMLHttpRequest`,
allowing the server to distinguish XHR requests from full page navigation when
needed.

KEML sets a permanent cookie named `tzo`, containing the browser's
[timezone offset](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getTimezoneOffset).
This happens after the first load of any page that includes the KEML runtime;
all subsequent requests will include this cookie.

The standard validation rules of HTML forms still apply.

::: tip
Custom elements (e.g. Web Components) can also be made validatable; all they
must do is implement the standard
[checkValidity](https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement/checkValidity)
method.
:::

`fetch` builds directly on a number of web-native classes such as:
[URL](https://developer.mozilla.org/en-US/docs/Web/API/URL),
[Headers](https://developer.mozilla.org/en-US/docs/Web/API/Headers),
[FormData](https://developer.mozilla.org/en-US/docs/Web/API/FormData),
[Request](https://developer.mozilla.org/en-US/docs/Web/API/Request) and
[Response](https://developer.mozilla.org/en-US/docs/Web/API/Response).

## Resolver

So, what is a resolver mentioned above?

To answer this question we first need to establish what is a server endpoint:
it's something that accepts HTTP requests and produces HTTP responses.

```ts
type Resolver = (req: Request) => Response | Promise<Response>;
```

A resolver is exactly that, but it is not constrained to or defined by its
physical location. It can be on a remote server, or it can be just a local
function.

This function, therefore, is a server endpoint, even if it lives entirely in
your browser.

And if your application is "driven" by server endpoints, then it is a
"server-driven" application, by definition.

## result

Even though this word may appear to be used interchangeably with response,
the two are not equal in meaning.

A response is a reply to a request, while a result can also arrive completely
unprompted, such as through SSE.

All responses are results, but not all results are responses.

---

The sub-pages will outline any additional attributes that can customize its
behavior.
