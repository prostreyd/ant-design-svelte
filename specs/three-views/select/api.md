# Three views: Select, properties

Every property of the API tables of the page: the example in which it was seen and used in the check by eye (`Seen in`, the
slugs of the examples), or `not visual` with the reason in `Note`. A suggestion of the script ends with `?`:
look at the example, then remove the `?`. A property that changes what is seen and has no example is a reason to
add one to the page. The rows are kept by `scripts/three-views.mjs`.

| Property | Table | Seen in | Note |
| --- | --- | --- | --- |
| `value` | api | `basic`, `control` |  |
| `mode` | api | `multiple`, `tags` |  |
| `options` | api | `basic`, `groups`, `children` |  |
| `fieldNames` | api | `groups` |  |
| `placeholder` | api | `basic` |  |
| `disabled` | api | `appearance` |  |
| `loading` | api | `search`, `appearance` |  |
| `size` | api | `appearance` |  |
| `variant` | api | `appearance` |  |
| `status` | api | `appearance` |  |
| `prefix` | api | `appearance`, `semantic` |  |
| `suffix` | api | `appearance` |  |
| `allowClear` | api | `multiple`, `appearance` |  |
| `removeIcon` | api | `appearance` |  |
| `menuItemSelectedIcon` | api | `appearance` |  |
| `loadingIcon` | api | `appearance` |  |
| `showSearch` | api | `search`, `labels` |  |
| `searchValue` | api | `search` |  |
| `onsearch` | api | not visual | a callback, its calls are read by the unit tests |
| `filterOption` | api | `search` |  |
| `filterSort` | api | `search` |  |
| `optionFilterProp` | api | `search` |  |
| `autoClearSearchValue` | api | `multiple` |  |
| `maxTagCount` | api | `multiple`, `responsive` |  |
| `maxTagPlaceholder` | api | `multiple`, `responsive` |  |
| `maxTagTextLength` | api | `multiple` |  |
| `maxCount` | api | `multiple` |  |
| `tokenSeparators` | api | `tags` |  |
| `tagRender` | api | `custom` |  |
| `optionRender` | api | `custom` |  |
| `labelRender` | api | `custom` |  |
| `notFoundContent` | api | `search` |  |
| `resultsText` | api | not visual | a text for assistive technology only, read by the unit tests |
| `open` | api | `popup` |  |
| `onopenchange` | api | not visual | a callback, its calls are read by the unit tests |
| `placement` | api | `popup` |  |
| `popupMatchSelectWidth` | api | `custom`, `popup` |  |
| `listHeight` | api | `popup` |  |
| `container` | api | `popup` |  |
| `popupRender` | api | `custom` |  |
| `defaultActiveFirstOption` | api | `control` |  |
| `onchange` | api | not visual | a callback, its calls are read by the unit tests |
| `onselect` | api | not visual | a callback, its calls are read by the unit tests |
| `ondeselect` | api | not visual | a callback, its calls are read by the unit tests |
| `onclear` | api | not visual | a callback, its calls are read by the unit tests |
| `onfocus` | api | not visual | a callback, its calls are read by the unit tests |
| `onblur` | api | not visual | a callback, its calls are read by the unit tests |
| `onpopupscroll` | api | not visual | a callback, its calls are read by the unit tests |
| `oninputkeydown` | api | not visual | a callback, its calls are read by the unit tests |
| `onkeydown / oninput` | api | not visual | a callback, its calls are read by the unit tests |
| `autocomplete` | api | not visual | an attribute of the native input, seen in the markup of `search` |
| `children` | api | `children` |  |
| `classNames` | api | `semantic` |  |
| `styles` | api | `semantic` |  |
| `class` | api | not visual | an own class of the application, seen on the root of `semantic` |
| `style` | api | not visual | the width of nearly every example |
| `native attributes` | api | not visual | passed on to the focused element, seen in `labels` |
| `label` | group | `groups`, `children` |  |
| `title` | group | not visual | a native tooltip of the browser, no picture has it |
| `class` | group | `children` |  |
| `children` | group | `children` |  |
| `value` | option | `basic`, `children` |  |
| `label` | option | `basic`, `children` |  |
| `disabled` | option | `basic`, `groups`, `children` |  |
| `title` | option | not visual | a native tooltip of the browser, no picture has it |
| `class` | option | `children` |  |
| `children` | option | `children` |  |
