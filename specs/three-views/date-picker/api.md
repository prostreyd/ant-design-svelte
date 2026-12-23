# Three views: DatePicker, properties

Every property of the API tables of the page: the example in which it was seen and used in the check by eye (`Seen in`, the
slugs of the examples), or `not visual` with the reason in `Note`. A suggestion of the script ends with `?`:
look at the example, then remove the `?`. A property that changes what is seen and has no example is a reason to
add one to the page. The rows are kept by `scripts/three-views.mjs`.

| Property | Table | Seen in | Note |
| --- | --- | --- | --- |
| `value` | api | `basic` |  |
| `picker` | api | `pickers`, `range-pickers` |  |
| `multiple` | api | `multiple` |  |
| `format` | api | `format` |  |
| `showTime` | api | `time`, `range-pickers` |  |
| `disabledDate` | api | `disabled-dates` |  |
| `disabledTime` | api | `disabled-dates` |  |
| `minDate` | api | `disabled-dates` |  |
| `maxDate` | api | `disabled-dates` |  |
| `needConfirm` | api | `confirm` |  |
| `showNow` | api | `time` |  |
| `showWeek` | api | `panel` |  |
| `presets` | api | `presets` |  |
| `mode` | api | `panel` |  |
| `pickerValue` | api | `panel` |  |
| `placeholder` | api | `field-states` |  |
| `disabled` | api | `field-states` |  |
| `inputReadOnly` | api | `field-states` |  |
| `allowClear` | api | `field-states` |  |
| `size` | api | `sizes` |  |
| `variant` | api | `variants` |  |
| `status` | api | `status` |  |
| `prefix` | api | `icons` |  |
| `suffix` | api | `icons` |  |
| `prevIcon` | api | `icons` |  |
| `nextIcon` | api | `icons` |  |
| `superPrevIcon` | api | `icons` |  |
| `superNextIcon` | api | `icons` |  |
| `cellRender` | api | `cells` |  |
| `extraFooter` | api | `confirm` |  |
| `tagRender` | api | `multiple` |  |
| `maxTagCount` | api | `multiple` |  |
| `maxTagPlaceholder` | api | `multiple` |  |
| `order` | api | `multiple` |  |
| `open` | api | `panel` |  |
| `placement` | api | `panel` |  |
| `container` | api | `panel` |  |
| `locale` | api | `locale` |  |
| `onchange` | api | not visual | a callback, its calls are read by the unit tests |
| `onopenchange` | api | not visual | a callback, its calls are read by the unit tests |
| `onpanelchange` | api | not visual | a callback, its calls are read by the unit tests |
| `onok` | api | not visual | a callback, its calls are read by the unit tests |
| `onclear` | api | not visual | a callback, its calls are read by the unit tests |
| `onfocus` | api | not visual | a callback, its calls are read by the unit tests |
| `onblur` | api | not visual | a callback, its calls are read by the unit tests |
| `classNames` | api | `semantic` |  |
| `styles` | api | `semantic` |  |
| `class / style` | api | not visual | an own class and the width, seen on the fields of nearly every example |
| `native attributes` | api | not visual | passed on to the input, read by the unit tests |
| `calendar` | locale | `locale` |  |
| `texts` | locale | `locale` |  |
| `patterns` | locale | `locale` |  |
| `value` | range | `range` |  |
| `placeholder` | range | `range-ends` |  |
| `inputLabels` | range | not visual | names for assistive technology only, read by the unit tests |
| `disabled` | range | `range-ends` |  |
| `allowEmpty` | range | `range-ends` |  |
| `separator` | range | `range-ends` |  |
| `order` | range | `range-ends` |  |
| `id` | range | not visual | an attribute of the inputs, no picture has it |
| `autofocus` | range | not visual | where the focus goes on loading, read by the unit tests |
| `disabledDate` | range | `range-ends` |  |
| `disabledTime` | range | not visual | the gray numbers are those of `disabled-dates`; for a range they are seen by the scenario r-times |
| `presets` | range | `range-pickers` |  |
| `onchange` | range | not visual | a callback, its calls are read by the unit tests |
| `oncalendarchange` | range | not visual | a callback, its calls are read by the unit tests |
| `onok` | range | not visual | a callback, its calls are read by the unit tests |
| `onfocus` | range | not visual | a callback, its calls are read by the unit tests |
| `onblur` | range | not visual | a callback, its calls are read by the unit tests |
| `native attributes` | range | not visual | passed on to the root, read by the unit tests |
| `format` | time | `time`, `disabled-dates` |  |
| `hourStep` | time | `time` |  |
| `minuteStep` | time | `time` |  |
| `secondStep` | time | `time` |  |
| `use12Hours` | time | `time` |  |
| `showSecond` | time | `time` |  |
| `defaultOpenValue` | time | `time` |  |
| `hideDisabledOptions` | time | `disabled-dates` |  |
