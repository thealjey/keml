# Drag and Drop

If you've ever thought that DnD is hard, you are definitely not imagining
things.

But, why is that? Is it because of how the API works, or is it inherent to the
problem space?

I'd argue that it is neither. Instead, something is simply missing that would
bridge the low-level API and our markup.

First, let's take a look at what our options are without KEML.

## Native DnD

The
[native API](https://developer.mozilla.org/en-US/docs/Web/API/HTML_Drag_and_Drop_API)
carries the full range of capabilities, but:

* it has a lot of moving parts, each one with its own specifics and gotchas
* it is very error-prone, not because it's doing something wrong, but because it
  leaves a lot of room for you to do something wrong
* most solutions that we build with it end up being bespoke, making them hard to
  customize or reuse - you're always starting from scratch

## DnD Libraries

You can also use one of the myriad of DnD libraries out there, but:

* they introduce yet another thing that you have to learn
* they inevitably impose their own abstractions and interaction models, which
  may not fit what you're trying to build

---

The sub-pages will show you how to connect the native JavaScript DnD API to
HTML's own, almost entirely native DnD features, and that will be our third and
final option 😉.

You can also check out the [demo app](../recipes/kanban).
