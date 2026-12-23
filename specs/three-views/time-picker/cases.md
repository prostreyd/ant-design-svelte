# Three views: TimePicker, scenarios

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

| Id | Level | Covers | Case | Expected | Result |
| --- | --- | --- | --- | --- | --- |
| basic-1 | typical | `basic`, `value` (api) | Look at the example | every part in its place, nothing cut | ok |
| basic-2 | typical | `basic`, `value` (api) | Use the example as it is meant | it does what it says | ok |
| basic-3 | middle | `basic` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| basic-4 | edge [rtl] | `basic`, `value` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| basic-5 | edge [forced-colors, keyboard-only, tab-back] | `basic` | Tab through the example in forced colors and back | every stop has an outline | ok |
| basic-6 | edge [zoom-200, large-font] | `basic` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| basic-7 | edge [double-click, rapid] | `basic` | Every button pressed twice at once | no error | ok |
| format-1 | typical | `format`, `format` (api) | Look at the example | every part in its place, nothing cut | ok |
| format-2 | typical | `format`, `format` (api) | Use the example as it is meant | it does what it says | ok |
| format-3 | middle | `format` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| format-4 | edge [rtl] | `format`, `format` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| format-5 | edge [forced-colors, keyboard-only, tab-back] | `format` | Tab through the example in forced colors and back | every stop has an outline | ok |
| format-6 | edge [zoom-200, large-font] | `format` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| format-7 | edge [double-click, rapid] | `format` | Every button pressed twice at once | no error | ok |
| twelve-hours-1 | typical | `twelve-hours`, `use12Hours` (api), `format` (api) | Look at the example | every part in its place, nothing cut | ok |
| twelve-hours-2 | typical | `twelve-hours`, `use12Hours` (api), `format` (api) | Use the example as it is meant | it does what it says | ok |
| twelve-hours-3 | middle | `twelve-hours` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| twelve-hours-4 | edge [rtl] | `twelve-hours`, `use12Hours` (api), `format` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| twelve-hours-5 | edge [forced-colors, keyboard-only, tab-back] | `twelve-hours` | Tab through the example in forced colors and back | every stop has an outline | ok |
| twelve-hours-6 | edge [zoom-200, large-font] | `twelve-hours` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| twelve-hours-7 | edge [double-click, rapid] | `twelve-hours` | Every button pressed twice at once | no error | ok |
| steps-1 | typical | `steps`, `hourStep` (api), `minuteStep` (api), `secondStep` (api) | Look at the example | every part in its place, nothing cut | ok |
| steps-2 | typical | `steps`, `hourStep` (api), `minuteStep` (api), `secondStep` (api) | Use the example as it is meant | it does what it says | ok |
| steps-3 | middle | `steps` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| steps-4 | edge [rtl] | `steps`, `hourStep` (api), `minuteStep` (api), `secondStep` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| steps-5 | edge [forced-colors, keyboard-only, tab-back] | `steps` | Tab through the example in forced colors and back | every stop has an outline | ok |
| steps-6 | edge [zoom-200, large-font] | `steps` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| steps-7 | edge [double-click, rapid] | `steps` | Every button pressed twice at once | no error | ok |
| disabled-times-1 | typical | `disabled-times`, `disabledTime` (api), `hideDisabledOptions` (api) | Look at the example | every part in its place, nothing cut | ok |
| disabled-times-2 | typical | `disabled-times`, `disabledTime` (api), `hideDisabledOptions` (api) | Use the example as it is meant | it does what it says | ok |
| disabled-times-3 | middle | `disabled-times` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| disabled-times-4 | edge [rtl] | `disabled-times`, `disabledTime` (api), `hideDisabledOptions` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| disabled-times-5 | edge [forced-colors, keyboard-only, tab-back] | `disabled-times` | Tab through the example in forced colors and back | every stop has an outline | ok |
| disabled-times-6 | edge [zoom-200, large-font] | `disabled-times` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| disabled-times-7 | edge [double-click, rapid] | `disabled-times` | Every button pressed twice at once | no error | ok |
| confirm-1 | typical | `confirm`, `needConfirm` (api), `showNow` (api), `defaultOpenValue` (api) | Look at the example | every part in its place, nothing cut | ok |
| confirm-2 | typical | `confirm`, `needConfirm` (api), `showNow` (api), `defaultOpenValue` (api) | Use the example as it is meant | it does what it says | ok |
| confirm-3 | middle | `confirm` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| confirm-4 | edge [rtl] | `confirm`, `needConfirm` (api), `showNow` (api), `defaultOpenValue` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| confirm-5 | edge [forced-colors, keyboard-only, tab-back] | `confirm` | Tab through the example in forced colors and back | every stop has an outline | ok |
| confirm-6 | edge [zoom-200, large-font] | `confirm` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| confirm-7 | edge [double-click, rapid] | `confirm` | Every button pressed twice at once | no error | ok |
| change-on-scroll-1 | typical | `change-on-scroll`, `changeOnScroll` (api) | Look at the example | every part in its place, nothing cut | ok |
| change-on-scroll-2 | typical | `change-on-scroll`, `changeOnScroll` (api) | Use the example as it is meant | it does what it says | ok |
| change-on-scroll-3 | middle | `change-on-scroll` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| change-on-scroll-4 | edge [rtl] | `change-on-scroll`, `changeOnScroll` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| change-on-scroll-5 | edge [forced-colors, keyboard-only, tab-back] | `change-on-scroll` | Tab through the example in forced colors and back | every stop has an outline | ok |
| change-on-scroll-6 | edge [zoom-200, large-font] | `change-on-scroll` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| change-on-scroll-7 | edge [double-click, rapid] | `change-on-scroll` | Every button pressed twice at once | no error | ok |
| range-1 | typical | `range`, `value` (range) | Look at the example | every part in its place, nothing cut | ok |
| range-2 | typical | `range`, `value` (range) | Use the example as it is meant | it does what it says | ok |
| range-3 | middle | `range` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| range-4 | edge [rtl] | `range`, `value` (range) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| range-5 | edge [forced-colors, keyboard-only, tab-back] | `range` | Tab through the example in forced colors and back | every stop has an outline | ok |
| range-6 | edge [zoom-200, large-font] | `range` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| range-7 | edge [double-click, rapid] | `range` | Every button pressed twice at once | no error | ok |
| range-ends-1 | typical | `range-ends`, `order` (range), `separator` (range), `id` (range), `allowEmpty` (range), `placeholder` (range), `inputLabels` (range), `disabled` (range), `disabledTime` (range) | Look at the example | every part in its place, nothing cut | ok |
| range-ends-2 | typical | `range-ends`, `order` (range), `separator` (range), `id` (range), `allowEmpty` (range), `placeholder` (range), `inputLabels` (range), `disabled` (range), `disabledTime` (range) | Use the example as it is meant | it does what it says | ok |
| range-ends-3 | middle | `range-ends` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| range-ends-4 | edge [rtl] | `range-ends`, `order` (range), `separator` (range), `id` (range), `allowEmpty` (range), `placeholder` (range), `inputLabels` (range), `disabled` (range), `disabledTime` (range) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| range-ends-5 | edge [forced-colors, keyboard-only, tab-back] | `range-ends` | Tab through the example in forced colors and back | every stop has an outline | ok |
| range-ends-6 | edge [zoom-200, large-font] | `range-ends` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| range-ends-7 | edge [double-click, rapid] | `range-ends` | Every button pressed twice at once | no error | ok |
| range-presets-1 | typical | `range-presets`, `presets` (range) | Look at the example | every part in its place, nothing cut | ok |
| range-presets-2 | typical | `range-presets`, `presets` (range) | Use the example as it is meant | it does what it says | ok |
| range-presets-3 | middle | `range-presets` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| range-presets-4 | edge [rtl] | `range-presets`, `presets` (range) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| range-presets-5 | edge [forced-colors, keyboard-only, tab-back] | `range-presets` | Tab through the example in forced colors and back | every stop has an outline | ok |
| range-presets-6 | edge [zoom-200, large-font] | `range-presets` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| range-presets-7 | edge [double-click, rapid] | `range-presets` | Every button pressed twice at once | no error | ok |
| field-states-1 | typical | `field-states`, `disabled` (api), `inputReadOnly` (api), `allowClear` (api), `placeholder` (api) | Look at the example | every part in its place, nothing cut | ok |
| field-states-2 | typical | `field-states`, `disabled` (api), `inputReadOnly` (api), `allowClear` (api), `placeholder` (api) | Use the example as it is meant | it does what it says | ok |
| field-states-3 | middle | `field-states` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| field-states-4 | edge [rtl] | `field-states`, `disabled` (api), `inputReadOnly` (api), `allowClear` (api), `placeholder` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| field-states-5 | edge [forced-colors, keyboard-only, tab-back] | `field-states` | Tab through the example in forced colors and back | every stop has an outline | ok |
| field-states-6 | edge [zoom-200, large-font] | `field-states` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| field-states-7 | edge [double-click, rapid] | `field-states` | Every button pressed twice at once | no error | ok |
| sizes-1 | typical | `sizes`, `size` (api) | Look at the example | every part in its place, nothing cut | ok |
| sizes-2 | typical | `sizes`, `size` (api) | Use the example as it is meant | it does what it says | ok |
| sizes-3 | middle | `sizes` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| sizes-4 | edge [rtl] | `sizes`, `size` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| sizes-5 | edge [forced-colors, keyboard-only, tab-back] | `sizes` | Tab through the example in forced colors and back | every stop has an outline | ok |
| sizes-6 | edge [zoom-200, large-font] | `sizes` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| sizes-7 | edge [double-click, rapid] | `sizes` | Every button pressed twice at once | no error | ok |
| variants-1 | typical | `variants`, `variant` (api) | Look at the example | every part in its place, nothing cut | ok |
| variants-2 | typical | `variants`, `variant` (api) | Use the example as it is meant | it does what it says | ok |
| variants-3 | middle | `variants` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| variants-4 | edge [rtl] | `variants`, `variant` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| variants-5 | edge [forced-colors, keyboard-only, tab-back] | `variants` | Tab through the example in forced colors and back | every stop has an outline | ok |
| variants-6 | edge [zoom-200, large-font] | `variants` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| variants-7 | edge [double-click, rapid] | `variants` | Every button pressed twice at once | no error | ok |
| status-1 | typical | `status`, `status` (api) | Look at the example | every part in its place, nothing cut | ok |
| status-2 | typical | `status`, `status` (api) | Use the example as it is meant | it does what it says | ok |
| status-3 | middle | `status` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| status-4 | edge [rtl] | `status`, `status` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| status-5 | edge [forced-colors, keyboard-only, tab-back] | `status` | Tab through the example in forced colors and back | every stop has an outline | ok |
| status-6 | edge [zoom-200, large-font] | `status` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| status-7 | edge [double-click, rapid] | `status` | Every button pressed twice at once | no error | ok |
| icons-1 | typical | `icons`, `prefix` (api), `suffix` (api) | Look at the example | every part in its place, nothing cut | ok |
| icons-2 | typical | `icons`, `prefix` (api), `suffix` (api) | Use the example as it is meant | it does what it says | ok |
| icons-3 | middle | `icons` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| icons-4 | edge [rtl] | `icons`, `prefix` (api), `suffix` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| icons-5 | edge [forced-colors, keyboard-only, tab-back] | `icons` | Tab through the example in forced colors and back | every stop has an outline | ok |
| icons-6 | edge [zoom-200, large-font] | `icons` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| icons-7 | edge [double-click, rapid] | `icons` | Every button pressed twice at once | no error | ok |
| cells-1 | typical | `cells`, `cellRender` (api), `extraFooter` (api) | Look at the example | every part in its place, nothing cut | ok |
| cells-2 | typical | `cells`, `cellRender` (api), `extraFooter` (api) | Use the example as it is meant | it does what it says | ok |
| cells-3 | middle | `cells` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| cells-4 | edge [rtl] | `cells`, `cellRender` (api), `extraFooter` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| cells-5 | edge [forced-colors, keyboard-only, tab-back] | `cells` | Tab through the example in forced colors and back | every stop has an outline | ok |
| cells-6 | edge [zoom-200, large-font] | `cells` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| cells-7 | edge [double-click, rapid] | `cells` | Every button pressed twice at once | no error | ok |
| panel-1 | typical | `panel`, `open` (api), `placement` (api), `container` (api) | Look at the example | every part in its place, nothing cut | ok |
| panel-2 | typical | `panel`, `open` (api), `placement` (api), `container` (api) | Use the example as it is meant | it does what it says | ok |
| panel-3 | middle | `panel` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| panel-4 | edge [rtl] | `panel`, `open` (api), `placement` (api), `container` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| panel-5 | edge [forced-colors, keyboard-only, tab-back] | `panel` | Tab through the example in forced colors and back | every stop has an outline | ok |
| panel-6 | edge [zoom-200, large-font] | `panel` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| panel-7 | edge [double-click, rapid] | `panel` | Every button pressed twice at once | no error | ok |
| locale-1 | typical | `locale`, `locale` (api) | Look at the example | every part in its place, nothing cut | ok |
| locale-2 | typical | `locale`, `locale` (api) | Use the example as it is meant | it does what it says | ok |
| locale-3 | middle | `locale` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| locale-4 | edge [rtl] | `locale`, `locale` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| locale-5 | edge [forced-colors, keyboard-only, tab-back] | `locale` | Tab through the example in forced colors and back | every stop has an outline | ok |
| locale-6 | edge [zoom-200, large-font] | `locale` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| locale-7 | edge [double-click, rapid] | `locale` | Every button pressed twice at once | no error | ok |
| events-1 | typical | `events` | Look at the example | every part in its place, nothing cut | ok |
| events-2 | typical | `events` | Use the example as it is meant | it does what it says | ok |
| events-3 | middle | `events` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| events-4 | edge [rtl] | `events` | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| events-5 | edge [forced-colors, keyboard-only, tab-back] | `events` | Tab through the example in forced colors and back | every stop has an outline | ok |
| events-6 | edge [zoom-200, large-font] | `events` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| events-7 | edge [double-click, rapid] | `events` | Every button pressed twice at once | no error | ok |
| compact-1 | typical | `compact` | Look at the example | every part in its place, nothing cut | ok |
| compact-2 | typical | `compact` | Use the example as it is meant | it does what it says | ok |
| compact-3 | middle | `compact` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| compact-4 | edge [rtl] | `compact` | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| compact-5 | edge [forced-colors, keyboard-only, tab-back] | `compact` | Tab through the example in forced colors and back | every stop has an outline | ok |
| compact-6 | edge [zoom-200, large-font] | `compact` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| compact-7 | edge [double-click, rapid] | `compact` | Every button pressed twice at once | no error | ok |
| semantic-1 | typical | `semantic`, `classNames` (api), `styles` (api) | Look at the example | every part in its place, nothing cut | ok |
| semantic-2 | typical | `semantic`, `classNames` (api), `styles` (api) | Use the example as it is meant | it does what it says | ok |
| semantic-3 | middle | `semantic` | Change the theme of the site after that | every part takes the colors of the other theme | ok |
| semantic-4 | edge [rtl] | `semantic`, `classNames` (api), `styles` (api) | The page in `dir="rtl"`, used | the parts go from the right, nothing is cut | ok |
| semantic-5 | edge [forced-colors, keyboard-only, tab-back] | `semantic` | Tab through the example in forced colors and back | every stop has an outline | ok |
| semantic-6 | edge [zoom-200, large-font] | `semantic` | Zoom of 200 % (half of the width, not under 320 px), used | nothing is cut | ok |
| semantic-7 | edge [double-click, rapid] | `semantic` | Every button pressed twice at once | no error | ok |
| places | edge [long-item, long-text] | `basic` | In a flex row beside a long text, in a column of 90 px, beside a button | it keeps to its place | ok |
| v-value | edge [wrong-value] | `value` (api) | The values `BAD`, `null`, `undefined` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-value-live | edge [live-change, rapid] | `value` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-format | edge [empty, only-spaces, long-text, rtl, wrong-value, no-items] | `format` (api) | An empty format, spaces, a sentence, Hebrew, a letter, an empty list, words in brackets | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-format-live | edge [live-change, rapid] | `format` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-use12hours | edge [wrong-value] | `use12Hours` (api) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-use12hours-live | edge [live-change, rapid] | `use12Hours` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-hourstep | edge [zero, negative, huge, wrong-value] | `hourStep` (api) | 0, -5, 1000000, not a number, a fraction | the column has times to choose | ok |
| v-hourstep-live | edge [live-change, rapid] | `hourStep` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-minutestep | edge [zero, negative, huge, wrong-value] | `minuteStep` (api) | 0, -5, 1000000, not a number, a fraction | the column has times to choose | ok |
| v-minutestep-live | edge [live-change, rapid] | `minuteStep` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-secondstep | edge [zero, negative, huge, wrong-value] | `secondStep` (api) | 0, -5, 1000000, not a number, a fraction | the column has times to choose | ok |
| v-secondstep-live | edge [live-change, rapid] | `secondStep` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-disabledtime | edge [no-items, wrong-value, disabled-mix] | `disabledTime` (api) | The values `() => ({})`, `() => undefined`, `() => ({ disabledHours: () => Array.from({ length: 24 }, (_, i) => i) })` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-disabledtime-live | edge [live-change, rapid] | `disabledTime` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-hidedisabledoptions | edge [no-items] | `hideDisabledOptions` (api) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-hidedisabledoptions-live | edge [live-change, rapid] | `hideDisabledOptions` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-defaultopenvalue | edge [wrong-value] | `defaultOpenValue` (api) | The values `BAD`, `null` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-defaultopenvalue-live | edge [live-change, rapid] | `defaultOpenValue` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-needconfirm | edge [wrong-value] | `needConfirm` (api) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-needconfirm-live | edge [live-change, rapid] | `needConfirm` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-shownow | edge [wrong-value] | `showNow` (api) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-shownow-live | edge [live-change, rapid] | `showNow` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-changeonscroll | edge [wrong-value] | `changeOnScroll` (api) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-changeonscroll-live | edge [live-change, rapid] | `changeOnScroll` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-inputreadonly | edge [readonly] | `inputReadOnly` (api) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-inputreadonly-live | edge [live-change, rapid] | `inputReadOnly` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-disabled | edge [disabled-mix] | `disabled` (api) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-disabled-live | edge [live-change, rapid] | `disabled` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-disabled-open | edge [change-while-open] | `disabled` (api) | Switched on while the panel is open | the panel closes | ok |
| v-cellrender | edge [long-text, no-items, long-item] | `cellRender` (api) | The values `long`, `none`, `big` | each in its cell | ok |
| v-cellrender-live | edge [live-change, rapid] | `cellRender` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-cell-long | edge [long-text] | `cellRender` (api) | A sentence in every cell | cut in the cell | ok |
| v-cell-big | edge [long-item] | `cellRender` (api) | A picture of 100 px in every cell | no error | ok |
| v-extrafooter | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji, no-items, long-item] | `extraFooter` (api) | Every text, an empty snippet, a picture | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-extrafooter-live | edge [live-change, rapid] | `extraFooter` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-prefix | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji, no-items, long-item] | `prefix` (api) | Every text, an empty snippet, a picture | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-prefix-live | edge [live-change, rapid] | `prefix` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-suffix | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji, no-items, long-item] | `suffix` (api) | Every text, an empty snippet, a picture | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-suffix-live | edge [live-change, rapid] | `suffix` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-footer-long | edge [long-text] | `extraFooter` (api) | In an open panel | it wraps in the panel | ok |
| v-footer-word | edge [no-spaces] | `extraFooter` (api) | In an open panel | it wraps in the panel | ok |
| v-footer-big | edge [long-item] | `extraFooter` (api) | In an open panel | it wraps in the panel | ok |
| v-placeholder | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji] | `placeholder` (api) | An empty text, spaces, a sentence, a word of 90 letters, Hebrew, an emoji | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-placeholder-live | edge [live-change, rapid] | `placeholder` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-allowclear | edge [long-text, empty, wrong-value] | `allowClear` (api) | The values `{}`, `{ clearIcon: LONG }`, `{ clearIcon: '' }`, `{ label: '' }` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-allowclear-live | edge [live-change, rapid] | `allowClear` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-size | edge [wrong-value, empty] | `size` (api) | The values `'x'`, `''` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-size-live | edge [live-change, rapid] | `size` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-variant | edge [wrong-value, empty] | `variant` (api) | The values `'x'`, `''` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-variant-live | edge [live-change, rapid] | `variant` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-status | edge [wrong-value, empty] | `status` (api) | The values `'x'`, `''`, `'error'` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-status-live | edge [live-change, rapid] | `status` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-open | edge [wrong-value] | `open` (api) | The values `undefined`, `null` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-open-live | edge [live-change, rapid] | `open` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-placement | edge [wrong-value] | `placement` (api) | The values `'x'`, `'topRight'` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-placement-live | edge [live-change, rapid] | `placement` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-container | edge [wrong-value] | `container` (api) | The values `undefined`, `() => null` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-container-live | edge [live-change, rapid] | `container` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-locale | edge [wrong-value] | `locale` (api) | The values `undefined` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-locale-live | edge [live-change, rapid] | `locale` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-classnames | edge [empty, wrong-value] | `classNames` (api) | The values `{ root: "", nope: "x" }`, `undefined` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-classnames-live | edge [live-change, rapid] | `classNames` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-styles | edge [large-font, wrong-value] | `styles` (api) | The values `{ cell: { 'font-size': '28px' } }`, `{}` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-styles-live | edge [live-change, rapid] | `styles` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-class-style | edge [empty, only-spaces, long-text, rtl, large-font] | `class / style` (api) | An empty style, spaces, `direction: rtl`, a long one with letters of 28 px | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-class-style-live | edge [live-change, rapid] | `class / style` (api) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-range-value | edge [wrong-value, no-items] | `value` (range) | The values `[BAD, null]`, `null`, `[at(18), at(9)]`, `[]` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-range-value-live | edge [live-change, rapid] | `value` (range) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-range-placeholder | edge [empty, only-spaces, long-text, no-spaces, rtl, no-items] | `placeholder` (range) | Empty, spaces, long ones, Hebrew, an empty list | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-range-placeholder-live | edge [live-change, rapid] | `placeholder` (range) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-range-disabled | edge [disabled-mix, wrong-value] | `disabled` (range) | The values `[true, false]`, `[false, true]`, `true`, `[]` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-range-disabled-live | edge [live-change, rapid] | `disabled` (range) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-range-allowempty | edge [no-items] | `allowEmpty` (range) | The values `[true, true]`, `[]` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-range-allowempty-live | edge [live-change, rapid] | `allowEmpty` (range) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-range-separator | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji, no-items, long-item] | `separator` (range) | Every text, an empty snippet, a drawing | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-range-separator-live | edge [live-change, rapid] | `separator` (range) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-range-order | edge [wrong-value] | `order` (range) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-range-order-live | edge [live-change, rapid] | `order` (range) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-range-disabledtime | edge [no-items, wrong-value] | `disabledTime` (range) | The values `() => ({})`, `() => undefined` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-range-disabledtime-live | edge [live-change, rapid] | `disabledTime` (range) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-range-presets | edge [many-items, no-items, long-text, wrong-value] | `presets` (range) | Forty, none, a long name, a wrong time | the list scrolls beside the columns | ok |
| v-range-presets-live | edge [live-change, rapid] | `presets` (range) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-presets-long | edge [long-text, no-spaces] | `presets` (range) | A sentence and a word of 90 letters as names | they are cut in the panel | ok |
| v-range-id | edge [empty, no-items] | `id` (range) | The values `{}`, `{ start: '', end: '' }` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-range-id-live | edge [live-change, rapid] | `id` (range) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-range-inputlabels | edge [empty, long-text] | `inputLabels` (range) | The values `['', '']`, `[LONG, LONG]` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-range-inputlabels-live | edge [live-change, rapid] | `inputLabels` (range) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-range-autofocus | edge [keyboard-only] | `autofocus` (range) | The values `true`, `false` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-range-autofocus-live | edge [live-change, rapid] | `autofocus` (range) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| m-typical | typical | `focus` (method), `blur` (method) | Focus by the method, then blur | the outline comes and goes | ok |
| m-focus-disabled | edge [disabled-mix] | `focus` (method) | On a disabled one | no error | ok |
| m-focus-rapid | edge [rapid] | `focus` (method) | Called ten times at once | no error | ok |
| m-blur-disabled | edge [disabled-mix] | `blur` (method) | On a disabled one | no error | ok |
| m-blur-rapid | edge [rapid] | `blur` (method) | Called ten times at once | no error | ok |
| v-range-autofocus-usual | typical | `autofocus` (range) | A range that takes the focus | the usual look | ok |
| v-class-style-usual | typical | `class / style` (api) | A width by the style | the field takes it | ok |

