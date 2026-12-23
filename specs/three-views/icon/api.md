# Three views: Icon, properties

Every property of the API tables of the page: the example in which it was seen and used in the check by eye (`Seen in`, the
slugs of the examples), or `not visual` with the reason in `Note`. A suggestion of the script ends with `?`:
look at the example, then remove the `?`. A property that changes what is seen and has no example is a reason to
add one to the page. The rows are kept by `scripts/three-views.mjs`.

| Property | Table | Seen in | Note |
| --- | --- | --- | --- |
| `icon` | api | `clickable`, `custom` |  |
| `component` | api | `component` |  |
| `children` | api | `custom` |  |
| `spin` | api | `spin-rotate`, `custom`, `component` |  |
| `rotate` | api | `spin-rotate`, `custom`, `component` |  |
| `twoToneColor` | api | `two-tone` |  |
| `label` | api | `label`, `clickable`, `custom` |  |
| `class` | api | not visual | a class of the application, put on the element |
| `style` | api | `clickable`, `component`, `iconfont` |  |
| `native attributes` | api | not visual | attributes of the element itself, given by the application |
