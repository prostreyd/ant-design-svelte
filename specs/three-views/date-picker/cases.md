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
| v-presets | edge [long-item, only-spaces, empty] | `presets` (api) | Long labels, an empty one | cut in their place | ok |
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

<!-- three-views runs: basic-1=f9ffea865b05 basic-2=2832fdfe58f2 basic-3=7c3d590a2197 basic-4=1a523e1d7d48 basic-5=e29a12860884 basic-6=cee1fc3d1141 basic-7=7f80dff7ae34 pickers-1=b09c292745ce pickers-2=005ba1ea49e5 pickers-3=bc3ba41d8651 pickers-4=e0e52e8ef109 pickers-5=f69a3a06626e pickers-6=77e0d1de220d pickers-7=4328d6ca6a19 format-1=d467fe733124 format-2=4cd10b26ffc8 format-3=fda466f18856 format-4=09531b7821e3 format-5=1ae5f853fed8 format-6=59818ea36695 format-7=78c8d59e2bdf time-1=fa00e81c3233 time-2=6993d70ccafa time-3=d9ee9f54b6e0 time-4=d4b8a9daa38d time-5=d97ea1bbe7f4 time-6=8b5351fe24b0 time-7=7f3ad0f08283 disabled-dates-1=f441955c63e7 disabled-dates-2=a2aa08bc10c7 disabled-dates-3=2c4241ad6ceb disabled-dates-4=7057e8decdb7 disabled-dates-5=123f40cd6d18 disabled-dates-6=eb7b04d8d0a7 disabled-dates-7=5bacfa047abb confirm-1=f3d6c579fccc confirm-2=e37c1f24f053 confirm-3=6597c0cd7ce4 confirm-4=d36058832235 confirm-5=e149e44955ab confirm-6=4cbd48187b82 confirm-7=17069005fdc6 presets-1=83c375610f0c presets-2=f494a3be5c01 presets-3=faed5fc100f8 presets-4=e3294290aae7 presets-5=9cc134b46e1a presets-6=7b88529d2f76 presets-7=04916a250fd8 multiple-1=8f54358b469b multiple-2=6b75d4aa96cc multiple-3=3379a491dffd multiple-4=f2282c09a208 multiple-5=6af505cb1b89 multiple-6=3fd475b1112f multiple-7=932afd67281c range-1=2543aab226a6 range-2=c13ff66884a5 range-3=8afcad3bba3d range-4=cdc4e0a6c0fc range-5=60f1cfde73bd range-6=9c3abe5057a7 range-7=8d0187f05616 range-pickers-1=3bf72f785ee1 range-pickers-2=af28d22f6d48 range-pickers-3=25aecbca650f range-pickers-4=ac650ad51b38 range-pickers-5=167c3164aeec range-pickers-6=4b285b4549ad range-pickers-7=0f8b11924b48 range-ends-1=9e250e390e59 range-ends-2=41a763570504 range-ends-3=3926b5faeb6b range-ends-4=b2582f664a6e range-ends-5=c8f05022f3ea range-ends-6=2de3c4c6b9d5 range-ends-7=e5179afeb347 field-states-1=cea954b8d6f3 field-states-2=f3881896e22c field-states-3=e6a57af8e742 field-states-4=77ea50706b54 field-states-5=5f9f7d24288f field-states-6=e197bb4b03c4 field-states-7=01edff52e3ec sizes-1=d1d9d0da813c sizes-2=d4aebd93d3ab sizes-3=d909a1a58bf2 sizes-4=30e4b2400793 sizes-5=c90172eced58 sizes-6=312aff9f014c sizes-7=11d36ed0a029 variants-1=bf6b58f426d3 variants-2=633264989e62 variants-3=329c9f978833 variants-4=8f06e4541200 variants-5=dface9f35491 variants-6=b2700fe36dd1 variants-7=d084fb862048 status-1=2731afbb5e67 status-2=b170db09784b status-3=f404f7cd51cf status-4=b7ebefcf3b84 status-5=cb716991f02d status-6=ebd6152157a5 status-7=6fbe131cd915 icons-1=0bb7a7c50596 icons-2=19a064e29d0d icons-3=b8f4f58030ed icons-4=d19235918707 icons-5=72b88dcb7f10 icons-6=7e689587bcf7 icons-7=7ff1bfbb78cc cells-1=12564a533f2c cells-2=4d46e9d667a5 cells-3=dd03736d05a5 cells-4=30d7d84ac854 cells-5=13ac1424ede2 cells-6=1dadc23f14f0 cells-7=eeff66b02cac panel-1=07c91f9bbc4c panel-2=804d2e8af5ae panel-3=f875f3f8f250 panel-4=492491f40046 panel-5=9fdd07aba061 panel-6=ac90e256c648 panel-7=31231a8ee51a locale-1=ce99f0529710 locale-2=5e60fbe775ca locale-3=389a5b1eb9a9 locale-4=1e53d4905557 locale-5=841d65643919 locale-6=de3987db3c7a locale-7=c2f981e5353d events-1=17b3f49217e9 events-2=1ec90d9cca2f events-3=0a768f0447ed events-4=f4b84e8f3ac5 events-5=3abae58e6e82 events-6=4392b6713bc2 events-7=66111c359450 compact-1=9e912ee01d2a compact-2=12459b591252 compact-3=a139fb4a9b93 compact-4=34197e5a9cd4 compact-5=9b36e73a2abd compact-6=a38e7e3b3804 compact-7=ea28c76128d4 semantic-1=9ae2b9011dfb semantic-2=457bc47c5af8 semantic-3=127d8a9d6b13 semantic-4=d53a11fd994b semantic-5=26aa81a54f5a semantic-6=12098c4e2dfe semantic-7=be6009b2ddeb basic-pick=e8a9e74ee1ae basic-type=8a008d6f14c0 basic-climb=784210b10f5c pickers-pick=612155bb4efe format-read=3b00a25a6fa3 time-pick=800d5c2bb59d time-read=fcaac80a4b78 dates-weekend=7dad72f3d5d8 confirm-ok=a34447a92947 presets-pick=da21633731ad multiple-pick=52223ce2e6f2 multiple-back=a354a371343e range-pick=b8a20d7070a0 range-shade=52932af004a8 range-time=b0b569dd7db7 range-fixed=256146df2c83 range-week=f8eea97590a2 states-clear=3ffe4b22a37e sizes-height=c45ff55aab77 icons-press=6db2c10c3b91 icons-arrows=f6c164822de8 panel-button=41097d3fdd9b events-order=4bc4559ec041 compact-focus=eae15df354e4 status-focus=455329127c9c v-value=2ef33ae0f640 v-value-live=67866daf7231 v-picker=0531bfc368a2 v-multiple=125ce027a870 v-multiple-one=06e371493ae1 v-multiple-full=9bf40b990117 v-format=ca1c5fa02365 v-format-fn=dbb7943a9586 v-time=c68205952df8 v-time-wrong=f43c0790e80a v-dates=a2643ee819e0 v-dates-live=ec2442bfd00b v-times=2b5c3e213a9d v-min=712a1e9b56b0 v-max=4678e17cd251 v-max-selected=2ea1c49d8c80 v-confirm=5dd276b8f1f5 v-now=54f4d97dfaf1 v-week=7f7763b25d9d v-presets=060bf508e599 v-presets-many=fa4ddfbec43c v-presets-wrong=b6dde9c363bb v-mode=79a214085f8d v-view=7047ed0fcc7d v-view-live=9a1dd4129572 v-placeholder=a21ac007b5b2 v-disabled=d167940a4a3e v-readonly=77d23fa312dd v-readonly-clear=c563f9d44a24 v-clear=5d4d98482e42 v-size=90ef7e6db7b9 v-size-tags=adfa6f05ec18 v-variant=8751cf2c207d v-variant-mix=e83b9947c5e7 v-status=e607dd580315 v-prefix=99e272177a16 v-suffix=0047bc33d342 v-previcon=a84ff166e53f v-nexticon=e7d2e4b892a0 v-superprevicon=c7d3c7260725 v-supernexticon=fef03494a700 v-cell=e199d3da56df v-footer=6f7d5988bc04 v-footer-word=14940969e6d1 v-tag=e0f7de38e493 v-tag-empty=c4628f669b76 v-count=9581fcbf7dfe v-count-live=7ab32c5f4e08 v-rest=41626b4ffb11 v-order=8f6c3a3136d5 v-open=15b089d19072 v-placement=f35b97fe9c94 v-container=a4b72c0e7ecb v-locale=7cef57956c9c v-calendar=dbcef1a376db v-texts=f02b17e5016e v-patterns=2ce7904c8283 v-class=891786d1c196 v-styles=255e89516af2 r-value=c301ea5a9d7c r-value-live=7d14a6ff7c7e r-placeholder=65242af9eb8b r-disabled=c13f3f37ce44 r-empty=a87d7d7118bc r-separator=c8755c484c2e r-order=79b6dc6d49d9 r-dates=74e44872a4a0 r-times=1e13d0f35d52 r-presets=3d4cf980af0f r-presets-wrong=47bd5cda8d78 t-format=12d641c445f7 t-hourstep=132f688a1f85 t-minutestep=637a74049bfc t-secondstep=ed9f74101711 t-fraction=285223711457 t-twelve=a6e2173fbf24 t-second=0bb4a2b3fe56 t-open=f70d193112b0 t-hide=bd02bd3202c6 m-focus=667169a82c8e m-focus-rapid=47dcec56fcd9 m-focus-disabled=8ee05975373b m-blur=fe4fe795377c m-blur-rapid=768db00a85c1 m-blur-other=e557c3f37008 layout=2cc82ca9169c compact-input=4f9ecc9f10cd r-separator-rtl=59b8d44dc788 low-window=8119fa7a383a s-given=9cfa8c353b57 s-unread=588c351038be s-form=cd9b1f60f59a s-now=67c2af710ca6 s-double=13a17c35e442 r-focus=ace4c9bddc95 r-preset=f53976482902 -->
