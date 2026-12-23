# Three views: Input, properties

Every property of the API tables of the page: the example in which it was seen and used in the check by eye (`Seen in`, the
slugs of the examples), or `not visual` with the reason in `Note`. A suggestion of the script ends with `?`:
look at the example, then remove the `?`. A property that changes what is seen and has no example is a reason to
add one to the page. The rows are kept by `scripts/three-views.mjs`.

| Property | Table | Seen in | Note |
| --- | --- | --- | --- |
| `value` | api | `basic`, `controlled` |  |
| `type` | api | `labels`, `native` | kind: other; a name of a native type, not a text |
| `disabled` | api | `disabled` |  |
| `readonly` | api | `disabled` |  |
| `size` | api | `sizes` |  |
| `variant` | api | `variants` |  |
| `status` | api | `status` |  |
| `prefix` | api | `affixes` |  |
| `suffix` | api | `affixes` |  |
| `addonBefore` | api | `addons` |  |
| `addonAfter` | api | `addons` |  |
| `allowClear` | api | `clear` |  |
| `showCount` | api | `count` |  |
| `count` | api | `count-config` |  |
| `maxlength` | api | `count` |  |
| `onchange` | api | not visual | a callback, its calls are read by the unit tests |
| `onpressenter` | api | not visual | a callback, its calls are read by the unit tests |
| `onclear` | api | not visual | a callback, its calls are read by the unit tests |
| `classNames` | api | `semantic` |  |
| `styles` | api | `semantic` |  |
| `class` | api | not visual | an own class of the application, seen on the root of `semantic` |
| `style` | api | not visual | an own style of the application, seen on the root of `semantic` |
| `native attributes` | api | not visual | passed on to the native element, seen in `native` and `labels` |
| `value` | otp | `otp` |  |
| `length` | otp | `otp` |  |
| `mask` | otp | `otp-options` |  |
| `formatter` | otp | `otp-options` |  |
| `separator` | otp | `otp-options` |  |
| `disabled` | otp | `otp-options` |  |
| `size` | otp | `otp-options` |  |
| `variant` | otp | `otp-options` |  |
| `status` | otp | `otp-options` |  |
| `autocomplete` | otp | not visual | an attribute for the browser, nothing is drawn by it |
| `onchange` | otp | not visual | a callback, its calls are read by the unit tests |
| `oninput` | otp | not visual | a callback, its calls are read by the unit tests |
| `classNames` | otp | `semantic` |  |
| `styles` | otp | `semantic` |  |
| `class` | otp | not visual | an own class of the application, seen on the root of `semantic` |
| `style` | otp | not visual | an own style of the application, seen on the root of `semantic` |
| `native attributes` | otp | not visual | passed on to the native element, seen in `native` and `labels` |
| `visible` | password | `password` |  |
| `visibilityToggle` | password | `password` |  |
| `onvisiblechange` | password | not visual | a callback, its calls are read by the unit tests |
| `iconRender` | password | `password` |  |
| `enterButton` | search | `search` |  |
| `loading` | search | `search` |  |
| `onsearch` | search | not visual | a callback, its calls are read by the unit tests |
| `searchIcon` | search | `search` |  |
| `classNames` | search | `semantic` |  |
| `styles` | search | `semantic` |  |
| `class / style` | search | not visual | passed on to the root, seen in `semantic` |
| `value` | textArea | `textarea` |  |
| `disabled` | textArea | `textarea` |  |
| `readonly` | textArea | `textarea` |  |
| `size` | textArea | `textarea` |  |
| `variant` | textArea | `textarea` |  |
| `status` | textArea | `textarea` |  |
| `allowClear` | textArea | `textarea` |  |
| `showCount` | textArea | `textarea` |  |
| `count` | textArea | `textarea` |  |
| `maxlength` | textArea | `textarea` |  |
| `autoSize` | textArea | `autosize` |  |
| `onchange` | textArea | not visual | a callback, its calls are read by the unit tests |
| `onpressenter` | textArea | not visual | a callback, its calls are read by the unit tests |
| `onclear` | textArea | not visual | a callback, its calls are read by the unit tests |
| `classNames` | textArea | `semantic` |  |
| `styles` | textArea | `semantic` |  |
| `class` | textArea | not visual | an own class of the application, seen on the root of `semantic` |
| `style` | textArea | not visual | an own style of the application, seen on the root of `semantic` |
| `native attributes` | textArea | not visual | passed on to the native element, seen in `native` and `labels` |
