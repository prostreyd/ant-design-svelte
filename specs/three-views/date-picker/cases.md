# Three views: DatePicker, scenarios

The scenarios of the check by eye: `typical` (the usual use), `middle` (a use in between) and `edge` (an attempt to
break it), first the usual, then the middle, then the edge. An edge scenario names its attacks, as
`edge [long-text, paste]`; the attacks are those of `scripts/three-views.mjs` (ATTACKS). At least: an example has
2 typical, 1 middle and 3 edge scenarios with 3 different attacks; a property or a method that shows something has
1 typical and 2 edge scenarios with 2 different attacks, one of them its own: it covers no other property. There a
text, a color and a number get the attacks of their kind (KINDS). `Covers` names what a scenario checks: `basic` (an
example), `value` (api) (a property of a table), `focus` (method); one scenario may cover several. The steps are in
`steps.mjs`; `npm run three-views:cases` runs them in the ten views, makes a sheet of pictures per scenario, to be
looked at, and writes `ok` and the line of runs at the end. `Result` is `ok` or the number of a fault described under
"Found" of `blocks.md`; no fault found is a fine result.

| Id | Level | Covers | Case | Expected | Result | Place |
| --- | --- | --- | --- | --- | --- | --- |
| basic-1 | typical | `basic`, `value` (api) | Look at the example | an empty field and a line | ok |
| basic-2 | typical | `basic`, `value` (api) | Open every panel in turn and close it by Escape | each panel is on the screen, no field changes its size | ok |
| basic-3 | middle | `basic` | Change the theme of the site while the last panel is open | the field and the panel take the colors of the other theme | ok |
| basic-4 | edge [rtl] | `basic`, `value` (api) | The example in `dir="rtl"`, the first panel open | the parts are mirrored | ok |
| basic-5 | edge [forced-colors, keyboard-only] | `basic` | Every field focused in forced colors | an outline is drawn around each | ok |
| basic-6 | edge [zoom-200, large-font] | `basic` | Zoom of 200 % (half of the width, not under 320 px), the first panel open | nothing is cut or overlapping | ok |
| basic-7 | edge [keyboard-only, escape-midway, tab-back, rapid] | `basic`, `value` (api) | Down, Right, Down, Escape, Tab, Shift+Tab on the first field | the value stays, the panel is closed, the focus is back | ok |
| pickers-1 | typical | `pickers`, `picker` (api) | Look at the example | a field for each of the four | ok |
| pickers-2 | typical | `pickers`, `picker` (api) | Open every panel in turn and close it by Escape | each panel is on the screen, no field changes its size | ok |
| pickers-3 | middle | `pickers` | Change the theme of the site while the last panel is open | the field and the panel take the colors of the other theme | ok |
| pickers-4 | edge [rtl] | `pickers`, `picker` (api) | The example in `dir="rtl"`, the first panel open | the parts are mirrored | ok |
| pickers-5 | edge [forced-colors, keyboard-only] | `pickers` | Every field focused in forced colors | an outline is drawn around each | ok |
| pickers-6 | edge [zoom-200, large-font] | `pickers` | Zoom of 200 % (half of the width, not under 320 px), the first panel open | nothing is cut or overlapping | ok |
| pickers-7 | edge [keyboard-only, escape-midway, tab-back, rapid] | `pickers`, `picker` (api) | Down, Right, Down, Escape, Tab, Shift+Tab on the first field | the value stays, the panel is closed, the focus is back | ok |
| format-1 | typical | `format`, `format` (api), `inputReadOnly` (api), `value` (api) | Look at the example | today, written in three ways | ok |
| format-2 | typical | `format`, `format` (api), `inputReadOnly` (api), `value` (api) | Open every panel in turn and close it by Escape | each panel is on the screen, no field changes its size | ok |
| format-3 | middle | `format` | Change the theme of the site while the last panel is open | the field and the panel take the colors of the other theme | ok |
| format-4 | edge [rtl] | `format`, `format` (api), `inputReadOnly` (api), `value` (api) | The example in `dir="rtl"`, the first panel open | the parts are mirrored | ok |
| format-5 | edge [forced-colors, keyboard-only] | `format` | Every field focused in forced colors | an outline is drawn around each | ok |
| format-6 | edge [zoom-200, large-font] | `format` | Zoom of 200 % (half of the width, not under 320 px), the first panel open | nothing is cut or overlapping | ok |
| format-7 | edge [keyboard-only, escape-midway, tab-back, rapid] | `format`, `format` (api), `inputReadOnly` (api), `value` (api) | Down, Right, Down, Escape, Tab, Shift+Tab on the first field | the value stays, the panel is closed, the focus is back | ok |
| time-1 | typical | `time`, `showTime` (api), `needConfirm` (api), `showNow` (api), `format` (api), `format` (time), `hourStep` (time), `minuteStep` (time), `secondStep` (time), `use12Hours` (time), `showSecond` (time), `defaultOpenValue` (time) | Look at the example | three empty fields | ok |
| time-2 | typical | `time`, `showTime` (api), `needConfirm` (api), `showNow` (api), `format` (api), `format` (time), `hourStep` (time), `minuteStep` (time), `secondStep` (time), `use12Hours` (time), `showSecond` (time), `defaultOpenValue` (time) | Open every panel in turn and close it by Escape | each panel is on the screen, no field changes its size | ok |
| time-3 | middle | `time` | Change the theme of the site while the last panel is open | the field and the panel take the colors of the other theme | ok |
| time-4 | edge [rtl] | `time`, `showTime` (api), `needConfirm` (api), `showNow` (api), `format` (api), `format` (time), `hourStep` (time), `minuteStep` (time), `secondStep` (time), `use12Hours` (time), `showSecond` (time), `defaultOpenValue` (time) | The example in `dir="rtl"`, the first panel open | the parts are mirrored | ok |
| time-5 | edge [forced-colors, keyboard-only] | `time` | Every field focused in forced colors | an outline is drawn around each | ok |
| time-6 | edge [zoom-200, large-font] | `time` | Zoom of 200 % (half of the width, not under 320 px), the first panel open | nothing is cut or overlapping | ok |
| time-7 | edge [keyboard-only, escape-midway, tab-back, rapid] | `time`, `showTime` (api), `needConfirm` (api), `showNow` (api), `format` (api), `format` (time), `hourStep` (time), `minuteStep` (time), `secondStep` (time), `use12Hours` (time), `showSecond` (time), `defaultOpenValue` (time) | Down, Right, Down, Escape, Tab, Shift+Tab on the first field | the value stays, the panel is closed, the focus is back | ok |
| disabled-dates-1 | typical | `disabled-dates`, `disabledDate` (api), `disabledTime` (api), `minDate` (api), `maxDate` (api), `hideDisabledOptions` (time), `format` (time) | Look at the example | three empty fields | ok |
| disabled-dates-2 | typical | `disabled-dates`, `disabledDate` (api), `disabledTime` (api), `minDate` (api), `maxDate` (api), `hideDisabledOptions` (time), `format` (time) | Open every panel in turn and close it by Escape | each panel is on the screen, no field changes its size | ok |
| disabled-dates-3 | middle | `disabled-dates` | Change the theme of the site while the last panel is open | the field and the panel take the colors of the other theme | ok |
| disabled-dates-4 | edge [rtl] | `disabled-dates`, `disabledDate` (api), `disabledTime` (api), `minDate` (api), `maxDate` (api), `hideDisabledOptions` (time), `format` (time) | The example in `dir="rtl"`, the first panel open | the parts are mirrored | ok |
| disabled-dates-5 | edge [forced-colors, keyboard-only] | `disabled-dates` | Every field focused in forced colors | an outline is drawn around each | ok |
| disabled-dates-6 | edge [zoom-200, large-font] | `disabled-dates` | Zoom of 200 % (half of the width, not under 320 px), the first panel open | nothing is cut or overlapping | ok |
| disabled-dates-7 | edge [keyboard-only, escape-midway, tab-back, rapid] | `disabled-dates`, `disabledDate` (api), `disabledTime` (api), `minDate` (api), `maxDate` (api), `hideDisabledOptions` (time), `format` (time) | Down, Right, Down, Escape, Tab, Shift+Tab on the first field | the value stays, the panel is closed, the focus is back | ok |
| confirm-1 | typical | `confirm`, `needConfirm` (api), `extraFooter` (api) | Look at the example | an empty field | ok |
| confirm-2 | typical | `confirm`, `needConfirm` (api), `extraFooter` (api) | Open every panel in turn and close it by Escape | each panel is on the screen, no field changes its size | ok |
| confirm-3 | middle | `confirm` | Change the theme of the site while the last panel is open | the field and the panel take the colors of the other theme | ok |
| confirm-4 | edge [rtl] | `confirm`, `needConfirm` (api), `extraFooter` (api) | The example in `dir="rtl"`, the first panel open | the parts are mirrored | ok |
| confirm-5 | edge [forced-colors, keyboard-only] | `confirm` | Every field focused in forced colors | an outline is drawn around each | ok |
| confirm-6 | edge [zoom-200, large-font] | `confirm` | Zoom of 200 % (half of the width, not under 320 px), the first panel open | nothing is cut or overlapping | ok |
| confirm-7 | edge [keyboard-only, escape-midway, tab-back, rapid] | `confirm`, `needConfirm` (api), `extraFooter` (api) | Down, Right, Down, Escape, Tab, Shift+Tab on the first field | the value stays, the panel is closed, the focus is back | ok |
| presets-1 | typical | `presets`, `presets` (api) | Look at the example | an empty field and a line | ok |
| presets-2 | typical | `presets`, `presets` (api) | Open every panel in turn and close it by Escape | each panel is on the screen, no field changes its size | ok |
| presets-3 | middle | `presets` | Change the theme of the site while the last panel is open | the field and the panel take the colors of the other theme | ok |
| presets-4 | edge [rtl] | `presets`, `presets` (api) | The example in `dir="rtl"`, the first panel open | the parts are mirrored | ok |
| presets-5 | edge [forced-colors, keyboard-only] | `presets` | Every field focused in forced colors | an outline is drawn around each | ok |
| presets-6 | edge [zoom-200, large-font] | `presets` | Zoom of 200 % (half of the width, not under 320 px), the first panel open | nothing is cut or overlapping | ok |
| presets-7 | edge [keyboard-only, escape-midway, tab-back, rapid] | `presets`, `presets` (api) | Down, Right, Down, Escape, Tab, Shift+Tab on the first field | the value stays, the panel is closed, the focus is back | ok |
| multiple-1 | typical | `multiple`, `multiple` (api), `maxTagCount` (api), `maxTagPlaceholder` (api), `tagRender` (api), `order` (api), `value` (api) | Look at the example | tags, folded in the second and the third field | ok |
| multiple-2 | typical | `multiple`, `multiple` (api), `maxTagCount` (api), `maxTagPlaceholder` (api), `tagRender` (api), `order` (api), `value` (api) | Open every panel in turn and close it by Escape | each panel is on the screen, no field changes its size | ok |
| multiple-3 | middle | `multiple` | Change the theme of the site while the last panel is open | the field and the panel take the colors of the other theme | ok |
| multiple-4 | edge [rtl] | `multiple`, `multiple` (api), `maxTagCount` (api), `maxTagPlaceholder` (api), `tagRender` (api), `order` (api), `value` (api) | The example in `dir="rtl"`, the first panel open | the parts are mirrored | ok |
| multiple-5 | edge [forced-colors, keyboard-only] | `multiple` | Every field focused in forced colors | an outline is drawn around each | ok |
| multiple-6 | edge [zoom-200, large-font] | `multiple` | Zoom of 200 % (half of the width, not under 320 px), the first panel open | nothing is cut or overlapping | ok |
| multiple-7 | edge [keyboard-only, escape-midway, tab-back, rapid] | `multiple`, `multiple` (api), `maxTagCount` (api), `maxTagPlaceholder` (api), `tagRender` (api), `order` (api), `value` (api) | Down, Right, Down, Escape, Tab, Shift+Tab on the first field | the value stays, the panel is closed, the focus is back | ok |
| range-1 | typical | `range`, `value` (range) | Look at the example | two ends, both empty | ok |
| range-2 | typical | `range`, `value` (range) | Open every panel in turn and close it by Escape | each panel is on the screen, no field changes its size | ok |
| range-3 | middle | `range` | Change the theme of the site while the last panel is open | the field and the panel take the colors of the other theme | ok |
| range-4 | edge [rtl] | `range`, `value` (range) | The example in `dir="rtl"`, the first panel open | the parts are mirrored | ok |
| range-5 | edge [forced-colors, keyboard-only] | `range` | Every field focused in forced colors | an outline is drawn around each | ok |
| range-6 | edge [zoom-200, large-font] | `range` | Zoom of 200 % (half of the width, not under 320 px), the first panel open | nothing is cut or overlapping | ok |
| range-7 | edge [keyboard-only, escape-midway, tab-back, rapid] | `range`, `value` (range) | Down, Right, Down, Escape, Tab, Shift+Tab on the first field | the value stays, the panel is closed, the focus is back | ok |
| range-pickers-1 | typical | `range-pickers`, `picker` (api), `showTime` (api), `presets` (range), `disabledTime` (range) | Look at the example | three empty ranges | ok |
| range-pickers-2 | typical | `range-pickers`, `picker` (api), `showTime` (api), `presets` (range), `disabledTime` (range) | Open every panel in turn and close it by Escape | each panel is on the screen, no field changes its size | ok |
| range-pickers-3 | middle | `range-pickers` | Change the theme of the site while the last panel is open | the field and the panel take the colors of the other theme | ok |
| range-pickers-4 | edge [rtl] | `range-pickers`, `picker` (api), `showTime` (api), `presets` (range), `disabledTime` (range) | The example in `dir="rtl"`, the first panel open | the parts are mirrored | ok |
| range-pickers-5 | edge [forced-colors, keyboard-only] | `range-pickers` | Every field focused in forced colors | an outline is drawn around each | ok |
| range-pickers-6 | edge [zoom-200, large-font] | `range-pickers` | Zoom of 200 % (half of the width, not under 320 px), the first panel open | nothing is cut or overlapping | ok |
| range-pickers-7 | edge [keyboard-only, escape-midway, tab-back, rapid] | `range-pickers`, `picker` (api), `showTime` (api), `presets` (range), `disabledTime` (range) | Down, Right, Down, Escape, Tab, Shift+Tab on the first field | the value stays, the panel is closed, the focus is back | ok |
| range-ends-1 | typical | `range-ends`, `allowEmpty` (range), `disabled` (range), `disabledDate` (range), `order` (range), `separator` (range), `placeholder` (range) | Look at the example | a disabled start is gray | ok |
| range-ends-2 | typical | `range-ends`, `allowEmpty` (range), `disabled` (range), `disabledDate` (range), `order` (range), `separator` (range), `placeholder` (range) | Open every panel in turn and close it by Escape | each panel is on the screen, no field changes its size | ok |
| range-ends-3 | middle | `range-ends` | Change the theme of the site while the last panel is open | the field and the panel take the colors of the other theme | ok |
| range-ends-4 | edge [rtl] | `range-ends`, `allowEmpty` (range), `disabled` (range), `disabledDate` (range), `order` (range), `separator` (range), `placeholder` (range) | The example in `dir="rtl"`, the first panel open | the parts are mirrored | ok |
| range-ends-5 | edge [forced-colors, keyboard-only] | `range-ends` | Every field focused in forced colors | an outline is drawn around each | ok |
| range-ends-6 | edge [zoom-200, large-font] | `range-ends` | Zoom of 200 % (half of the width, not under 320 px), the first panel open | nothing is cut or overlapping | ok |
| range-ends-7 | edge [keyboard-only, escape-midway, tab-back, rapid] | `range-ends`, `allowEmpty` (range), `disabled` (range), `disabledDate` (range), `order` (range), `separator` (range), `placeholder` (range) | Down, Right, Down, Escape, Tab, Shift+Tab on the first field | the value stays, the panel is closed, the focus is back | ok |
| field-states-1 | typical | `field-states`, `disabled` (api), `inputReadOnly` (api), `allowClear` (api), `placeholder` (api) | Look at the example | a gray field, no cross in the third, an own one in the fourth | ok |
| field-states-2 | typical | `field-states`, `disabled` (api), `inputReadOnly` (api), `allowClear` (api), `placeholder` (api) | Open every panel in turn and close it by Escape | each panel is on the screen, no field changes its size | ok |
| field-states-3 | middle | `field-states` | Change the theme of the site while the last panel is open | the field and the panel take the colors of the other theme | ok |
| field-states-4 | edge [rtl] | `field-states`, `disabled` (api), `inputReadOnly` (api), `allowClear` (api), `placeholder` (api) | The example in `dir="rtl"`, the first panel open | the parts are mirrored | ok |
| field-states-5 | edge [forced-colors, keyboard-only] | `field-states` | Every field focused in forced colors | an outline is drawn around each | ok |
| field-states-6 | edge [zoom-200, large-font] | `field-states` | Zoom of 200 % (half of the width, not under 320 px), the first panel open | nothing is cut or overlapping | ok |
| field-states-7 | edge [keyboard-only, escape-midway, tab-back, rapid] | `field-states`, `disabled` (api), `inputReadOnly` (api), `allowClear` (api), `placeholder` (api) | Down, Right, Down, Escape, Tab, Shift+Tab on the first field | the value stays, the panel is closed, the focus is back | ok |
| sizes-1 | typical | `sizes`, `size` (api) | Look at the example | three heights, a date and a range of each are equal | ok |
| sizes-2 | typical | `sizes`, `size` (api) | Open every panel in turn and close it by Escape | each panel is on the screen, no field changes its size | ok |
| sizes-3 | middle | `sizes` | Change the theme of the site while the last panel is open | the field and the panel take the colors of the other theme | ok |
| sizes-4 | edge [rtl] | `sizes`, `size` (api) | The example in `dir="rtl"`, the first panel open | the parts are mirrored | ok |
| sizes-5 | edge [forced-colors, keyboard-only] | `sizes` | Every field focused in forced colors | an outline is drawn around each | ok |
| sizes-6 | edge [zoom-200, large-font] | `sizes` | Zoom of 200 % (half of the width, not under 320 px), the first panel open | nothing is cut or overlapping | ok |
| sizes-7 | edge [keyboard-only, escape-midway, tab-back, rapid] | `sizes`, `size` (api) | Down, Right, Down, Escape, Tab, Shift+Tab on the first field | the value stays, the panel is closed, the focus is back | ok |
| variants-1 | typical | `variants`, `variant` (api) | Look at the example | a frame, a fill, nothing, a line | ok |
| variants-2 | typical | `variants`, `variant` (api) | Open every panel in turn and close it by Escape | each panel is on the screen, no field changes its size | ok |
| variants-3 | middle | `variants` | Change the theme of the site while the last panel is open | the field and the panel take the colors of the other theme | ok |
| variants-4 | edge [rtl] | `variants`, `variant` (api) | The example in `dir="rtl"`, the first panel open | the parts are mirrored | ok |
| variants-5 | edge [forced-colors, keyboard-only] | `variants` | Every field focused in forced colors | an outline is drawn around each | ok |
| variants-6 | edge [zoom-200, large-font] | `variants` | Zoom of 200 % (half of the width, not under 320 px), the first panel open | nothing is cut or overlapping | ok |
| variants-7 | edge [keyboard-only, escape-midway, tab-back, rapid] | `variants`, `variant` (api) | Down, Right, Down, Escape, Tab, Shift+Tab on the first field | the value stays, the panel is closed, the focus is back | ok |
| status-1 | typical | `status`, `status` (api) | Look at the example | red and yellow | ok |
| status-2 | typical | `status`, `status` (api) | Open every panel in turn and close it by Escape | each panel is on the screen, no field changes its size | ok |
| status-3 | middle | `status` | Change the theme of the site while the last panel is open | the field and the panel take the colors of the other theme | ok |
| status-4 | edge [rtl] | `status`, `status` (api) | The example in `dir="rtl"`, the first panel open | the parts are mirrored | ok |
| status-5 | edge [forced-colors, keyboard-only] | `status` | Every field focused in forced colors | an outline is drawn around each | ok |
| status-6 | edge [zoom-200, large-font] | `status` | Zoom of 200 % (half of the width, not under 320 px), the first panel open | nothing is cut or overlapping | ok |
| status-7 | edge [keyboard-only, escape-midway, tab-back, rapid] | `status`, `status` (api) | Down, Right, Down, Escape, Tab, Shift+Tab on the first field | the value stays, the panel is closed, the focus is back | ok |
| icons-1 | typical | `icons`, `prefix` (api), `suffix` (api), `prevIcon` (api), `nextIcon` (api), `superPrevIcon` (api), `superNextIcon` (api) | Look at the example | an own icon, none, the calendar | ok |
| icons-2 | typical | `icons`, `prefix` (api), `suffix` (api), `prevIcon` (api), `nextIcon` (api), `superPrevIcon` (api), `superNextIcon` (api) | Open every panel in turn and close it by Escape | each panel is on the screen, no field changes its size | ok |
| icons-3 | middle | `icons` | Change the theme of the site while the last panel is open | the field and the panel take the colors of the other theme | ok |
| icons-4 | edge [rtl] | `icons`, `prefix` (api), `suffix` (api), `prevIcon` (api), `nextIcon` (api), `superPrevIcon` (api), `superNextIcon` (api) | The example in `dir="rtl"`, the first panel open | the parts are mirrored | ok |
| icons-5 | edge [forced-colors, keyboard-only] | `icons` | Every field focused in forced colors | an outline is drawn around each | ok |
| icons-6 | edge [zoom-200, large-font] | `icons` | Zoom of 200 % (half of the width, not under 320 px), the first panel open | nothing is cut or overlapping | ok |
| icons-7 | edge [keyboard-only, escape-midway, tab-back, rapid] | `icons`, `prefix` (api), `suffix` (api), `prevIcon` (api), `nextIcon` (api), `superPrevIcon` (api), `superNextIcon` (api) | Down, Right, Down, Escape, Tab, Shift+Tab on the first field | the value stays, the panel is closed, the focus is back | ok |
| cells-1 | typical | `cells`, `cellRender` (api) | Look at the example | an empty field | ok |
| cells-2 | typical | `cells`, `cellRender` (api) | Open every panel in turn and close it by Escape | each panel is on the screen, no field changes its size | ok |
| cells-3 | middle | `cells` | Change the theme of the site while the last panel is open | the field and the panel take the colors of the other theme | ok |
| cells-4 | edge [rtl] | `cells`, `cellRender` (api) | The example in `dir="rtl"`, the first panel open | the parts are mirrored | ok |
| cells-5 | edge [forced-colors, keyboard-only] | `cells` | Every field focused in forced colors | an outline is drawn around each | ok |
| cells-6 | edge [zoom-200, large-font] | `cells` | Zoom of 200 % (half of the width, not under 320 px), the first panel open | nothing is cut or overlapping | ok |
| cells-7 | edge [keyboard-only, escape-midway, tab-back, rapid] | `cells`, `cellRender` (api) | Down, Right, Down, Escape, Tab, Shift+Tab on the first field | the value stays, the panel is closed, the focus is back | ok |
| panel-1 | typical | `panel`, `open` (api), `pickerValue` (api), `mode` (api), `showWeek` (api), `placement` (api), `container` (api) | Look at the example | four fields and a button | ok |
| panel-2 | typical | `panel`, `open` (api), `pickerValue` (api), `mode` (api), `showWeek` (api), `placement` (api), `container` (api) | Open every panel in turn and close it by Escape | each panel is on the screen, no field changes its size | ok |
| panel-3 | middle | `panel` | Change the theme of the site while the last panel is open | the field and the panel take the colors of the other theme | ok |
| panel-4 | edge [rtl] | `panel`, `open` (api), `pickerValue` (api), `mode` (api), `showWeek` (api), `placement` (api), `container` (api) | The example in `dir="rtl"`, the first panel open | the parts are mirrored | ok |
| panel-5 | edge [forced-colors, keyboard-only] | `panel` | Every field focused in forced colors | an outline is drawn around each | ok |
| panel-6 | edge [zoom-200, large-font] | `panel` | Zoom of 200 % (half of the width, not under 320 px), the first panel open | nothing is cut or overlapping | ok |
| panel-7 | edge [keyboard-only, escape-midway, tab-back, rapid] | `panel`, `open` (api), `pickerValue` (api), `mode` (api), `showWeek` (api), `placement` (api), `container` (api) | Down, Right, Down, Escape, Tab, Shift+Tab on the first field | the value stays, the panel is closed, the focus is back | ok |
| locale-1 | typical | `locale`, `locale` (api), `calendar` (locale), `texts` (locale), `patterns` (locale) | Look at the example | Russian and Chinese | ok |
| locale-2 | typical | `locale`, `locale` (api), `calendar` (locale), `texts` (locale), `patterns` (locale) | Open every panel in turn and close it by Escape | each panel is on the screen, no field changes its size | ok |
| locale-3 | middle | `locale` | Change the theme of the site while the last panel is open | the field and the panel take the colors of the other theme | ok |
| locale-4 | edge [rtl] | `locale`, `locale` (api), `calendar` (locale), `texts` (locale), `patterns` (locale) | The example in `dir="rtl"`, the first panel open | the parts are mirrored | ok |
| locale-5 | edge [forced-colors, keyboard-only] | `locale` | Every field focused in forced colors | an outline is drawn around each | ok |
| locale-6 | edge [zoom-200, large-font] | `locale` | Zoom of 200 % (half of the width, not under 320 px), the first panel open | nothing is cut or overlapping | ok |
| locale-7 | edge [keyboard-only, escape-midway, tab-back, rapid] | `locale`, `locale` (api), `calendar` (locale), `texts` (locale), `patterns` (locale) | Down, Right, Down, Escape, Tab, Shift+Tab on the first field | the value stays, the panel is closed, the focus is back | ok |
| events-1 | typical | `events` | Look at the example | an empty field | ok |
| events-2 | typical | `events` | Open every panel in turn and close it by Escape | each panel is on the screen, no field changes its size | ok |
| events-3 | middle | `events` | Change the theme of the site while the last panel is open | the field and the panel take the colors of the other theme | ok |
| events-4 | edge [rtl] | `events` | The example in `dir="rtl"`, the first panel open | the parts are mirrored | ok |
| events-5 | edge [forced-colors, keyboard-only] | `events` | Every field focused in forced colors | an outline is drawn around each | ok |
| events-6 | edge [zoom-200, large-font] | `events` | Zoom of 200 % (half of the width, not under 320 px), the first panel open | nothing is cut or overlapping | ok |
| events-7 | edge [keyboard-only, escape-midway, tab-back, rapid] | `events` | Down, Right, Down, Escape, Tab, Shift+Tab on the first field | the value stays, the panel is closed, the focus is back | ok |
| compact-1 | typical | `compact` | Look at the example | the three are joined | ok |
| compact-2 | typical | `compact` | Open every panel in turn and close it by Escape | each panel is on the screen, no field changes its size | ok |
| compact-3 | middle | `compact` | Change the theme of the site while the last panel is open | the field and the panel take the colors of the other theme | ok |
| compact-4 | edge [rtl] | `compact` | The example in `dir="rtl"`, the first panel open | the parts are mirrored | ok |
| compact-5 | edge [forced-colors, keyboard-only] | `compact` | Every field focused in forced colors | an outline is drawn around each | ok |
| compact-6 | edge [zoom-200, large-font] | `compact` | Zoom of 200 % (half of the width, not under 320 px), the first panel open | nothing is cut or overlapping | ok |
| compact-7 | edge [keyboard-only, escape-midway, tab-back, rapid] | `compact` | Down, Right, Down, Escape, Tab, Shift+Tab on the first field | the value stays, the panel is closed, the focus is back | ok |
| semantic-1 | typical | `semantic`, `classNames` (api), `styles` (api) | Look at the example | a round field with a blue icon | ok |
| semantic-2 | typical | `semantic`, `classNames` (api), `styles` (api) | Open every panel in turn and close it by Escape | each panel is on the screen, no field changes its size | ok |
| semantic-3 | middle | `semantic` | Change the theme of the site while the last panel is open | the field and the panel take the colors of the other theme | ok |
| semantic-4 | edge [rtl] | `semantic`, `classNames` (api), `styles` (api) | The example in `dir="rtl"`, the first panel open | the parts are mirrored | ok |
| semantic-5 | edge [forced-colors, keyboard-only] | `semantic` | Every field focused in forced colors | an outline is drawn around each | ok |
| semantic-6 | edge [zoom-200, large-font] | `semantic` | Zoom of 200 % (half of the width, not under 320 px), the first panel open | nothing is cut or overlapping | ok |
| semantic-7 | edge [keyboard-only, escape-midway, tab-back, rapid] | `semantic`, `classNames` (api), `styles` (api) | Down, Right, Down, Escape, Tab, Shift+Tab on the first field | the value stays, the panel is closed, the focus is back | ok |
| basic-pick | typical | `basic`, `value` (api) | Pick the 15th, open the panel again | the date is in the field and marked in the panel | ok |
| basic-type | edge [wrong-value, rapid] | `basic`, `value` (api) | Type a day that its month does not have, press Tab | the text is thrown away | ok |
| basic-climb | typical | `basic` | Year, decade, then down again to the days | every panel is as wide as the one of days and on the screen | ok |
| pickers-pick | typical | `pickers`, `picker` (api) | Pick in each of the four | a week, a month, a quarter, a year | ok |
| format-read | edge [long-item] | `format`, `format` (api) | Read the three dates | each text is whole | ok |
| time-pick | typical | `time`, `showTime` (api), `needConfirm` (api) | A day, an hour, OK | the value comes with OK | ok |
| time-read | edge [long-item] | `time`, `showTime` (api) | A date with its time stands in the field | the whole text can be read | ok |
| dates-weekend | edge [disabled-mix, double-click] | `disabled-dates`, `disabledDate` (api) | Press a Saturday twice | nothing is chosen, the panel stays | ok |
| confirm-ok | typical | `confirm`, `needConfirm` (api), `extraFooter` (api) | Pick a day, press OK | the day is confirmed under the field | ok |
| presets-pick | typical | `presets`, `presets` (api) | Press "In a week" | the date is in the field | ok |
| multiple-pick | typical | `multiple`, `multiple` (api), `order` (api) | Add six dates, remove the first by its cross | the tags wrap, the panel follows the field | ok |
| multiple-back | edge [rapid, keyboard-only] | `multiple` | Backspace four times in the first field | no tag is left, the hint is back | ok |
| range-pick | typical | `range`, `value` (range) | Pick the 10th and the 20th | a range under the field, closed | ok |
| range-shade | middle | `range` | The range is chosen, the panel is open again | the days between are shaded | ok |
| range-time | typical | `range-pickers`, `showTime` (api) | Both ends with a time | both texts can be read | ok |
| texts-range-ends | typical | `range-ends`, `placeholder` (range) | Look at the texts of the fields | each can be read whole | ok | B4 (H2 F2 S2 R1) |
| texts-locale | typical | `locale`, `locale` (api) | Look at the texts of the fields | each can be read whole | ok | B4 (H2 F2 S2 R1) |
| range-fixed | edge [disabled-mix] | `range-ends`, `disabled` (range) | Look at the disabled end | it is gray, the other is not | ok |
| range-week | typical | `range-ends`, `disabledDate` (range) | Pick the 10th as the start of a short trip | the 17th is disabled, the 16th is not | ok |
| states-clear | typical | `field-states`, `allowClear` (api) | Press the own cross | the field is empty and keeps its size, the panel is closed | ok |
| sizes-height | typical | `sizes`, `size` (api) | Measure the six fields | a date and a range of one size are equal | ok |
| icons-press | typical | `icons`, `suffix` (api) | Press the own icon | the panel opens | ok |
| icons-arrows | typical | `icons`, `nextIcon` (api), `superNextIcon` (api) | Press the four own arrows | the panel is back at its month | ok |
| panel-button | typical | `panel`, `open` (api), `pickerValue` (api) | Open the panel from the page, go to the next month | July 2026; the next opening by a press is counted | ok |
| events-order | typical | `events` | Pick, then clear, then leave | the calls stand in the list | ok |
| compact-focus | edge [keyboard-only] | `compact` | The keyboard focus on the field in the block | its frame is over the neighbours | ok |
| status-focus | edge [keyboard-only] | `status`, `status` (api) | The keyboard focus on the fields with a status | an outline, or a border that changes by 3:1 | ok |
| v-value | edge [wrong-value, huge, empty] | `value` (api) | An invalid date, a text, an empty one, undefined, the years 5 and 12026 | the wrong ones are empty fields, no error | ok |
| v-value-live | edge [live-change, change-while-open] | `value` (api) | The page changes the value while the panel is open | the field and the mark follow | ok |
| v-picker | edge [wrong-value, live-change, change-while-open] | `picker` (api) | year, then a kind that does not exist, with the panel open | the days | ok |
| v-multiple | edge [many-items, no-items, wrong-value] | `multiple` (api) | Sixty dates, none, two of them wrong | the tags stay in the field | ok |
| v-multiple-one | edge [one-item, long-item] | `multiple` (api) | One tag with a long text, the field not in use | the field is one row high | ok |
| v-multiple-full | edge [many-items] | `multiple` (api) | The tags fill the row to its end | no empty row under them | ok |
| v-format | edge [empty, only-spaces, long-text, rtl, emoji] | `format` (api) | Odd patterns | no error, a long one is cut in the field | ok |
| v-format-fn | edge [wrong-value] | `format` (api) | A function, a new date is typed | the typed text is thrown away, the value stays | ok |
| v-time | edge [live-change, change-while-open] | `showTime` (api) | The time goes and comes while the panel is open | the panel stays on the screen | ok |
| v-time-wrong | edge [wrong-value] | `showTime` (api) | With several dates and with months | no columns of time | ok |
| v-dates | edge [disabled-mix, keyboard-only] | `disabledDate` (api) | Every date is disabled | gray cells, "Today" is off, Enter takes nothing | ok |
| v-dates-live | edge [live-change, change-while-open] | `disabledDate` (api) | Turned on while the panel is open | the cells become gray | ok |
| v-times | edge [disabled-mix] | `disabledTime` (api) | Every hour is disabled | gray hours, OK and "Now" are off | ok |
| v-min | edge [wrong-value, huge] | `minDate` (api) | An invalid date; a date after maxDate; the last date there is | the first limits nothing; the others leave nothing to choose | ok |
| v-max | edge [wrong-value, live-change, change-while-open] | `maxDate` (api) | It moves before the value while the panel is open; an invalid one | the value stays, its day is gray | ok |
| v-max-selected | edge [disabled-mix] | `maxDate` (api) | The chosen day is past the limit | its number can be read on the mark | ok |
| v-confirm | edge [live-change, change-while-open, escape-midway] | `needConfirm` (api) | It is turned off while a date waits | no error, Escape drops the date | ok |
| v-now | edge [live-change, change-while-open] | `showNow` (api) | It goes while the panel is open | no foot is left | ok |
| v-week | edge [live-change, change-while-open] | `showWeek` (api) | It comes while the panel is open | the panel keeps its width | ok |
| v-presets | edge [long-item, only-spaces, empty] | `presets` (api) | Two long labels, an empty one, one of spaces, a short one | each label is whole, on as many lines as it takes | ok |
| v-presets-many | edge [many-items] | `presets` (api) | Forty of them | the panel stays on the screen, the list scrolls | ok |
| v-presets-wrong | edge [wrong-value, disabled-mix] | `presets` (api) | An invalid date, and one that is disabled | both are off | ok |
| v-mode | edge [wrong-value, live-change, change-while-open] | `mode` (api) | decade, then a panel that does not exist | the days | ok |
| v-view | edge [wrong-value] | `pickerValue` (api) | An invalid date | the month of today, no error | ok |
| v-view-live | edge [live-change, change-while-open, huge] | `pickerValue` (api) | It moves to the year 9999 while the panel is open | December 9999 | ok |
| v-placeholder | edge [empty, only-spaces, long-text, rtl] | `placeholder` (api) | Odd texts, also with several dates | a long one is cut before the icon | ok |
| v-disabled | edge [live-change, change-while-open, disabled-mix] | `disabled` (api) | Turned on while the panel is open, with everything else | the panel closes, no cross, the size stays | ok |
| v-readonly | edge [readonly, keyboard-only] | `inputReadOnly` (api) | Typing and Backspace in a read-only field with tags | nothing is removed | ok |
| v-readonly-clear | edge [readonly, touch-only] | `inputReadOnly` (api) | A date is picked in the panel | taken; the field cannot be typed in | ok |
| v-readonly-cross | edge [readonly, no-items] | `inputReadOnly` (api) | The cross of a read-only date, of a range and of one of two tags is pressed | two empty fields, one tag left, no panel open, the fields keep their size | ok | B4 (H2 F2 S2 R1) |
| v-clear | edge [long-text, empty, wrong-value] | `allowClear` (api) | An icon of a long text, an empty one, an empty object | the text is cut, the date can be read | ok |
| v-size | edge [wrong-value, live-change] | `size` (api) | small, then a size that does not exist | the middle one | ok |
| v-size-tags | edge [many-items] | `size` (api) | Tags in the three sizes | the rows wrap, the tags stay inside | ok |
| v-variant | edge [wrong-value, live-change, rapid] | `variant` (api) | underlined and a variant that does not exist, many times | a border on every side | ok |
| v-variant-mix | edge [disabled-mix] | `variant` (api) | Every variant with each status, and disabled | red, yellow and gray in each | ok |
| v-status | edge [wrong-value, live-change] | `status` (api) | error, then a status that does not exist | an error in production as the default, no exception | ok |
| v-prefix | edge [empty, only-spaces, long-text, no-spaces, rtl] | `prefix` (api) | Odd texts, also in a range and with tags | a long one is cut, the date keeps its room | ok |
| v-suffix | edge [empty, only-spaces, long-text, no-spaces, rtl] | `suffix` (api) | Odd texts, also in a range and with tags | a long one is cut, the date keeps its room | ok |
| v-previcon | edge [long-text, wrong-value] | `prevIcon` (api) | A text in place of an arrow (the month before) | the head keeps to the panel | ok |
| v-nexticon | edge [long-text, wrong-value] | `nextIcon` (api) | A text in place of an arrow (the month after) | the head keeps to the panel | ok |
| v-superprevicon | edge [long-text, wrong-value] | `superPrevIcon` (api) | A text in place of an arrow (the year before) | the head keeps to the panel | ok |
| v-supernexticon | edge [long-text, wrong-value] | `superNextIcon` (api) | A text in place of an arrow (the year after) | the head keeps to the panel | ok |
| v-cell | edge [long-text, empty, emoji] | `cellRender` (api) | A long text in the cells of days; nothing; emoji | a text keeps to its cell | ok |
| v-footer | edge [empty, only-spaces, long-text, rtl] | `extraFooter` (api) | Odd texts | a long one wraps | ok |
| v-footer-word | edge [no-spaces] | `extraFooter` (api) | One word of 80 letters, also beside a time | it wraps in the panel | ok |
| v-tag | edge [long-text, no-spaces] | `tagRender` (api) | A long own tag | it stays in the field | ok |
| v-tag-empty | edge [empty, live-change] | `tagRender` (api) | An empty own tag | the field keeps its height | ok |
| v-count | edge [zero, negative, huge] | `maxTagCount` (api) | 0, -3 and 1000000 with three dates | one folded tag; the wrong one hides nothing or all, no error; three tags | ok |
| v-count-live | edge [live-change, wrong-value] | `maxTagCount` (api) | responsive, then nothing | every tag is shown | ok |
| v-rest | edge [empty, only-spaces, long-text, rtl] | `maxTagPlaceholder` (api) | Odd texts | a long one is cut in the field | ok |
| v-order | edge [live-change, wrong-value] | `order` (api) | Off, two of the same day | the order of the page | ok |
| v-open | edge [rapid, live-change] | `open` (api) | Turned twenty-one times | open | ok |
| v-placement | edge [wrong-value, change-while-open, live-change] | `placement` (api) | topRight, then a side that does not exist | under the field, at its left edge, moved in where it would pass the screen | ok |
| v-container | edge [wrong-value, change-while-open] | `container` (api) | A function that gives nothing | the panel is in the body | ok |
| v-locale | edge [live-change, change-while-open] | `locale` (api) | Russian, then English, with the panel open | the names change | ok |
| v-calendar | edge [wrong-value, long-item] | `calendar` (locale) | Names of months and days of forty letters, the week starts on Saturday | the head and the days keep to the panel | ok |
| v-texts | edge [long-text, no-spaces] | `texts` (locale) | Long names of "Today" and "OK" | the foot keeps to the panel | ok |
| v-patterns | edge [long-text, empty] | `patterns` (locale) | A long pattern of the month, an empty one | the head keeps to the panel | ok |
| v-class | edge [wrong-value, empty] | `classNames` (api) | A part that does not exist, an empty class | nothing changes | ok |
| v-styles | edge [wrong-value] | `styles` (api) | Large cells, a value that is no color | the panel shows them, no error | ok |
| r-value | edge [wrong-value, empty] | `value` (range) | An invalid end, the ends in the wrong order, an empty list, an empty text | the wrong end is empty, no error | ok |
| r-value-live | edge [live-change, change-while-open] | `value` (range) | The page empties it while the panel is open | both inputs are empty | ok |
| r-placeholder | edge [empty, only-spaces, long-text, rtl] | `placeholder` (range) | Odd texts at each end | cut before the arrow and before the icon | ok |
| r-disabled | edge [disabled-mix, live-change, change-while-open] | `disabled` (range) | Both, then only the end | the disabled end is gray, the other opens | ok |
| r-empty | edge [keyboard-only, wrong-value] | `allowEmpty` (range) | Both ends may be empty, one is typed, then Tab twice | the start alone is taken | ok |
| r-separator | edge [empty, only-spaces, long-text, rtl] | `separator` (range) | Odd texts | a long one is cut, the ends keep their room | ok |
| r-order | edge [rapid, live-change] | `order` (range) | The 20th, then the 10th, with order and without | swapped; as chosen | ok |
| r-dates | edge [disabled-mix] | `disabledDate` (range) | Every date is disabled | nothing can be chosen, nothing breaks | ok |
| r-times | edge [disabled-mix] | `disabledTime` (range) | Every hour of the end is disabled | the start can be confirmed, the end cannot | ok |
| r-presets | edge [many-items, long-item] | `presets` (range) | Thirty of them, one long, beside two calendars | the panel stays on the screen | ok |
| r-presets-wrong | edge [wrong-value] | `presets` (range) | Invalid ends | the choice is off, no error | ok |
| t-format | edge [empty, only-spaces, long-text, rtl] | `format` (time) | Odd patterns | columns are shown, no error | ok |
| t-hourstep | edge [zero, negative, huge] | `hourStep` (time) | 0, -5 and 1000000 | every number; every number; one number | ok |
| t-minutestep | edge [zero, negative, huge] | `minuteStep` (time) | 0, -5 and 1000000 | every number; every number; one number | ok |
| t-secondstep | edge [zero, negative, huge] | `secondStep` (time) | 0, -5 and 1000000 | every number; every number; one number | ok |
| t-fraction | edge [wrong-value] | `minuteStep` (time) | A step of 1.5 | whole minutes only | ok |
| t-twelve | edge [live-change, change-while-open] | `use12Hours` (time) | It comes while the panel is open | a column of AM and PM, the panel on the screen | ok |
| t-second | edge [live-change, change-while-open] | `showSecond` (time) | The seconds go while the panel is open | two columns | ok |
| t-open | edge [wrong-value] | `defaultOpenValue` (time) | An invalid date | the start of today, no error | ok |
| t-hide | edge [no-items, disabled-mix, keyboard-only] | `hideDisabledOptions` (time) | Every hour and minute is hidden | empty columns, the arrows do not break | ok |
| m-focus | typical | `focus` (method) | focus() from a button | the field has the focus, the panel is closed | ok |
| m-focus-rapid | edge [rapid] | `focus` (method) | focus() five times | the focus is in the field | ok |
| m-focus-disabled | edge [disabled-mix] | `focus` (method) | focus() of a disabled field | nothing happens, no error | ok |
| m-blur | typical | `blur` (method) | blur() with the panel open | no focus, the panel is closed | ok |
| m-blur-rapid | edge [rapid] | `blur` (method) | blur() after each of five | no focus, no error | ok |
| m-blur-other | edge [wrong-value] | `blur` (method) | blur() while another element has the focus | that one keeps it | ok |
| layout | edge [long-text, rtl] | `value` (api), `multiple` (api), `value` (range) | In a crowded flex row, beside a button, in a compact block, in a line of text, in both directions | every field keeps to its place | ok |
| compact-input | edge [long-item] | `compact`, `value` (api) | A date and a range beside an Input in a compact block of 404 px | the dates can be read | ok |
| r-separator-rtl | edge [rtl] | `separator` (range) | A text and the arrow in `dir="rtl"` | the letters are not mirrored, the arrow points back | ok |
| low-window | edge [zoom-200] | `time`, `range-pickers` | A window of 320 px in height, the panel with a time | every part of the panel can be reached by scrolling | ok |
| s-given | edge [change-while-open] | `value` (api), `extraFooter` (api) | Hour 11 waits for OK, a button of the application in the panel sets 20 January, noon | the field shows the new date at once, OK does not bring 11 back | ok | A14 (H1 F3 S1 R2) |
| s-unread | edge [wrong-value, keyboard-only] | `needConfirm` (api), `showTime` (api) | Hour 11 waits for OK, "99" is typed over it, Enter | OK is off, the application keeps 9 o'clock | ok | A7 (H1 F2 S1 R1) |
| s-form | middle | `value` (api) | Enter in the field of a form: closed, with "99", with a date; then the submit button | the form is sent once, by the button | ok | A10 (H1 F2 S2 R1) |
| s-now | typical | `showNow` (api), `format` (api) | "Now" with `YYYY-MM-DD HH:mm`, then OK | the application gets the minute that the field shows, with zero seconds | ok | A23 (H2 F2 S1 R2) |
| s-double | edge [double-click] | `showTime` (api) | A double click on hour 12, then OK | 12:00:00 is taken | ok | B4 (H2 F2 S2 R1) |
| r-focus | edge [keyboard-only] | `showTime` (api) | With the keys: Down at the end of a range of 10 January, 9:00 to 17:00 | the focus stands on the day of the end; its hour in the column is 17 | ok | B4 (H2 F2 S2 R1) |
| r-preset | middle | `presets` (range), `disabled` (range) | The end, 10 January 17:00, is disabled; the presets 12 to 14 January and 5 to 8 January | the first cannot be pressed, the second gives the start 5 January; the end is not changed | ok | A7 (H1 F2 S1 R1) |
| f-bind | typical | `value` (range) | A range bound to a variable with no value yet; the 10th and the 20th of January 2020 are pressed | two empty inputs, then 10 and 20 January in the inputs and in the variable | ok | A10 (H1 F2 S2 R1) |
| f-week | middle | `locale` (api), `calendar` (locale) | Two English fields on January 2020: the weeks of the first start on Monday, of the second on Sunday | the 10th stands under "Fr" in both; the first cells are 30 and 29 December | ok | A7 (H1 F2 S1 R1) |
| f-double | edge [double-click] | `value` (api) | On 10 January 2020 the months are opened and May is pressed by a double click | the days of May are shown; the field and the application keep 10 January | ok | A7 (H1 F2 S1 R1) |
| f-away | edge [keyboard-only, change-while-open] | `value` (range) | The start is typed over as 2020-01-05, another window takes the focus and gives it back, then Down | the text stays, the panel is open, the focus stands on 5 January | ok | A7 (H1 F2 S1 R1) |
| f-away-half | edge [escape-midway] | `value` (range) | Half of a date, "2020-01-", is typed over the start, another window takes the focus and gives it back | the half stays in the field | ok | B4 (H2 F2 S2 R1) |
| f-required | middle | `value` (range) | A required range in a form: Send, then the 10th and the 20th are pressed | both inputs say that they are required, and after Send that they are wrong and why; the dates take it back | ok | A7 (H1 F2 S1 R1) |
| f-view-bind | middle | `pickerValue` (api) | `bind:pickerValue` with an empty variable: open, the next month, Escape, open again | opening alone writes nothing; the variable gets the next month, and the present one at the second opening | ok | A22 (H2 F2 S1 R1) |
| f-view-kept | edge [change-while-open] | `pickerValue` (api), `onpanelchange` (api) | The page writes the month back in `onpanelchange`, without `bind:`: the next month, Escape, open again | the panel shows the next month again | ok | B7 (H2 F3 S1 R1) |
| f-ring | edge [keyboard-only] | `picker` (api) | With the keys: Down into the chosen week of 10 January 2020 | the ring of the 10th has the color of its number, not of the filled row | ok | B4 (H2 F2 S2 R1) |
| f-paste | middle | `value` (api) | 2020-03-05 is put into the closed field that holds 10 January, then Down | March 2020 is shown and the focus stands on the 5th | ok | A22 (H2 F2 S1 R1) |
| f-end | typical | `value` (range) | With the keys: Down at the end of 10 to 20 January 2020 | the focus stands on 20 January | ok | B4 (H2 F2 S2 R1) |
| f-width | middle | `format` (api), `showTime` (api) | Fields as wide as their content: with a time, with 12 hours, a long date, a range with a time | every text is whole | ok | B4 (H2 F2 S2 R1) |
| f-weeks | typical | `picker` (api), `value` (range) | A range of weeks from 8 to 22 January 2020 | two filled rows without a band, the seven days of 12 to 18 January shaded between them | ok | B4 (H2 F2 S2 R1) |
| f-preview | typical | `value` (range) | The range is 10 to 24 January 2020: the 8th is pressed as the start, the pointer stands on the 16th, then a press | 9 to 15 are shaded and nothing after; the press gives 8 to 16 | ok | A19 (H2 F1 S1 R1) |
| f-today | edge [forced-colors] | `value` (api) | The days of the present month, also in forced colors | today alone has a frame | ok | B7 (H2 F3 S1 R1) |
| f-typed-tag | middle | `multiple` (api) | With several dates 2020-01-15 is typed and the 12th is pressed | both are tags, the application is told once | ok | A7 (H1 F2 S1 R1) |
| f-drawer | edge [zoom-200] | `showTime` (api) | A date with a time in a drawer, in a window of 568 px in height | the whole panel is in the window and OK in sight; the last hour is reached by scrolling | ok | A10 (H1 F2 S2 R1) |
| f-limit | typical | `maxDate` (api), `pickerValue` (api) | No value, the last day is 31 December 2008: open, then the month before | December 2008, "next" is off; then November 2008 | ok | B4 (H2 F2 S2 R1) |
| f-month | middle | `disabledDate` (api) | Nothing before 10 January 2020: the months of 2020, then of 2019 | no month of 2020 is off, every month of 2019 is | ok | B4 (H2 F2 S2 R1) |
| f-same | typical | `value` (api), `onchange` (api) | The 10th, held with 9 o'clock, is pressed again | no `onchange`, the application keeps 9 o'clock | ok | A7 (H1 F2 S1 R1) |
| f-once | typical | `onpanelchange` (api) | The months are opened and May is pressed | one call for the months, one for May with the days | ok | C7 (H3 F2 S1 R1) |
| f-name | middle | `picker` (api) | The names that the months give to voice control | each holds the text of its cell: "Jan 2020" for "Jan" | ok | B7 (H2 F3 S1 R1) |
| f-cursor | typical | `value` (api) | On 10 January 2020 the next month is pressed, the focus goes to the first day of February, Enter | 1 February is chosen in the field and in the application | ok | A7 (H1 F2 S1 R1) |
| f-typed-time | middle | `showTime` (api), `value` (api) | 2020-03-05 14:30:00 is typed over 10 January, minute 45 is pressed, then the 12th and OK | the column marks 14; the typed day and hour are kept, then the typed time | ok | A7 (H1 F2 S1 R1) |
| f-reset | typical | `value` (api), `value` (range) | A native form with a date and a range that the application holds is reset | every field still shows the date that is held | ok | A7 (H1 F2 S1 R1) |
| f-reset-typing | middle | `value` (api) | The form is reset while 2020-03-05 is being typed over 10 January, then Tab | the typed text goes, 10 January is shown and kept | ok | B7 (H2 F3 S1 R1) |
| f-label | typical | `value` (range), `id` (range) | The label of a range in a form is pressed | the start has the focus | ok | B4 (H2 F2 S2 R1) |
| v-status-item | edge [empty, live-change] | `status` (api) | In an item with an error: no status, `status=""` and a warning; then the error goes | red, plain, yellow; then plain, plain, yellow | ok | A19 (H2 F1 S1 R1) |

