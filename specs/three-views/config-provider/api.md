# Three views: ConfigProvider, properties

Every property of the API tables of the page: the example in which it was seen and used in the check by eye (`Seen in`, the
slugs of the examples), or `not visual` with the reason in `Note`. A suggestion of the script ends with `?`:
look at the example, then remove the `?`. A property that changes what is seen and has no example is a reason to
add one to the page. The rows are kept by `scripts/three-views.mjs`.

| Property | Table | Seen in | Note |
| --- | --- | --- | --- |
| `locale` | api | `locale`, `static` |  |
| `direction` | api | `direction` |  |
| `componentSize` | api | `size`, `nested`, `get-config` |  |
| `componentDisabled` | api | `disabled` |  |
| `theme` | api | `theme`, `nested`, `static` |  |
| `container` | api | `container` |  |
| `renderEmpty` | api | `render-empty` |  |
| `virtual` | api | `fields` |  |
| `popupMatchSelectWidth` | api | `fields` |  |
| `variant` | api | `fields` |  |
| `children` | api | not visual | the part of the page the settings apply to: the provider draws nothing of its own |
