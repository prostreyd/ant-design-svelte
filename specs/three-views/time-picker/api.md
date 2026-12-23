# Three views: TimePicker, properties

Every property of the API tables of the page: the example in which it was seen and used in the check by eye (`Seen in`, the
slugs of the examples), or `not visual` with the reason in `Note`. A suggestion of the script ends with `?`:
look at the example, then remove the `?`. A property that changes what is seen and has no example is a reason to
add one to the page. The rows are kept by `scripts/three-views.mjs`.

| Property | Table | Seen in | Note |
| --- | --- | --- | --- |
| `value` | api | `basic`, `format`, `twelve-hours` |  |
| `format` | api | `format`, `twelve-hours`, `disabled-times` |  |
| `use12Hours` | api | `twelve-hours` |  |
| `hourStep` | api | `steps` |  |
| `minuteStep` | api | `steps` |  |
| `secondStep` | api | `steps` |  |
| `disabledTime` | api | `disabled-times`, `range-ends` |  |
| `hideDisabledOptions` | api | `disabled-times` |  |
| `defaultOpenValue` | api | `confirm` |  |
| `needConfirm` | api | `confirm`, `change-on-scroll` |  |
| `showNow` | api | `confirm` |  |
| `changeOnScroll` | api | `change-on-scroll` |  |
| `cellRender` | api | `cells` |  |
| `extraFooter` | api | `cells` |  |
| `placeholder` | api | `range-ends`, `field-states` |  |
| `disabled` | api | `range-ends`, `field-states` |  |
| `inputReadOnly` | api | `field-states` |  |
| `allowClear` | api | `field-states` |  |
| `size` | api | `sizes` |  |
| `variant` | api | `variants` |  |
| `status` | api | `status` |  |
| `prefix` | api | `icons` |  |
| `suffix` | api | `icons`, `semantic` |  |
| `open` | api | `range-ends`, `panel` |  |
| `placement` | api | `panel` |  |
| `container` | api | `panel` |  |
| `locale` | api | `locale` |  |
| `onchange` | api | not visual | a call to the application; what it is given is held by the tests |
| `onok` | api | not visual | a call to the application; what it is given is held by the tests |
| `onopenchange` | api | not visual | a call to the application; what it is given is held by the tests |
| `onclear` | api | not visual | a call to the application; what it is given is held by the tests |
| `onfocus` | api | not visual | a call to the application; what it is given is held by the tests |
| `onblur` | api | not visual | a call to the application; what it is given is held by the tests |
| `classNames` | api | `semantic` |  |
| `styles` | api | `semantic` |  |
| `class / style` | api | not visual | in no example; its scenarios draw it: `v-class-style`, `v-class-style-live`, `v-class-style-usual` |
| `native attributes` | api | not visual | attributes of the element itself, given by the application |
| `value` | range | `basic`, `format`, `twelve-hours` |  |
| `placeholder` | range | `range-ends`, `field-states` |  |
| `inputLabels` | range | `range-ends` |  |
| `disabled` | range | `range-ends`, `field-states` |  |
| `allowEmpty` | range | `range-ends` |  |
| `separator` | range | `range-ends` |  |
| `order` | range | `range-ends` |  |
| `id` | range | `range-ends`, `status` |  |
| `autofocus` | range | not visual | in no example; its scenarios draw it: `v-range-autofocus`, `v-range-autofocus-live`, `v-range-autofocus-usual` |
| `disabledTime` | range | `disabled-times`, `range-ends` |  |
| `presets` | range | `range-presets` |  |
| `onchange` | range | not visual | a call to the application; what it is given is held by the tests |
| `oncalendarchange` | range | not visual | a call to the application; what it is given is held by the tests |
| `onok` | range | not visual | a call to the application; what it is given is held by the tests |
| `onfocus` | range | not visual | a call to the application; what it is given is held by the tests |
| `onblur` | range | not visual | a call to the application; what it is given is held by the tests |
| `native attributes` | range | not visual | attributes of the element itself, given by the application |
