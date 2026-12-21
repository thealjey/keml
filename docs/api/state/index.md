# State Actions

State actions can be defined on any element with the following pattern:

`if:<condition>="hello KEML"`

---

State actions can then be used with the following pattern:

`if="hello"`

This reads like the following:

- assign the `hello` action of type `state` to the input channel of `if`

---

The `if` attribute allows elements to switch between two possible configurations
of their attributes - one configuration for when a state condition is `true` and
another for when it is `false`.

Any attribute with a name starting with `x-` will trade places with its
unprefixed counterpart while the condition is `true`, and will be restored back
when it is `false`. If a counterpart does not exist, its non-existence will
also be restored.
