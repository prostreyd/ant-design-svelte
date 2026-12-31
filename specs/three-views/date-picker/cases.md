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

<!-- three-views runs: basic-1=79b18d3fb180 basic-2=8285c50008f9 basic-3=2c7d27c818e4 basic-4=5867fbc3e15b basic-5=a24fc5ca5533 basic-6=80bd4218148b basic-7=4e83fe466601 pickers-1=e69f368f5c82 pickers-2=a8021941c617 pickers-3=e46a4eb43b36 pickers-4=e1e1234cb82f pickers-5=bdfadee2ffe8 pickers-6=2da0adb7ee8a pickers-7=5aeaa425477a format-1=459297b74b34 format-2=81f4d27049be format-3=03945b0b690e format-4=21c9d6850e21 format-5=93c60fed016a format-6=3e20d81aa5bd format-7=b2c080b900bf time-1=c2806a4bf309 time-2=d4a92e2f5f87 time-3=99b223159698 time-4=7e4ea5ebca0c time-5=4f458889325d time-6=48094cc2f25b time-7=f69dbb9a45d1 disabled-dates-1=e54d2f24554b disabled-dates-2=466a728c34e9 disabled-dates-3=e5642aed55b0 disabled-dates-4=b4ea3b71bcaa disabled-dates-5=6fa1a10e2eb6 disabled-dates-6=1bb63235fbd6 disabled-dates-7=701ca0579b59 confirm-1=13ef64bef5cf confirm-2=09e87e047d02 confirm-3=f3d123bcd303 confirm-4=6762fd7ab253 confirm-5=fa4f04988004 confirm-6=d256c9450f13 confirm-7=7732c9d73ece presets-1=4b3fc4028d4e presets-2=486888be2144 presets-3=d27250a1412e presets-4=6ab99d13d1f8 presets-5=c89a61f0df90 presets-6=0ba4b412c951 presets-7=7865f6c09b5f multiple-1=560099d1b336 multiple-2=7d9ed89ea629 multiple-3=fadd8f9dd05d multiple-4=2f1a5c6b4339 multiple-5=92b13d553b86 multiple-6=f10330fca286 multiple-7=0ef898994335 range-1=9b6e16520f56 range-2=335f6bb6781e range-3=2427dce0ee7b range-4=3c71d858c99e range-5=5b091ea069cc range-6=89cb274b6a98 range-7=8adf0f440f52 range-pickers-1=fb0cee086c31 range-pickers-2=fa35b7180ce9 range-pickers-3=1e7c5dfa4256 range-pickers-4=a368f3bf100b range-pickers-5=d05a8305bece range-pickers-6=8c1aa7ed8f47 range-pickers-7=11560e069381 range-ends-1=3bd325aa65c5 range-ends-2=160c7bd4009d range-ends-3=4ad1a4640dff range-ends-4=7c6dda6d561d range-ends-5=537962e1d116 range-ends-6=4f1a39251913 range-ends-7=5f68fec44e5a field-states-1=be85de9a527d field-states-2=1f8a2c35df5b field-states-3=d50c8c4b028f field-states-4=7b0e4ae060bd field-states-5=9f61b865d728 field-states-6=cd73f1463d5c field-states-7=30d1a47e2d10 sizes-1=8e6ce77a776d sizes-2=7732ff17c4e8 sizes-3=1a9f9291ffb0 sizes-4=88f94a403461 sizes-5=5655476bdae3 sizes-6=e625bf0339b5 sizes-7=698b7f0cb305 variants-1=0a9f614fcddf variants-2=cbb4de195a19 variants-3=94f0dfa50117 variants-4=71706e4fcb93 variants-5=d112fb20c29d variants-6=cdfb447d088a variants-7=f79f4f81d694 status-1=c2bb32cd5367 status-2=b0b8715fa311 status-3=9d7ef548260e status-4=b166f5e20e1f status-5=7fe23cec392c status-6=918befdf7bd3 status-7=44cd72e06c15 icons-1=c54dbcb4fbe4 icons-2=892e7fea0a1e icons-3=7a7e8c1b8ca5 icons-4=1d5311b15c08 icons-5=f69cab861481 icons-6=8ce1f7bc2220 icons-7=122e45360aa7 cells-1=be06ee92e09e cells-2=290c2b7a0660 cells-3=0891004ecdea cells-4=6a6439bb3281 cells-5=9d5d97037c4a cells-6=3afaf5d52582 cells-7=a77a2ef85f59 panel-1=2275f97556e7 panel-2=06af8a675fd1 panel-3=35daa477928a panel-4=5d75051095c3 panel-5=cc02b10f88a1 panel-6=2f1e558a8759 panel-7=ece80531e862 locale-1=244d3babaafa locale-2=2156eb6512e2 locale-3=f895a408d012 locale-4=13beb12400b9 locale-5=35010802cde2 locale-6=b8a372656f1e locale-7=6de4d3bb7397 events-1=ac0a31ec4c78 events-2=13e58e96509a events-3=67449056aa28 events-4=57c9d039a677 events-5=45bafc09dbc8 events-6=006a73adc9ca events-7=18488a010de1 compact-1=3f5eda02d93a compact-2=4e5467299981 compact-3=9653c9a067dd compact-4=96306e7eda57 compact-5=e35c9ccc884d compact-6=5e28863a538b compact-7=70078ac2a218 semantic-1=9f9a1e92b448 semantic-2=42ce31e2b06a semantic-3=b378debe947b semantic-4=f97bf6129911 semantic-5=891faf7a68b8 semantic-6=d5faede4c108 semantic-7=96d3e64ed3b6 basic-pick=0dc904e645c9 basic-type=c1c243423799 basic-climb=fbfc39ffe73c pickers-pick=857dfec1b667 format-read=6621695c1fcb time-pick=6a7db5d26322 time-read=d66f64dbce98 dates-weekend=f1d50b5a4fc5 confirm-ok=549b7897174e presets-pick=01b48d3c25ec multiple-pick=e6741ba3cc88 multiple-back=8247a4eb618d range-pick=6a6ca1cb2dc6 range-shade=265290bc7ec2 range-time=69f55c4665b2 texts-range-ends=77767028d5c0 texts-locale=1c847734442e range-fixed=58439e5cc5bd range-week=49ed274c09a8 states-clear=94502ffd766e sizes-height=12dc5b910f48 icons-press=b1a800772070 icons-arrows=064a7474f7a7 panel-button=eeafaeec80ea events-order=5cb6b8bfb06d compact-focus=68c6fdb3c85b status-focus=aabb0b6d8025 v-value=2bfc0172d168 v-value-live=fafd4d1f653c v-picker=8ba1b8a50d64 v-multiple=27864e57cb53 v-multiple-one=ebbd1870efd0 v-multiple-full=361dca81560e v-format=5a356e36c284 v-format-fn=6878301561cf v-time=dea4174bbf66 v-time-wrong=696c713901ad v-dates=1075401e122b v-dates-live=93938c9dfe48 v-times=1985f11cda45 v-min=9cb3a01626fb v-max=ad707add9b56 v-max-selected=503b5767040c v-confirm=5c86cf9d7f6d v-now=daab8b5ef8cc v-week=dc0e1adce18d v-presets=1a9fc0a480c4 v-presets-many=65894006d4ea v-presets-wrong=92d456e34395 v-mode=1cdac14d3bfd v-view=b78927c3ba51 v-view-live=0ba4df9c63a5 v-placeholder=ac009dac53b7 v-disabled=23f22d645aa4 v-readonly=d5a546511c88 v-readonly-clear=dc923941e482 v-clear=9268659688a3 v-size=6e80bfb872e6 v-size-tags=e7be7fe82aab v-variant=174210f81b8d v-variant-mix=e62e803be5d2 v-status=adf93affcbfc v-prefix=f0b42f452fd9 v-suffix=115df016f236 v-previcon=3fc279db2675 v-nexticon=7c7616cc617d v-superprevicon=49b8f2950d0b v-supernexticon=4d45ee4d1fab v-cell=2956781c82b7 v-footer=7a2c39ed4583 v-footer-word=d0987c944a59 v-tag=04b93f8dfa2c v-tag-empty=456a4302fe6a v-count=43159c2091c3 v-count-live=0e758c133624 v-rest=0d6f2e65dae9 v-order=e6ab8a3c6d26 v-open=5e366fe90216 v-placement=c1c517c2a6c7 v-container=165b88c45a8e v-locale=35d2d01cef83 v-calendar=409dd8c99119 v-texts=3553b65e7939 v-patterns=a0d90e7020cd v-class=31fbf8e991bd v-styles=61afbda6b947 r-value=1d61044fc749 r-value-live=f1fd33990b2e r-placeholder=c3e648e9ee7d r-disabled=84e90766a99e r-empty=70ac941a7748 r-separator=a8beaa501926 r-order=e7c2b7a42023 r-dates=ec5f6f5b2424 r-times=ed41c2b93ef5 r-presets=adc8f9d901da r-presets-wrong=d386ae9de90c t-format=e32c1c5dbb6c t-hourstep=7413740764ee t-minutestep=8b146a6de7a8 t-secondstep=b9a8e286ddee t-fraction=59534337ae76 t-twelve=919b9ace03a1 t-second=b000e675d1b0 t-open=df433b159de9 t-hide=57aa678f66af m-focus=5ba6c7a1e036 m-focus-rapid=c1a9c06ecd15 m-focus-disabled=d84e750279d2 m-blur=42f4a278598f m-blur-rapid=9926f002326c m-blur-other=c57843d043bc layout=ed8111b56ffe compact-input=c82633b6592d r-separator-rtl=a6bb936db9e5 low-window=9e8da87cac69 s-given=3bc88badb047 s-unread=6ccf1bcccdee s-form=c6ba4c85eb5e s-now=f471e54346cf s-double=6dd42d31ef24 r-focus=36ed2c69258f r-preset=197ac7021e4d f-bind=c2891de24f99 f-week=512d39b042f1 f-double=e609b8715922 f-away=07307468ba7c f-away-half=ebf3e76e07d6 f-required=bc28232b4572 f-view-bind=f8430a38de37 f-view-kept=ab9bed5a5364 f-ring=352ef0665e1b f-paste=c5dbb46eee16 f-end=c6c5c6bb6814 f-width=1a020a3f9270 f-weeks=fcbc4de66f72 f-preview=c57de24bef82 f-today=8576f0a9bb82 f-typed-tag=00dcdde2029b f-drawer=3d4aa7c1eb94 f-limit=d6ecd6c4ec89 f-month=aeac3b394fa7 f-same=10e775690ce4 f-once=1721a2ba0495 f-name=b9e9fe0aa388 f-cursor=e2dd1d4d9671 f-typed-time=f7149628b5f3 f-reset=afb59db9cb83 f-reset-typing=a619311fc6de f-label=36ef172085e8 -->
