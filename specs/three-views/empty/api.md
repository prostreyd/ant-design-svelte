# Three views: Empty, properties

Every property of the API tables of the page: the example in which it was seen and used in the check by eye (`Seen in`, the
slugs of the examples), or `not visual` with the reason in `Note`. A suggestion of the script ends with `?`:
look at the example, then remove the `?`. A property that changes what is seen and has no example is a reason to
add one to the page. The rows are kept by `scripts/three-views.mjs`.

| Property | Table | Seen in | Note |
| --- | --- | --- | --- |
| `description` | api | `picture`, `actions`, `no-description` |  |
| `image` | api | `simple`, `picture`, `no-description` |  |
| `imageAlt` | api | `no-description` |  |
| `children` | api | `actions` |  |
| `classNames` | api | `semantic` |  |
| `styles` | api | `semantic` |  |
| `class` | api | not visual | a class of the application on the root |
| `style` | api | `picture`, `select`, `semantic` |  |
| `native attributes` | api | not visual | passed on to the root element |
