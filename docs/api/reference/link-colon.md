# link:*

This is an input channel for reference actions that establishes a link.

Conceptually, given:

```xml
<hello link:baz="ref1" />
```

we get something like: 

```cpp
hello.baz = *ref1;
```
