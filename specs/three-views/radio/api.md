# Three views: Radio, properties

Every property of the API tables of the page: the example in which it was seen and used in the check by eye (`Seen in`, the
slugs of the examples), or `not visual` with the reason in `Note`. A suggestion of the script ends with `?`:
look at the example, then remove the `?`. A property that changes what is seen and has no example is a reason to
add one to the page. The rows are kept by `scripts/three-views.mjs`.

| Property | Table | Seen in | Note |
| --- | --- | --- | --- |
| `checked` | api | `basic`, `disabled`, `controlled` |  |
| `disabled` | api | `disabled`, `options`, `button` |  |
| `value` | api | not visual | what the field sends in a form, draws nothing |
| `name` | api | not visual | the name of the field in a form, draws nothing |
| `children` | api | `labels` |  |
| `onchange` | api | not visual | a call to the application; what it is given is held by the tests |
| `classNames` | api | `semantic` |  |
| `styles` | api | `semantic` |  |
| `class` | api | not visual | a class of the application, put on the element |
| `style` | api | `semantic` |  |
| `title` | api | `options`, `labels` |  |
| `native attributes` | api | not visual | attributes of the element itself, given by the application |
| `checked` | button | `basic`, `disabled`, `controlled` |  |
| `disabled` | button | `disabled`, `options`, `button` |  |
| `value` | button | not visual | what the field sends in a form, draws nothing |
| `name` | button | not visual | the name of the field in a form, draws nothing |
| `children` | button | `labels` |  |
| `onchange` | button | not visual | a call to the application; what it is given is held by the tests |
| `classNames` | button | `semantic` |  |
| `styles` | button | `semantic` |  |
| `class` | button | not visual | a class of the application, put on the element |
| `style` | button | `semantic` |  |
| `title` | button | `options`, `labels` |  |
| `native attributes` | button | not visual | attributes of the element itself, given by the application |
| `value` | group | `disabled`, `group`, `options` |  |
| `options` | group | `disabled`, `options`, `button` |  |
| `optionType` | group | `button`, `size`, `layout` |  |
| `buttonStyle` | group | `button` |  |
| `size` | group | `options`, `size`, `native` |  |
| `orientation` | group | `layout` |  |
| `vertical` | group | `layout` |  |
| `block` | group | `layout` |  |
| `disabled` | group | `disabled`, `options`, `button` |  |
| `name` | group | not visual | the name of the field in a form, draws nothing |
| `children` | group | `labels` |  |
| `onchange` | group | not visual | a call to the application; what it is given is held by the tests |
| `classNames` | group | `semantic` |  |
| `styles` | group | `semantic` |  |
| `class` | group | not visual | a class of the application, put on the element |
| `style` | group | `semantic` |  |
| `native attributes` | group | not visual | attributes of the element itself, given by the application |
| `label` | option | `disabled`, `options`, `button` |  |
| `value` | option | `disabled`, `group`, `options` |  |
| `disabled` | option | `disabled`, `options`, `button` |  |
| `title` | option | `options`, `labels` |  |
| `id` | option | `options`, `labels` |  |
| `required` | option | `options`, `native` |  |
| `class` | option | not visual | a class of the application, put on the element |
| `style` | option | `semantic` |  |
| `onchange` | option | not visual | a call to the application; what it is given is held by the tests |
