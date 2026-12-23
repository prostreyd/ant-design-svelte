# Three views: Popconfirm, properties

Every property of the API tables of the page: the example in which it was seen and used in the check by eye (`Seen in`, the
slugs of the examples), or `not visual` with the reason in `Note`. A suggestion of the script ends with `?`:
look at the example, then remove the `?`. A property that changes what is seen and has no example is a reason to
add one to the page. The rows are kept by `scripts/three-views.mjs`.

| Property | Table | Seen in | Note |
| --- | --- | --- | --- |
| `title` | api | `basic`, `buttons`, `placement` |  |
| `description` | api | `basic`, `placement`, `promise` |  |
| `icon` | api | `icon`, `semantic` |  |
| `okText` | api | `buttons` |  |
| `cancelText` | api | `buttons` |  |
| `okType` | api | `buttons` |  |
| `okButtonProps` | api | `buttons` |  |
| `cancelButtonProps` | api | `buttons` |  |
| `showCancel` | api | `buttons` |  |
| `closeWhilePending` | api | `promise` |  |
| `disabled` | api | `conditional` |  |
| `onconfirm` | api | not visual | a call to the application; what it is given is held by the tests |
| `oncancel` | api | not visual | a call to the application; what it is given is held by the tests |
| `children` | api | `basic` |  |
| `open` | api | `control` |  |
| `onopenchange` | api | not visual | a call to the application; what it is given is held by the tests |
| `trigger` | api | `behavior` |  |
| `placement` | api | `placement`, `popover`, `behavior` |  |
| `mouseEnterDelay` | api | `behavior` |  |
| `mouseLeaveDelay` | api | `behavior` |  |
| `arrow` | api | `popover`, `semantic` |  |
| `autoAdjustOverflow` | api | `behavior` |  |
| `color` | api | `basic`, `buttons`, `conditional` |  |
| `zIndex` | api | `behavior` |  |
| `container` | api | `behavior`, `semantic` |  |
| `destroyOnHidden` | api | `behavior` |  |
| `anchor` | api | `behavior` |  |
| `classNames` | api | `semantic` |  |
| `styles` | api | `semantic` |  |
