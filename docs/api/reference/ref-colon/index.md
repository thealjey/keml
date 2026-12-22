# ref:*

This is an output channel for reference actions that exposes references.

Conceptually, given:

```xml
<foo ref:bar="ref1" />
```

ref1 would be: 

```cpp
auto* ref1 = &foo.bar;
```

---

The sub-pages will outline any additional attributes that can customize their
behavior.