<!-- three-views runs: basic-1=c6de0ef21f57 basic-2=380cb5b496ec basic-3=d4f2fdc6e9d4 basic-4=c231cc8f9695 basic-5=54b1871f0041 basic-6=9f379eec92e5 basic-7=c5dac0b9c9b0 format-1=70cf12c5cddc format-2=71b82af3eb58 format-3=4de8033c1eea format-4=b5b069149b21 format-5=8b431838fe25 format-6=7cdcbfc91613 format-7=3573a9ff1946 twelve-hours-1=e17e1a818bd6 twelve-hours-2=0255025f2fe1 twelve-hours-3=26a7f0791065 twelve-hours-4=1350d818bdb8 twelve-hours-5=c62303deb738 twelve-hours-6=2faf0360ea4b twelve-hours-7=603e580b3bfe steps-1=5543f308862f steps-2=a6571c328251 steps-3=98133c7037a8 steps-4=5fec17251386 steps-5=0f20619eba9c steps-6=2514483afa09 steps-7=a47701a6b8ad disabled-times-1=b448e22aadf3 disabled-times-2=95de62617ec5 disabled-times-3=5fdb2e9a4234 disabled-times-4=68ee9402efea disabled-times-5=684142f3de83 disabled-times-6=b4aa3a697ef9 disabled-times-7=b212ab1ba93d confirm-1=ea5ae0b089b4 confirm-2=10a4c7c2c62b confirm-3=144792771de9 confirm-4=0adeeae6b014 confirm-5=b21c26f08ff0 confirm-6=c0883d3414b0 confirm-7=83c1f7cd59a9 change-on-scroll-1=a9c15ed9bf38 change-on-scroll-2=32c5f8ceefff change-on-scroll-3=619960831e14 change-on-scroll-4=a756f7cec445 change-on-scroll-5=41e540cb4deb change-on-scroll-6=2ce27eb7ab19 change-on-scroll-7=ed639a01bc5a range-1=e04a0c83d892 range-2=436da583b3c3 range-3=1111a4d9618b range-4=31eefc2f20e3 range-5=25aaa12452ec range-6=a576dd7bcead range-7=c581f38a1c1c range-ends-1=676866496cf4 range-ends-2=7bcfa7448987 range-ends-3=52c2b91f0453 range-ends-4=492d3de75e0e range-ends-5=9d724851d21b range-ends-6=8e1e88c73046 range-ends-7=b412db52e70c range-presets-1=29a348b6dc67 range-presets-2=59d4677a0599 range-presets-3=6705365a455d range-presets-4=196b471a703b range-presets-5=4db934c5d245 range-presets-6=964991fdefa5 range-presets-7=ac62fb4233b1 field-states-1=7e435d438e52 field-states-2=2d140c6055cc field-states-3=69b8559d8516 field-states-4=02fe701b1359 field-states-5=d4477b122125 field-states-6=afce0195cecb field-states-7=55492bef8683 sizes-1=bd169691c952 sizes-2=29ef11021011 sizes-3=d471852769e4 sizes-4=483a0a44764c sizes-5=b5346cc3f21f sizes-6=1356fd29c635 sizes-7=724d9d12b14e variants-1=10e7a96db0a1 variants-2=87178d970fe1 variants-3=3aef00b0cfeb variants-4=9e6437bb0870 variants-5=3df217d1e799 variants-6=c1450bb1e7e7 variants-7=1d850124575f status-1=982f4721d5cc status-2=a841918c8ffd status-3=663de257f1c4 status-4=cb560cd11844 status-5=326128953bdc status-6=fe0d3eee7cd6 status-7=edfb73aa10f9 icons-1=b424d88f1cf3 icons-2=8ef9e1b9bf9f icons-3=bdf16867d75f icons-4=00738f36f6d7 icons-5=50fbeaa35f83 icons-6=538cdb6e27c8 icons-7=ee7fb875a1cd cells-1=fc4009709afc cells-2=329d722fd1b8 cells-3=64df869866de cells-4=bbee4fdc06f2 cells-5=2fcb0b459a8b cells-6=ac8f679d0502 cells-7=2cd382be32fc panel-1=e690b198d88b panel-2=b5a9094862cb panel-3=e08c85b3b118 panel-4=61189ee454b8 panel-5=c438c7f0baea panel-6=a4ce6d7d7674 panel-7=a3c41b247f93 locale-1=7a8a134ca54b locale-2=588ff7ac69dc locale-3=1aa2b93e549d locale-4=d98562f31591 locale-5=c6b7fb3421c1 locale-6=722de5fbb505 locale-7=bb348dd6d3e9 events-1=e3a4b4569ad8 events-2=28a0e739c975 events-3=ac8e6e687bd2 events-4=9c07c710efc6 events-5=f5647c381669 events-6=ceb95b9b54cb events-7=2d37fed7d944 compact-1=24d8e1a3e1d8 compact-2=9f7fc2d201d6 compact-3=13e753bb93e1 compact-4=c97d159fa2d8 compact-5=52277dc7cc04 compact-6=6a01bf315de3 compact-7=944aa76f70ec semantic-1=ee6c4cb82479 semantic-2=e3417c4175cd semantic-3=300e3428e22a semantic-4=268509ea9aa3 semantic-5=5fb6ff8fe304 semantic-6=bb5a839be790 semantic-7=812ca307417f places=6f724c71d74d v-value=ae70ae7d434d v-value-live=a1de887758dd v-format=1211e714b542 v-format-live=8fe199a7e94d v-use12hours=deccb7fd7aae v-use12hours-live=12a6f5d8d971 v-hourstep=2cdc43d44999 v-hourstep-live=df4ff95d515e v-minutestep=a226d3e4ab41 v-minutestep-live=c4a1a3d3c629 v-secondstep=f6b65d24926b v-secondstep-live=079ee527cb89 v-disabledtime=4859c63113cb v-disabledtime-live=92f0bc7c78c8 v-hidedisabledoptions=678e448fbe19 v-hidedisabledoptions-live=b2dd906eec70 v-defaultopenvalue=56f386a8bfe7 v-defaultopenvalue-live=1c56c85be35e v-needconfirm=80b72d9b2d2c v-needconfirm-live=396316b1fbe8 v-shownow=75b289281eb3 v-shownow-live=61477d8d010d v-changeonscroll=146f38b0b676 v-changeonscroll-live=8dbe9a8a6f30 v-inputreadonly=47d4aaa89243 v-inputreadonly-live=1e2c2b05d672 v-disabled=2123405f030f v-disabled-live=e3293def86e6 v-disabled-open=2cf5791fd04c v-cellrender=9a00fe2e5e3a v-cellrender-live=40a7341333f1 v-cell-long=c80d58bd1d1f v-cell-big=9c1d0a6b51e6 v-extrafooter=9e3029c1f1b2 v-extrafooter-live=f70c470d19cc v-prefix=3d6def17b8ce v-prefix-live=2ea613518915 v-suffix=68d8b1d98e26 v-suffix-live=e8da153cd469 v-footer-long=c87dfb0434c6 v-footer-word=1f346aa55fd4 v-footer-big=f5a7750186e4 v-placeholder=f6870198950b v-placeholder-live=ce2493b1044c v-allowclear=2bb0dad39b6d v-allowclear-live=aac5b32d867f v-size=41c8ea81581a v-size-live=41c69053e301 v-variant=53061e14eed0 v-variant-live=7486b50cbecc v-status=91b9f13be0ea v-status-live=90c4e61b253f v-open=1e69305756a0 v-open-live=25d5e64708d9 v-placement=7cc0567c181e v-placement-live=59981d35755f v-container=5718715fe3ea v-container-live=5e2767df10c4 v-locale=9cda5e29a978 v-locale-live=ab0a31227813 v-classnames=0a9f47d35069 v-classnames-live=857b73d76824 v-styles=c1eb34684bea v-styles-live=30c03e68d34d v-class-style=9928e3a1fbb0 v-class-style-live=64bfe662472c v-range-value=b0f830bad4d6 v-range-value-live=50ff6b34f14b v-range-placeholder=7b776b768b2b v-range-placeholder-live=68d0e56451bc v-range-disabled=c55b51459013 v-range-disabled-live=be2da6b04aba v-range-allowempty=78eba55000a9 v-range-allowempty-live=a8526aaf3af4 v-range-separator=15a05993548a v-range-separator-live=c08883d4feec v-range-order=10f33e0c94dc v-range-order-live=696789e7eefd v-range-disabledtime=3d471769f6ab v-range-disabledtime-live=fd5598107e95 v-range-presets=df71813c0321 v-range-presets-live=248eb93f94d2 v-presets-long=c368129708b2 v-range-id=26e1604c656f v-range-id-live=f31861e3a58b v-range-inputlabels=97590b8126b6 v-range-inputlabels-live=292a7c5d392a v-range-autofocus=28573163137a v-range-autofocus-live=8b895f758485 m-typical=c62e95ffcaad m-focus-disabled=9c3569f33bf1 m-focus-rapid=e5cf7d2c5c1d m-blur-disabled=128801640417 m-blur-rapid=48e1cb15ecd7 v-range-autofocus-usual=161b768c3ecf v-class-style-usual=8e1d1114f986 -->
