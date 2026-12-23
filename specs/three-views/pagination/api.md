# Three views: Pagination, properties

Every property of the API tables of the page: the example in which it was seen and used in the check by eye (`Seen in`, the
slugs of the examples), or `not visual` with the reason in `Note`. A suggestion of the script ends with `?`:
look at the example, then remove the `?`. A property that changes what is seen and has no example is a reason to
add one to the page. The rows are kept by `scripts/three-views.mjs`.

| Property | Table | Seen in | Note |
| --- | --- | --- | --- |
| `current` | prop | `basic`, `more`, `jumper` |  |
| `pageSize` | prop | `changer`, `controlled`, `total` |  |
| `total` | prop | `basic`, `align`, `more` |  |
| `disabled` | prop | `size` |  |
| `size` | prop | `size`, `simple` |  |
| `responsive` | prop | `responsive` |  |
| `align` | prop | `align` |  |
| `hideOnSinglePage` | prop | `single-page` |  |
| `showLessItems` | prop | `more` |  |
| `showSizeChanger` | prop | `more`, `changer`, `jumper` |  |
| `totalBoundaryShowSizeChanger` | prop | `changer` |  |
| `pageSizeOptions` | prop | `changer` |  |
| `showQuickJumper` | prop | `jumper`, `size`, `locale` |  |
| `simple` | prop | `simple` |  |
| `showTitle` | prop | `single-page` |  |
| `showTotal` | prop | `total` |  |
| `itemRender` | prop | `item-render` |  |
| `locale` | prop | `locale` |  |
| `onchange` | prop | not visual | a call to the application; what it is given is held by the tests |
| `onshowsizechange` | prop | not visual | a call to the application; what it is given is held by the tests |
| `classNames` | prop | `styling` |  |
| `styles` | prop | `styling` |  |
| `class` | prop | not visual | a class of the application, put on the element |
| `style` | prop | `styling` |  |
