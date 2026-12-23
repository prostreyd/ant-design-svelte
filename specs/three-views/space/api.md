# Three views: Space, properties

Every property of the API tables of the page: the example in which it was seen and used in the check by eye (`Seen in`, the
slugs of the examples), or `not visual` with the reason in `Note`. A suggestion of the script ends with `?`:
look at the example, then remove the `?`. A property that changes what is seen and has no example is a reason to
add one to the page. The rows are kept by `scripts/three-views.mjs`.

| Property | Table | Seen in | Note |
| --- | --- | --- | --- |
| `children` | addon | `addon` |  |
| `class / style` | addon | not visual | in no example; its scenarios draw it: `rest`, `v-addon-class-style`, `v-addon-class-style-live` |
| `native attributes` | addon | not visual | attributes of the element itself, given by the application |
| `orientation` | api | `compact-vertical` |  |
| `vertical` | api | `vertical`, `compact-vertical` |  |
| `size` | api | `vertical`, `size`, `separator` |  |
| `align` | api | `align` |  |
| `wrap` | api | `wrap` |  |
| `separator` | api | `separator`, `semantic` |  |
| `classNames` | api | `semantic` |  |
| `styles` | api | `semantic` |  |
| `children` | api | `basic`, `vertical`, `separator`, `compact` |  |
| `class / style` | api | not visual | in no example; its scenarios draw it: `rest`, `v-class-style`, `v-class-style-live`, `v-compact-class-style` |
| `native attributes` | api | not visual | attributes of the element itself, given by the application |
| `block` | compact | `vertical`, `compact`, `addon` |  |
| `orientation` | compact | `compact-vertical` |  |
| `vertical` | compact | `vertical`, `compact-vertical` |  |
| `size` | compact | `vertical`, `size`, `separator` |  |
| `children` | compact | `compact`, `nested` |  |
| `class / style` | compact | not visual | in no example; its scenarios draw it: `rest`, `v-compact-class-style`, `v-compact-class-style-live` |
| `native attributes` | compact | not visual | attributes of the element itself, given by the application |
| `children` | item | `vertical`, `separator` |  |
| `class / style` | item | not visual | in no example; its scenarios draw it: `rest`, `v-item-class-style`, `v-item-class-style-live` |
| `native attributes` | item | not visual | attributes of the element itself, given by the application |
