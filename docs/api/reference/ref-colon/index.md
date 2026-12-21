# ref:*

As previously mentioned, `ref:<attribute>=""` attributes output reference
actions.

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
