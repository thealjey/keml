# Result Actions

Result actions can be defined on any network-capable element with the following
patterns:

* `success="hello KEML"` - the server responded with a successful status code,
  and no other errors were identified
* `failure="hello KEML"` - the server responded with an unsuccessful status
  code, or some other error occurred
* `result="hello KEML"` - catch-all, regardless of success or failure

This reads like the following:

- define `hello` and `KEML` as actions of type `result`
- assign them to their respective output channels

---

Result actions can then be used with the following pattern:

`<feature>="hello"`

This reads like the following:

- assign the `hello` action of type `result` to the input channel of `<feature>`

This does not imply any work by itself - each individual feature will
decide what to do with the input.
