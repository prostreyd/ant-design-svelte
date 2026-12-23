# Three views: Menu, properties

Every property of the API tables of the page: the example in which it was seen and used in the check by eye (`Seen in`, the
slugs of the examples), or `not visual` with the reason in `Note`. A suggestion of the script ends with `?`:
look at the example, then remove the `?`. A property that changes what is seen and has no example is a reason to
add one to the page. The rows are kept by `scripts/three-views.mjs`.

| Property | Table | Seen in | Note |
| --- | --- | --- | --- |
| `items` | api | `horizontal`, `inline`, `collapsed` |  |
| `mode` | api | `horizontal`, `inline`, `collapsed` |  |
| `theme` | api | `theme`, `switch` |  |
| `selectedKeys` | api | `horizontal`, `inline`, `collapsed` |  |
| `openKeys` | api | `inline`, `theme`, `control` |  |
| `multiple` | api | `selection` |  |
| `selectable` | api | `selection` |  |
| `inlineCollapsed` | api | `collapsed` |  |
| `inlineIndent` | api | `inline` |  |
| `forceSubMenuRender` | api | `force` |  |
| `overflowedIndicator` | api | `content` |  |
| `overflowLabel` | api | `horizontal`, `content` |  |
| `subMenuOpenDelay` | api | `vertical` |  |
| `subMenuCloseDelay` | api | `vertical` |  |
| `triggerSubMenuAction` | api | `vertical` |  |
| `expandIcon` | api | `content` |  |
| `tooltip` | api | `collapsed` |  |
| `classNames` | api | `semantic` |  |
| `styles` | api | `semantic` |  |
| `popupRender` | api | `semantic` |  |
| `onclick` | api | not visual | a call to the application; what it is given is held by the tests |
| `onselect` | api | not visual | a call to the application; what it is given is held by the tests |
| `ondeselect` | api | not visual | a call to the application; what it is given is held by the tests |
| `onopenchange` | api | not visual | a call to the application; what it is given is held by the tests |
| `children` | api | `markup` |  |
| `class` | api | not visual | a class of the application, put on the element |
| `style` | api | not visual | a style of the application on the root |
| `type` | item | not visual | names the entry, draws nothing by itself |
| `key` | item | not visual | names the entry, draws nothing by itself |
| `label` | item | `horizontal`, `inline`, `collapsed` |  |
| `icon` | item | `horizontal`, `inline`, `collapsed` |  |
| `title` | item | `collapsed`, `items` |  |
| `extra` | item | `items`, `markup` |  |
| `disabled` | item | `horizontal`, `theme`, `items` |  |
| `danger` | item | `theme`, `items`, `markup` |  |
| `href` | item | `items` |  |
| `target` | item | not visual | where the browser opens the link |
| `rel` | item | not visual | an attribute of the link |
| `class` | item | not visual | a class of the application, put on the element |
| `type` | submenu | not visual | names the entry, draws nothing by itself |
| `key` | submenu | not visual | names the entry, draws nothing by itself |
| `label` | submenu | `horizontal`, `inline`, `collapsed` |  |
| `icon` | submenu | `horizontal`, `inline`, `collapsed` |  |
| `children` | submenu | `horizontal`, `inline`, `collapsed` |  |
| `disabled` | submenu | `horizontal`, `theme`, `items` |  |
| `popupClassName` | submenu | not visual | a class of the application, put on the element |
| `popupOffset` | submenu | `vertical` |  |
| `theme` | submenu | `theme`, `switch` |  |
| `ontitleclick` | submenu | not visual | a call to the application; what it is given is held by the tests |
| `popupRender` | submenu | `semantic` |  |
| `class` | submenu | not visual | a class of the application, put on the element |
| `type` | group | not visual | names the entry, draws nothing by itself |
| `key` | group | not visual | names the entry, draws nothing by itself |
| `label` | group | `horizontal`, `inline`, `collapsed` |  |
| `children` | group | `horizontal`, `inline`, `collapsed` |  |
| `class` | group | not visual | a class of the application, put on the element |
| `type` | divider | not visual | names the entry, draws nothing by itself |
| `key` | divider | not visual | names the entry, draws nothing by itself |
| `dashed` | divider | `items`, `markup` |  |
| `key` | info | not visual | names the entry, draws nothing by itself |
| `keyPath` | info | not visual | a value given to a call or a snippet |
| `domEvent` | info | not visual | a value given to a call or a snippet |
| `itemData` | info | not visual | a value given to a call or a snippet |
| `selectedKeys` | info | not visual | a value given to a call or a snippet |
| `isSubMenu` | info | not visual | a value given to a call or a snippet |
| `open` | info | not visual | a value given to a call or a snippet |
| `disabled` | info | not visual | a value given to a call or a snippet |
| `item` | info | not visual | a value given to a call or a snippet |
| `keys` | info | not visual | a value given to a call or a snippet |
| `children` | info | not visual | the plain popup, given to the snippet of popupRender |
| `MenuItem` | markup | `markup` |  |
| `MenuSubMenu` | markup | `markup` |  |
| `MenuItemGroup` | markup | `markup` |  |
| `MenuDivider` | markup | `markup` |  |
| `focus(options)` | methods | `keyboard` |  |
