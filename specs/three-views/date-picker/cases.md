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

<!-- three-views runs: basic-1=51d106d073de basic-2=a7d8c2357ceb basic-3=65b3e2b03b2e basic-4=d7ca15f1edb5 basic-5=d335c6604606 basic-6=a05f5904ac1f basic-7=70a4e24f3747 pickers-1=34e09f3ca2f2 pickers-2=7b60dcfffdd9 pickers-3=fed381bf18a3 pickers-4=2be4ce3ab66b pickers-5=50411b1849b0 pickers-6=811ba127e282 pickers-7=7bd4d74bbfd6 format-1=2470e2984b17 format-2=10fda1eb3e11 format-3=3afa5771d023 format-4=e918e770785e format-5=069709f74507 format-6=ebddee331de3 format-7=8a15b4e9b7a2 time-1=5ec7a0d345a6 time-2=5cbb8ba4db9d time-3=2fce6ba4973e time-4=e6c651202b96 time-5=ceef0b8c9117 time-6=ce2a4714d8a9 time-7=5fbec55f3801 disabled-dates-1=41edef10a33f disabled-dates-2=d61c46790fe4 disabled-dates-3=a68d6307dd34 disabled-dates-4=9a3a88b66004 disabled-dates-5=b6e4449e3aa3 disabled-dates-6=d9e267f2c440 disabled-dates-7=644367059c5c confirm-1=8bd7ddfe769a confirm-2=5082117b95ac confirm-3=4ce708f55d4a confirm-4=2c415bf8bbb7 confirm-5=1bb16aeee8b4 confirm-6=5281a25b191f confirm-7=5121b044c185 presets-1=b4550e676dd3 presets-2=1a96e46dc136 presets-3=329cb80e1e50 presets-4=42875e92a873 presets-5=9eeeb3f5a57b presets-6=eb75ce504b05 presets-7=575550ea8a20 multiple-1=1c4759a4eeac multiple-2=e83705425362 multiple-3=ef9dd3fea0ea multiple-4=e4664b073846 multiple-5=985f3bde2772 multiple-6=61bd8b96acd0 multiple-7=aec320ed22f6 range-1=b2b9f4f80eeb range-2=10377ad8104b range-3=ef9b9ab0aec0 range-4=f47fd679e7f0 range-5=ac19ed5ed3be range-6=ecba07e1184b range-7=def7d4303f8d range-pickers-1=d6e430c6b5a6 range-pickers-2=9256ab5462a5 range-pickers-3=bf24e4dbf529 range-pickers-4=d1c1c426dc3e range-pickers-5=00a51ee75e06 range-pickers-6=1053226b55e5 range-pickers-7=42fe753abdf6 range-ends-1=34d8278d4d05 range-ends-2=ddd7ac6c25b2 range-ends-3=e1192209d30a range-ends-4=e3e58dcb384b range-ends-5=a1f3ca4af8d8 range-ends-6=d0257d459579 range-ends-7=7b81fad37c1e field-states-1=cc915c6b0cbc field-states-2=7610ca908da1 field-states-3=daca3e219f6c field-states-4=ac4a374d2dcf field-states-5=e4bf9dbc42d3 field-states-6=f54adcd7dc02 field-states-7=3505246bf009 sizes-1=1859331a2024 sizes-2=b6df1c205803 sizes-3=4dee3917d098 sizes-4=85f0f428c498 sizes-5=ecc070864b88 sizes-6=e7303a59ffdf sizes-7=e3e7949ad101 variants-1=8552b323cb2f variants-2=3b69d7831ac2 variants-3=25dbef256b5b variants-4=b2d316a21d7f variants-5=293655c02dd2 variants-6=af6d5d6631ce variants-7=0d593d958c30 status-1=95f683c0f441 status-2=68d83a0a844a status-3=8de9cd628196 status-4=199f232dea14 status-5=b62d56cd18e0 status-6=86631411ab13 status-7=cbf132760d98 icons-1=3d748d643381 icons-2=fb2dd4aab4ca icons-3=e5fe390b8f90 icons-4=4a62c07d26fe icons-5=e5afc449177a icons-6=2b1b59e6d040 icons-7=c1e80f645247 cells-1=1f32b0f0d041 cells-2=cef16f29a3bd cells-3=f66a27f8aac1 cells-4=b538ad3046a4 cells-5=5ba2117ff1d7 cells-6=6d31ed63a0a0 cells-7=5d44e9ff06fe panel-1=3f0484da70ba panel-2=264443108148 panel-3=0420e9a58969 panel-4=ca58120b3e37 panel-5=69aeba47d12b panel-6=9dcc5abdb7ea panel-7=fc57e7f4e511 locale-1=8adc0057168a locale-2=368bf753bc6a locale-3=bd0fcb0283dd locale-4=88c58fca205b locale-5=8a222a20c2ef locale-6=7a9efadc6049 locale-7=fb0e6c8e5023 events-1=5af0f42db1f9 events-2=bad89b990efa events-3=0fdbaf8001a7 events-4=ccc50218363c events-5=ab3e8481535b events-6=40fd3c0d3521 events-7=bf10d5375490 compact-1=b61ada92cdd1 compact-2=81e756478920 compact-3=949aa251955b compact-4=944415d24f41 compact-5=c46c115799ac compact-6=3e0d610dcce5 compact-7=81bd982cd4fa semantic-1=2ce3b584d635 semantic-2=b49cbbd0f499 semantic-3=44e117ba6258 semantic-4=864c3ddca1c5 semantic-5=a14f28b08038 semantic-6=8d0ea964f374 semantic-7=eec5c730e854 basic-pick=cd82d086b994 basic-type=63c3508ca595 basic-climb=be959d01946c pickers-pick=d09fcdfa34a3 format-read=db860ec3b8f4 time-pick=c1d791a5ddd3 time-read=ddbdd998001b dates-weekend=0f44daf63162 confirm-ok=e5c9d228f3f3 presets-pick=94ef63417025 multiple-pick=32856790e419 multiple-back=502fda57eaac range-pick=76ad12f10849 range-shade=f32925ee80be range-time=d08250612ed1 texts-range-ends=0c96efac4dd3 texts-locale=064c0470fa6e range-fixed=d0de8633475b range-week=b7a4b0ae81f7 states-clear=3df8de3e62bb sizes-height=4c93467df415 icons-press=815a07470eaa icons-arrows=e13eeacf7289 panel-button=46d859962cb3 events-order=568c6587dade compact-focus=628ca986032c status-focus=bea01ddc1ef7 v-value=70cb66e004c0 v-value-live=1e99b296b36a v-picker=278d63f2ce66 v-multiple=8da40a620682 v-multiple-one=f396673667a4 v-multiple-full=ae23c4617eb2 v-format=661abd97a35a v-format-fn=f93d55312765 v-time=c87d516f3362 v-time-wrong=91dbc99430bf v-dates=2b162d3dc682 v-dates-live=d9a6336c445f v-times=1a32cf7a9cf1 v-min=3151ddc12f50 v-max=97959d6c3e70 v-max-selected=dbfb3dc9d770 v-confirm=b656252f3176 v-now=89036be46d58 v-week=ffb2cc2708fa v-presets=c2f8530c706e v-presets-many=9f2b4488583b v-presets-wrong=5cb1fb781d7a v-mode=95dc57c032a9 v-view=3ee4072dc165 v-view-live=92a628aaba00 v-placeholder=0cd389590cb4 v-disabled=547ee8b3632c v-readonly=74b8f4b48682 v-readonly-clear=9d0dea0c78dd v-clear=4ca7644751d3 v-size=6197b583e49b v-size-tags=0db0f02d4f45 v-variant=dcf51dbbed0a v-variant-mix=df9cad0e917e v-status=1f08431044cf v-prefix=1347fc132f9b v-suffix=10fd46e2e8af v-previcon=0b45641b53c1 v-nexticon=80b7e252f123 v-superprevicon=106de24b69c1 v-supernexticon=2035f6ec8e26 v-cell=1cddc4ad1677 v-footer=30dab7f4726a v-footer-word=b09603ea622f v-tag=a36ad2ee7664 v-tag-empty=2257c27b62f3 v-count=ec9b745de233 v-count-live=987f7f6319da v-rest=99c68b0c2bb6 v-order=1bd5aeb2a1c9 v-open=66c1adc8ab25 v-placement=01fd474f6fa9 v-container=413856725a0c v-locale=5dd19501ef43 v-calendar=a7b798ff53db v-texts=13d672fbff7d v-patterns=795d5d78bc4f v-class=1016798aa545 v-styles=a9b7d2797bcd r-value=67cc5500b7f3 r-value-live=6d88654ed785 r-placeholder=e02938aac71e r-disabled=d670ad8af4bf r-empty=1efd36f2ed58 r-separator=edd49dea4639 r-order=8cea878abada r-dates=d430d651ddfa r-times=821130c73139 r-presets=5ee920e5522a r-presets-wrong=2fda2336f018 t-format=96d152f55479 t-hourstep=46464f022bf6 t-minutestep=415b65064179 t-secondstep=c63053daa53f t-fraction=87fe380c767b t-twelve=9158f761ad8a t-second=ec58ee8969a0 t-open=18a5f502e05e t-hide=cb49f587c90b m-focus=71b130cf1ddc m-focus-rapid=03a3062aa05f m-focus-disabled=816a3dc556e5 m-blur=abcdcc4b8464 m-blur-rapid=71800559b82b m-blur-other=830c4efcf5bf layout=f872ed252721 compact-input=46832d5a2dcd r-separator-rtl=a8b8beddecc5 low-window=b0a07f8eb660 s-given=8e5e83090983 s-unread=012c86defca3 s-form=725803cc1a3f s-now=2b6cef4e7862 s-double=afd9edd39bbc r-focus=09875f2966f4 r-preset=84a92ea95cf3 f-bind=ef18ceba9b78 f-week=e323983834cb f-double=b64b188da004 f-away=b86c469bdd93 f-away-half=6cfcd4b2d6bb f-required=b2534e2dd3e0 f-view-bind=4917b3258b87 f-view-kept=7afcd48a2e41 f-ring=7915d4aa6d18 f-paste=7b829dbd5ba1 f-end=200ccebf8ed1 f-width=a7b28b99cce1 f-weeks=6b5ca8bdda59 f-preview=205bbeeb9244 f-today=049b46ef0e12 f-typed-tag=c27d2293548e f-drawer=f853af2731ba f-limit=97513347c98c f-month=bcab7f18582f f-same=c734d721f9d1 f-once=77c394d02bca f-name=2ffe66bebb49 f-cursor=d139ce42683b f-typed-time=aa54945dddbe -->
