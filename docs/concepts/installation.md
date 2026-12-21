# Installation

No setup or configuration is required. There is no programmatic API or
JavaScript exports.

First, install the
[official KEML extension](https://marketplace.visualstudio.com/items?itemName=eugene-kuzmenko.keml-vscode)
from the VS Code Marketplace if you haven't already.

Then, simply include the library via CDN in your HTML:

```html
<script src="https://unpkg.com/keml@4"></script>
```

Alternatively, if you prefer to manage dependencies locally or bundle KEML with
your project, install it using npm:

```bash
npm install keml@4
```

The compiled bundle, `keml.js`, will be available at the root of the installed
package.

KEML follows semver religiously. If you use a particular major version, you can
be certain that, even though you might suddenly get new features and bug fixes
available to you, none of your markup will ever need to change or be
invalidated.