<!-- three-views runs: basic-1=29b8885b8526 basic-2=30ba04916233 basic-3=cc31eb814fb8 basic-4=02eeada22188 basic-5=da12caa9ab3a basic-6=3de7a00f290d basic-7=a094e6ff4a03 pickers-1=79a6717fadea pickers-2=ed4c28786495 pickers-3=34437142acb7 pickers-4=5f2e4e1c6087 pickers-5=331082a3cd76 pickers-6=9a55a1fd3f71 pickers-7=d321912232e0 format-1=35165660877e format-2=d099395537e3 format-3=0eaaeb7b7aa6 format-4=fc634209ef19 format-5=caf9370231a0 format-6=a101b3f0fd72 format-7=273f622208e8 time-1=4e35f158a85e time-2=e6048551af8c time-3=028b16c38627 time-4=eafc4b36b03b time-5=876fc26ddd28 time-6=d3411459cb77 time-7=6b4277528663 disabled-dates-1=1e92369599dd disabled-dates-2=1f90012dc395 disabled-dates-3=17f2091c6330 disabled-dates-4=1fdcfe2f3d50 disabled-dates-5=45ec98d03107 disabled-dates-6=1e1398281aa7 disabled-dates-7=b783229b24c3 confirm-1=bc2a73260703 confirm-2=3ec98841715f confirm-3=ad735485976a confirm-4=debe90e6a8ba confirm-5=32e9096a2f92 confirm-6=a15f2bb49075 confirm-7=690f5462fb0f presets-1=0e1813aa7ccf presets-2=8e02237466f8 presets-3=e358f0ad1926 presets-4=826841f2194a presets-5=d2425a29f19e presets-6=70e3854a795f presets-7=8a0460b7b4e5 multiple-1=ec250fac2027 multiple-2=3a549aba1d51 multiple-3=4ac8cb662941 multiple-4=ba8e370d15f7 multiple-5=2bc1ec42c6b8 multiple-6=a1c08dda9954 multiple-7=5a629917620c range-1=e658ea21b8a1 range-2=793af45a2570 range-3=7a6755945c77 range-4=83a7fa609735 range-5=aa2000507725 range-6=f27b4cc65566 range-7=5c1bd865d4a6 range-pickers-1=f29117f2488c range-pickers-2=f031a67f1327 range-pickers-3=4d8fc754d013 range-pickers-4=6cdb837fcf5b range-pickers-5=c44a0d28dd2b range-pickers-6=2d165da185de range-pickers-7=83e22648414e range-ends-1=3995f5e0ac1d range-ends-2=73ee7d113308 range-ends-3=feb51c3313b3 range-ends-4=2aac2e59aaad range-ends-5=67cceb54efe0 range-ends-6=3fa7d941141a range-ends-7=657b80db69d1 field-states-1=806b18d61008 field-states-2=aff8ee064d70 field-states-3=57f0a873aded field-states-4=4e8ca83d5b4d field-states-5=a8d14fd445e1 field-states-6=7575cd61296f field-states-7=3ecf91cc5f76 sizes-1=69d7f928e3b2 sizes-2=30b6e12ab6b6 sizes-3=73cb7aeeb7eb sizes-4=4bc784fa7664 sizes-5=e474c422f940 sizes-6=6f7e5bcffe24 sizes-7=9e6abe357794 variants-1=dbdc3db8e869 variants-2=05e2ee12c863 variants-3=9b91eef071d9 variants-4=776609069299 variants-5=66e80aea0aec variants-6=6151a9bb9b43 variants-7=f40ea3eb13f9 status-1=5d6814450f68 status-2=6c501c3a0d33 status-3=0c880751544c status-4=8eb57091f8c8 status-5=31052984d758 status-6=2a4bfb7be260 status-7=852ea9768108 icons-1=945140ff8ac8 icons-2=4689481d8aa9 icons-3=ebae45617b70 icons-4=4cd9eba7523a icons-5=e35dae44de9d icons-6=1460d7504a32 icons-7=c9bf3d89bf07 cells-1=509e233afeb4 cells-2=a885305567c6 cells-3=e3532ea86a7f cells-4=d1800b4faa27 cells-5=524b2e590ff5 cells-6=589d469797b8 cells-7=fb4cb086374d panel-1=64b5fd816c62 panel-2=d53f7bdf6a85 panel-3=b3de40d64d09 panel-4=36e00b9158e3 panel-5=ec950ccbf5f3 panel-6=205e3952b275 panel-7=d06c0009a536 locale-1=deb90ce1efce locale-2=b091cef08880 locale-3=368d809e7b3c locale-4=2dc52d34eb66 locale-5=b0353f9a1fbc locale-6=12c915eeb04e locale-7=d26b0224c287 events-1=ff6c20528514 events-2=1b30b1658122 events-3=f699cd16d415 events-4=7700bc0a328c events-5=035c17e24dfb events-6=dacf6a0c4c54 events-7=910abe8c3ee4 compact-1=5646f95d4942 compact-2=f35ea9f2539e compact-3=44406056d5c9 compact-4=2756b8860d83 compact-5=e60c08f14a08 compact-6=d65d961de808 compact-7=698b8b3dc9e1 semantic-1=8a3d54bd607b semantic-2=423aa3a4fbdf semantic-3=bc40f85f374d semantic-4=cb7fa8be2675 semantic-5=fce404a0289d semantic-6=33c8b78cf865 semantic-7=d72263dd1497 basic-pick=5a868e653311 basic-type=b0a2913bc910 basic-climb=8a066f0bb673 pickers-pick=5fefd0839c5f format-read=fa7203af1f0c time-pick=0f3d011531e6 time-read=fb1b27a5118c dates-weekend=9550dab916c8 confirm-ok=2d398cee8e22 presets-pick=86881dd78ec7 multiple-pick=73b108a1beff multiple-back=b2a868143f34 range-pick=0b0d7c5413bf range-shade=2d41e4cc6c00 range-time=e2937a3875d3 texts-range-ends=daa46977797a texts-locale=a7c3fbae9fa5 range-fixed=d5e063f01530 range-week=331cf0412cc9 states-clear=8603208a37b4 sizes-height=6e891301aef9 icons-press=c25c6eb181ab icons-arrows=bfe42bd00c14 panel-button=1c7277dc5d22 events-order=e828aa24d16d compact-focus=6d0a8400370d status-focus=3c505c4009cb v-value=759f8b15decc v-value-live=755ab8e69270 v-picker=c42a9af9a2d4 v-multiple=425965061139 v-multiple-one=b56111913712 v-multiple-full=9c07c6d253c4 v-format=82e10a5385ea v-format-fn=53f8e036abab v-time=381930792a5b v-time-wrong=4603d66ed778 v-dates=d496dbe90bf9 v-dates-live=0400ca891508 v-times=40675390e02a v-min=b37564554db8 v-max=d4352fcc3441 v-max-selected=0cb62c730db6 v-confirm=0ff1282cab06 v-now=678850749384 v-week=c6164515497d v-presets=eb639c67693d v-presets-many=9d64a152c1a7 v-presets-wrong=521c30b2286a v-mode=4c1e31e54191 v-view=001eb3481368 v-view-live=fc67fc4ef5ce v-placeholder=dcc16151f011 v-disabled=e44e91f66b25 v-readonly=7f1b2841521d v-readonly-clear=4e1463de6055 v-readonly-cross=ce328720dea2 v-clear=83f67b847a82 v-size=93a0f3a9b436 v-size-tags=9eae2e16a4e6 v-variant=369b32ffc975 v-variant-mix=f48ad0173a0c v-status=4c67ae1f6fd9 v-prefix=45efbe35bac7 v-suffix=7d6d2cdeb03f v-previcon=51c1c10884eb v-nexticon=c915372c48e0 v-superprevicon=d666c7025f47 v-supernexticon=4b65deeeed22 v-cell=bbcf0b77e01b v-footer=3e1743f9dd6c v-footer-word=6f47ed3dd602 v-tag=64897e081e6d v-tag-empty=a729419ce184 v-count=8a4054090a15 v-count-live=ec5ca838a406 v-rest=e602a5031977 v-order=bb1b9bffe145 v-open=3409ce96daaf v-placement=83341b43d4b9 v-container=6b64e99b5f5b v-locale=7e2e98790814 v-calendar=2f9d4c6864c3 v-texts=30864a4a477b v-patterns=34199873d1a4 v-class=09f90a933f06 v-styles=6c4607bafd46 r-value=08726a3513af r-value-live=89ce1ac66b05 r-placeholder=af142ffb87d6 r-disabled=d0bf0b8d7baf r-empty=cd921aad896a r-separator=f881fbc8a4b0 r-order=6a4994d0af9e r-dates=ab5ca56d5bbe r-times=4b827e311f0e r-presets=7ee6a55d2c9d r-presets-wrong=580003e14961 t-format=c01462876f0f t-hourstep=39c72d3376c7 t-minutestep=d824d6312dc7 t-secondstep=262c02651575 t-fraction=1817dc7a3f0c t-twelve=42d2c2ed1383 t-second=068032eb69bc t-open=4025a4f73fa5 t-hide=3863bab8d18c m-focus=73b7c3b7d0ba m-focus-rapid=1df50e4824e0 m-focus-disabled=d0243bcda4c3 m-blur=5e951027d0d7 m-blur-rapid=c9d15cc75ceb m-blur-other=b0b7838c1d07 layout=969f8070e66c compact-input=eec63d50133e r-separator-rtl=c5d46da86c10 low-window=307133477c45 s-given=a3ed1e0fd7bd s-unread=9047420221ae s-form=1bfce63c45e2 s-now=7198433564ae s-double=b2ed54bbc7f6 r-focus=75b0f45dc7fe r-preset=e2a1315dad2c f-bind=3230ef29ccdf f-week=9af1d494f7c9 f-double=cad895b76748 f-away=1b3ccfafb30b f-away-half=8bee8c913170 f-required=0ea78af84486 f-view-bind=aac62c042d99 f-view-kept=71be90016ad7 f-ring=2931d1ef07ab f-paste=760689adca10 f-end=ec49c74df326 f-width=a13769a1b109 f-weeks=70876fc35020 f-preview=1508e35bc7a1 f-today=f587d8f53cfe f-typed-tag=67f13e1e3a60 f-drawer=c130f0445ee0 f-limit=ffe4a226bcde f-month=4aa0e6658169 f-same=453c551c5edb f-once=415f28d58c21 f-name=6198b59a1b95 f-cursor=a40cfdbc81f1 f-typed-time=9516055ec997 f-reset=b79ddbde16a1 f-reset-typing=b73422ab5652 f-label=c2c2270b4148 v-status-item=2e9f488bd07a -->
