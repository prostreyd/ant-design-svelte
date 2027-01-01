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

<!-- three-views runs: basic-1=3923405f7c35 basic-2=70d0965eaef6 basic-3=7c24180580d5 basic-4=74fb806cf89d basic-5=1dcdbd19a8b1 basic-6=5b7e9a8b2847 basic-7=766653383ebc pickers-1=373c50ffd297 pickers-2=9851104f21ca pickers-3=b4179dbb681e pickers-4=ffeb2d5a9c26 pickers-5=f01cc15509a0 pickers-6=b0af6e1180d7 pickers-7=8d2b73a2fc25 format-1=4f3100b2c991 format-2=b25415d20a57 format-3=0359e65249a2 format-4=3a396200dddd format-5=ffec11064833 format-6=4af523fa714c format-7=41b4d50cd37a time-1=217ee59fdd5f time-2=2fadabb525e8 time-3=0bfeca56493c time-4=86c9bf7cab34 time-5=7cc18cc57a7c time-6=cb368da55201 time-7=f5ffbeb1a16e disabled-dates-1=76ab97791246 disabled-dates-2=a90cda31ecb2 disabled-dates-3=79548bbcf31c disabled-dates-4=aa799a48424a disabled-dates-5=80a660504dbc disabled-dates-6=dbfac6a758a3 disabled-dates-7=7cbfb4c380e3 confirm-1=55c88d57eeca confirm-2=1edbaf998a15 confirm-3=43ee9883ad9c confirm-4=b9037fa35574 confirm-5=22b5e0782f42 confirm-6=65a6cea0b37f confirm-7=e73ca4fb779d presets-1=e98166bd48cd presets-2=0605bd0f3489 presets-3=9020ebc70fb5 presets-4=08a983dcadeb presets-5=063ce995b87d presets-6=ee7204dbd1a2 presets-7=3f35c89deb09 multiple-1=b8051f4ca730 multiple-2=23df4bd76a5f multiple-3=e09224061af0 multiple-4=67e238c54949 multiple-5=c17cdee531b1 multiple-6=b1e5f0b58aa9 multiple-7=bb2d0b3dc060 range-1=b1a2347ff278 range-2=14497ffd8bef range-3=5ce642d0cec0 range-4=6c25d3bfec66 range-5=1a9fe2615cf1 range-6=60e960b8f1ba range-7=798b3e3561ee range-pickers-1=ab0724cd58b2 range-pickers-2=14e49421355d range-pickers-3=6c10897d3a9e range-pickers-4=7e900c8e634b range-pickers-5=c87f7b15af06 range-pickers-6=73387ec6ab48 range-pickers-7=c0a7ed0b6666 range-ends-1=b0105968e0f2 range-ends-2=77aa0b9fb4dc range-ends-3=1040063cb4b8 range-ends-4=2e8d3c3160b6 range-ends-5=46cd70be7080 range-ends-6=fde7244121d8 range-ends-7=ef6683216ff1 field-states-1=7adc239b89a8 field-states-2=1160f64e8443 field-states-3=cd04be12e537 field-states-4=755f0ab738d6 field-states-5=19a3c12ede84 field-states-6=8e5a08896c59 field-states-7=c17429922aa5 sizes-1=c0a52ae18205 sizes-2=8f391e135c99 sizes-3=5d3997af9b5b sizes-4=a767c13ef923 sizes-5=36a7c972ec65 sizes-6=3332f99d50ee sizes-7=5626e4bbb7a5 variants-1=f4edd13185e4 variants-2=d2e1657e4b64 variants-3=270b2208fd03 variants-4=2e0d21a304bc variants-5=72ee0b0d0da6 variants-6=05d64ab8686e variants-7=84c9566c2392 status-1=d7ab8c0c47e2 status-2=1074341a61dc status-3=a9aed6272478 status-4=ce726f7dd3de status-5=04ec35defb22 status-6=1f2e36fe24fe status-7=d58b816eb4b1 icons-1=ac07fa8958a1 icons-2=fa88cddb3bed icons-3=3e73a398c030 icons-4=8b43685782bb icons-5=0aed2bcf511b icons-6=0ae6a3758697 icons-7=57bf246254c4 cells-1=8cf29e5e1ede cells-2=5350860a2e21 cells-3=3f31639fdd35 cells-4=828ef15ebc9f cells-5=de9575da5d14 cells-6=8fd2ce8f387d cells-7=42a8eb64a6a8 panel-1=19a4920908b5 panel-2=e6a4df5c4128 panel-3=a52653defbc7 panel-4=2516352bcc50 panel-5=f17effbe9260 panel-6=b86c7ab09c7a panel-7=ed0f11711433 locale-1=27d4471eb7f1 locale-2=876ed47ced86 locale-3=aec989378dfc locale-4=b7e6acde3323 locale-5=82acd901c977 locale-6=55a7992d4ff7 locale-7=926428975080 events-1=8ed48d03888d events-2=ef75e11e1241 events-3=ae2c75304707 events-4=4d9af9b36262 events-5=d493cc536bc5 events-6=4f1ca4cbe3d2 events-7=1c30e998ae1c compact-1=ff92ec1403df compact-2=d915b92c0ad9 compact-3=9df18def07af compact-4=f29db1861e2a compact-5=35ce3fb865f4 compact-6=2de176f555b0 compact-7=0b5dedb00f4e semantic-1=b45f4152d126 semantic-2=a1f50c53c1be semantic-3=aa51e894dc73 semantic-4=85334f0bcc6d semantic-5=164741213a44 semantic-6=0c7dc8ebb3dd semantic-7=0dd429326382 basic-pick=e16cc32f6bb6 basic-type=c11c62efae0f basic-climb=8e21748224b6 pickers-pick=d2a9d642ede6 format-read=6dfba9f6233a time-pick=3fdf24dd2526 time-read=f71df2d45746 dates-weekend=4327e641ad09 confirm-ok=c5f03a6c0091 presets-pick=422dd5feb602 multiple-pick=ccdcd0084c12 multiple-back=e0359e281aaf range-pick=d52192a6bddc range-shade=7ebe53888698 range-time=e1f7ad1b7130 texts-range-ends=293beb171a83 texts-locale=aed714ec1900 range-fixed=fd0c013fbcf9 range-week=87f63a7101d6 states-clear=af5caa6837ed sizes-height=a94a12bad6d7 icons-press=bf6d60857e7e icons-arrows=73485ddac36f panel-button=ab76610b7609 events-order=2c1a967c68ae compact-focus=5bf7713cb033 status-focus=698e47fa710f v-value=cc457fa9ef01 v-value-live=1e4adb3ea4b8 v-picker=927f64702418 v-multiple=c4d6757ed6df v-multiple-one=a033493846b2 v-multiple-full=c6e1ce3e48b2 v-format=47898dba9e47 v-format-fn=c6212ad82eb0 v-time=9414e6923d84 v-time-wrong=8c47f5e67a00 v-dates=1e93ea8df2ce v-dates-live=2ff202493050 v-times=dd700c952c67 v-min=4003b8d41bbf v-max=50b1eba4154a v-max-selected=49337c7c097e v-confirm=bbc5d67b4ec3 v-now=1bd68bbf6fb8 v-week=0d5e83f56ed7 v-presets=14f98b9f8419 v-presets-many=cb6ec2c275eb v-presets-wrong=63962dfd4691 v-mode=c5a5e9dff25f v-view=e57b664e5c61 v-view-live=ffde29b59a70 v-placeholder=7ee322a17945 v-disabled=5c7eef494bff v-readonly=6fad7c91a58c v-readonly-clear=f1685197c31c v-readonly-cross=aaaafc616028 v-clear=d823c7689d79 v-size=5d4ea87ccdb1 v-size-tags=e24e66b641b6 v-variant=73bf7deb6d22 v-variant-mix=80663dd7c05b v-status=6bc7339dc798 v-prefix=61bb810a92b0 v-suffix=c62c1b9e5c41 v-previcon=a75db127196b v-nexticon=0efcffe4fd60 v-superprevicon=2051ad8fe229 v-supernexticon=5486f7d0cbae v-cell=a00ac6599ee7 v-footer=2c82cf4bb438 v-footer-word=3fb18be13e0b v-tag=e6e4bccbccdf v-tag-empty=8c50cb7ca2d9 v-count=188dbbd20e8e v-count-live=42464843a286 v-rest=99e96e22db4e v-order=b9dc1acb82d5 v-open=e74afc0f2f0e v-placement=3c2655016100 v-container=f602fd499c51 v-locale=53d27acdfdb2 v-calendar=f69b66d9d8f5 v-texts=adaf1eb4793b v-patterns=7bd75541d1d4 v-class=54c48fe4cf36 v-styles=b96252aee8cb r-value=d418e4b0bc7f r-value-live=273366899b2a r-placeholder=b65c6147dbd6 r-disabled=13e4242b96fd r-empty=cc594b8da7e0 r-separator=b1e653b539fd r-order=11fb07a35725 r-dates=5d700f051191 r-times=0f4cea7f3526 r-presets=ec682c607357 r-presets-wrong=ae21eda7b87b t-format=b07aa6b19486 t-hourstep=b5a17adc1b1a t-minutestep=6c81e9f627fd t-secondstep=dff2b554e594 t-fraction=a25c76988bc2 t-twelve=ceeb30d3c848 t-second=ba86c067b665 t-open=41cf0647eccf t-hide=7fffc56bcd85 m-focus=d1aafb752dfe m-focus-rapid=3bacc7ad6726 m-focus-disabled=ef8d0bef1ffd m-blur=59ab16b806e9 m-blur-rapid=6a677da0be37 m-blur-other=1d08364d0e0e layout=78c3bd346abe compact-input=64ab2141c84b r-separator-rtl=dee115de5e1e low-window=106211634ac2 s-given=81f4c74773c7 s-unread=b01d4996ccfc s-form=a301e8097422 s-now=39a5b2401a48 s-double=db7e9c6ebd6d r-focus=e789777cf429 r-preset=c62d27db2dea f-bind=fcf2a659b2ff f-week=1cf884798d9e f-double=7fc1df7a0ecc f-away=96d03b2937be f-away-half=134378e61aa1 f-required=0d4238542ea6 f-view-bind=559a790b53da f-view-kept=e5055c9830b8 f-ring=460300f6dd2e f-paste=b95353bbced8 f-end=bb78fef6b8d2 f-width=af2ed115d3e8 f-weeks=3233fdf3ef9c f-preview=9832405580a2 f-today=64411cf3a32b f-typed-tag=4a4f2f7a5909 f-drawer=f113acb9b3b0 f-limit=af490b8876e3 f-month=2aea0ac71602 f-same=b4fc494d60f2 f-once=10261f2ff66c f-name=e008096ac0cc f-cursor=1eb1c9b5b5f6 f-typed-time=a0c1ec1e3ea0 f-reset=9f950be14a46 f-reset-typing=e2d9249658bc f-label=6f1422748c14 -->
