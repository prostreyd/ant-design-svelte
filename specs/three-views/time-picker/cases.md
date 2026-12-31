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

| Id | Level | Covers | Case | Expected | Result | Place |
| --- | --- | --- | --- | --- | --- | --- |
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
| v-presets-long | edge [long-text, no-spaces] | `presets` (range) | A sentence and a word of 90 letters as names | each name is whole, on as many lines as it takes | ok |
| v-range-id | edge [empty, no-items] | `id` (range) | The values `{}`, `{ start: '', end: '' }` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-range-id-live | edge [live-change, rapid] | `id` (range) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-range-inputlabels | edge [empty, long-text] | `inputLabels` (range) | The values `['', '']`, `[LONG, LONG]` | nothing is cut without an ellipsis, over another part or past its place | ok |
| v-range-inputlabels-live | edge [live-change, rapid] | `inputLabels` (range) | Changed five times in a row while it is shown | the last value is drawn, no error | ok |
| v-range-autofocus | edge [keyboard-only] | `autofocus` (range) | The value `false` in one range, switched to `true` in another | the start of the second range has the focus | ok |
| v-range-autofocus-live | edge [live-change, rapid] | `autofocus` (range) | Changed five times in a row while it is shown | the field keeps its look, no error | ok |
| m-typical | typical | `focus` (method), `blur` (method) | Focus by the method, then blur | the outline comes and goes | ok |
| m-focus-disabled | edge [disabled-mix] | `focus` (method) | On a disabled one | no error | ok |
| m-focus-rapid | edge [rapid] | `focus` (method) | Called ten times at once | no error | ok |
| m-blur-disabled | edge [disabled-mix] | `blur` (method) | On a disabled one | no error | ok |
| m-blur-rapid | edge [rapid] | `blur` (method) | Called ten times at once | no error | ok |
| v-range-autofocus-usual | typical | `autofocus` (range) | Switched on in a range that is shown | its start has the focus and the outline | ok |
| v-class-style-usual | typical | `class / style` (api) | A width by the style | the field takes it | ok |
| s-choose | typical | `value` (api), `needConfirm` (api) | Choose 14, 05 and 09 in the columns, then OK | before OK the application has nothing, after it 14:05:09; the panel is closed | ok | A4 (H1 F1 S2 R1) |
| s-now | typical | `showNow` (api), `format` (api) | "Now" with `HH:mm`, then OK | the application gets the minute that the field shows, with zero seconds | ok | A23 (H2 F2 S1 R2) |
| s-given | edge [change-while-open] | `value` (api) | Hour 11 waits for OK, a button of the application in the panel sets noon, then OK | the field shows 12:00:00 at once, and noon stays after OK | ok | A14 (H1 F3 S1 R2) |
| s-unread | edge [wrong-value, keyboard-only] | `needConfirm` (api) | Hour 11 waits for OK, "99" is typed over it, Enter; then hour 10 and OK | under "99" OK is off and nothing is taken; then 10:00:00 is | ok | A7 (H1 F2 S1 R1) |
| s-double | edge [double-click] | `value` (api) | A double click on 12, then on minute 05, without OK | the numbers of the first clicks: 12:05:00 | ok | B4 (H2 F2 S2 R1) |
| s-tab | edge [keyboard-only, escape-midway] | `needConfirm` (api) | Without OK: type 11:22:33, Down, Tab out of the panel; then type 13:00:00, Down, Escape | Tab takes 11:22:33, Escape drops 13:00:00 | ok | A7 (H1 F2 S1 R1) |
| s-form | middle | `value` (api) | Enter in the field of a form: closed, with "99", with 10:20:30; then the submit button | the form is sent once, by the button, with 10:20:30 | ok | A10 (H1 F2 S2 R1) |
| s-halves | middle | `use12Hours` (api), `locale` (api) | With 12 hours in English, Russian and Chinese: 22:35:48 and 13:05:00 in a field of its own width; "1:05:00 дня" typed | every time is seen whole with its half of the day; the typed one is 13:05:00 | ok | B4 (H2 F2 S2 R1) |
| s-limit | edge [live-change, touch-only] | `disabledTime` (api) | The hours are scrolled to their top, then other hours are disabled | the column stays where it was scrolled | ok | D5 (H3 F3 S2 R2) |
| s-null | edge [wrong-value] | `prefix` (api), `extraFooter` (api), `allowClear` (api) | `null` in the props that are often filled later | the field is drawn with its time, the panel opens | ok | C1 (H2 F3 S2 R1) |
| s-clear | middle | `allowClear` (api), `size` (api) | The clear button in the three sizes, beside the one of an Input | the center of the button is 12 px or more from the text; it empties the field | ok | B1 (H2 F1 S2 R1) |
| s-beside | middle | `compact` | A time and a range beside a Select in a row that is not a block | the times and the value of the Select are seen whole | ok | B4 (H2 F2 S2 R1) |
| texts-range-ends | typical | `range-ends`, `placeholder` (range) | Look at the texts of the fields | each can be read whole | ok | B4 (H2 F2 S2 R1) |
| texts-locale | typical | `locale`, `locale` (api) | Look at the texts of the fields | each can be read whole | ok | B4 (H2 F2 S2 R1) |
| r-swap | typical | `value` (range), `order` (range) | A range of 10 January 2020: the start is set to 20:00, the end to 19:00 | the ends stand in order, 19:00 and 20:00, both still on that day | ok | A7 (H1 F2 S1 R1) |
| r-now | typical | `value` (range) | A range of 10 January 2020: "Now" at the start without OK, with `order={false}`, then a press beside the field | the start is the present time on 10 January 2020, the end is not changed | ok | A7 (H1 F2 S1 R1) |
| r-focus | edge [keyboard-only] | `value` (range) | With the keys: the start is changed to 10, then Down at the end | the focus stands on 17, the hour of the end | ok | B4 (H2 F2 S2 R1) |
| r-preset | middle | `presets` (range), `disabled` (range) | The start 12:00 is disabled; the presets 8 to 11 and 13 to 16 | the first cannot be pressed and empties nothing, the second gives the end 16:00 | ok | A7 (H1 F2 S1 R1) |
| r-scroll | edge [mid-animation, rapid] | `value` (range) | With `changeOnScroll`: the hours of the start are scrolled, and the end is pressed before they rest | both ends keep their times | ok | A15 (H1 F3 S1 R3) |
| f-away | edge [change-while-open] | `value` (range) | 10:30:00 is typed over the start, another window takes the focus and gives it back | the text stays and the panel is open; the application keeps 9 o'clock | ok | A7 (H1 F2 S1 R1) |
| f-same | typical | `value` (api), `onchange` (api) | Hour 9 of 09:00 is pressed again, then OK | no `onchange`, the application keeps the time | ok | A7 (H1 F2 S1 R1) |
| f-drawer | edge [zoom-200] | `value` (api) | A time in a drawer, in a window of 260 px in height | the whole panel is in the window, OK and hour 9 in sight | ok | A10 (H1 F2 S2 R1) |
| f-reset | typical | `value` (api), `value` (range) | A native form with a time and a range that the application holds is reset | every field still shows the time that is held | ok | A7 (H1 F2 S1 R1) |
| f-reset-typing | middle | `value` (api) | The form is reset while 11:22:33 is being typed over 09:00, then Tab | the typed text goes, 9 o'clock is shown and kept | ok | B7 (H2 F3 S1 R1) |
| f-label | typical | `value` (range), `id` (range) | The label of a range in a form is pressed | the start has the focus | ok | B4 (H2 F2 S2 R1) |

<!-- three-views runs: basic-1=b26397341e60 basic-2=26c341a2bbf6 basic-3=b79d3dce53c4 basic-4=a18ddd3749bd basic-5=7a4478d9caa3 basic-6=59d0e273dae4 basic-7=3858942b670f format-1=229c8647c806 format-2=0f42abc483aa format-3=955ed26c51d8 format-4=7333605ec9e1 format-5=25b0f2a28009 format-6=4ab348e8a617 format-7=fe3ab78ae75e twelve-hours-1=c54771749616 twelve-hours-2=3680dbb50f53 twelve-hours-3=9ac0ed630424 twelve-hours-4=e0d168f39ecb twelve-hours-5=f5f122ca9636 twelve-hours-6=a4b3aa4f46b7 twelve-hours-7=2a24e9a7e83a steps-1=cb35dd3b9e41 steps-2=47112826ddd8 steps-3=cce36fe01125 steps-4=c2042e5b3012 steps-5=83e4c304dc59 steps-6=cce4deaea898 steps-7=8c63efd45824 disabled-times-1=0425d46f68a6 disabled-times-2=0b995122a2ca disabled-times-3=3c17524f5398 disabled-times-4=018edea97ff4 disabled-times-5=a6dbadd71cee disabled-times-6=04f6f41e1368 disabled-times-7=944a78a09d01 confirm-1=639041fc56f3 confirm-2=4b2d56702fba confirm-3=6a8a7763ee1d confirm-4=1e78a1028735 confirm-5=63fac0dcae01 confirm-6=dccc10c132ec confirm-7=8c6c75b7ad02 change-on-scroll-1=a3f2d5237dd4 change-on-scroll-2=2b42a95d2b08 change-on-scroll-3=5bdea7944880 change-on-scroll-4=2a8bc847f750 change-on-scroll-5=07fed1e404e4 change-on-scroll-6=25002874b44b change-on-scroll-7=ec6e56490396 range-1=1a778c8be0ba range-2=4eb5ab2ac5db range-3=41346bcdcf4b range-4=da2e3cf378f9 range-5=ac10c39085a5 range-6=c540e7d1bcd4 range-7=7d2335ea8647 range-ends-1=b6f74eaad08a range-ends-2=55c666907d48 range-ends-3=5b326a66040d range-ends-4=1c9c23eb8569 range-ends-5=801c2e548355 range-ends-6=62d156c55590 range-ends-7=1bedea3411ef range-presets-1=74d69179c363 range-presets-2=463ad62d95d0 range-presets-3=01553319a2e5 range-presets-4=7653c7eadce3 range-presets-5=3cadad6cd46f range-presets-6=95af52265e28 range-presets-7=91a5db078cfe field-states-1=5c10157202e4 field-states-2=bfeadec7dbf7 field-states-3=4956fd8ac950 field-states-4=de99af6aac87 field-states-5=3de85cc22071 field-states-6=569550638e42 field-states-7=7fe4057c1142 sizes-1=e8c09ca9843b sizes-2=1b714f23a8c2 sizes-3=e0adbd583a1b sizes-4=00f22adec0da sizes-5=ab3de06efbc8 sizes-6=3776c53d6fb5 sizes-7=db34501be32c variants-1=843a2ac0f632 variants-2=6b6720974d61 variants-3=6b292983864e variants-4=52579e9ede6f variants-5=29443a9b89a1 variants-6=49280244c675 variants-7=ced028093564 status-1=57cca61e8c4a status-2=0fc303873dff status-3=e29dd7cbe8a0 status-4=a123563b9996 status-5=69b322302dae status-6=7c879544382d status-7=6f130b94f4f8 icons-1=f1984e7be89c icons-2=c27a859406f5 icons-3=07ffe1e3174a icons-4=3ce9a8f00bc0 icons-5=165b672d04b1 icons-6=a892d09ea863 icons-7=a662ceb0ec05 cells-1=47b0b5735f66 cells-2=51373e6f0b6a cells-3=6c1eac2c0d96 cells-4=1b26df92b8ff cells-5=c87cf13c6ba9 cells-6=8b7a9f069198 cells-7=486e39226d9a panel-1=f58e1093115f panel-2=8fa08d4b8c33 panel-3=986e628dd7f9 panel-4=17fe17aad00e panel-5=5b5b0c4574a5 panel-6=cf4e1b308bd8 panel-7=831183912bea locale-1=d883e168412c locale-2=df11db5c6d23 locale-3=8733323d0cfa locale-4=e481a094a5e1 locale-5=edf4fcad853f locale-6=d7fa6a645a9a locale-7=b4fe0b8aa310 events-1=06de60a1bc5b events-2=7ee95644ea27 events-3=f23f44a51562 events-4=8b2ea3452462 events-5=4c478a14dc7d events-6=a8aa0c5fdfb5 events-7=07fb0f3b10dc compact-1=7a9690d8f461 compact-2=49da025c2e10 compact-3=61719d285fa2 compact-4=274763a2c13e compact-5=67776e214e1b compact-6=402ba5d8bbb6 compact-7=2ccedebc035c semantic-1=011d5cf6867b semantic-2=c5173820e323 semantic-3=46cd13be8a1e semantic-4=5edfeb36aa11 semantic-5=ecb1f121eaed semantic-6=b990274a8aae semantic-7=7d6a91976bb6 places=3e5602525416 v-value=3bfe976cd4cd v-value-live=5e36341de40e v-format=dabdf38c801e v-format-live=6fb2fe095fc8 v-use12hours=15a95e3850e6 v-use12hours-live=ba1177f52fba v-hourstep=187f187f5d95 v-hourstep-live=4bac11e49960 v-minutestep=ee53e3174348 v-minutestep-live=832fb388e468 v-secondstep=a4f18645590c v-secondstep-live=ed67f4fa69e2 v-disabledtime=9288cbbe0039 v-disabledtime-live=19b1aeaf3e68 v-hidedisabledoptions=f9020629d5b3 v-hidedisabledoptions-live=4b0b7089b76c v-defaultopenvalue=dc51bc7d3112 v-defaultopenvalue-live=0304affe1406 v-needconfirm=8e3db467094d v-needconfirm-live=394f513b855a v-shownow=99250492be01 v-shownow-live=0bcfb3a7d4b0 v-changeonscroll=25e305d6b090 v-changeonscroll-live=88392733646f v-inputreadonly=7cae8fdb7e54 v-inputreadonly-live=cef2ccb20556 v-disabled=42bdec570932 v-disabled-live=9a458eb4b787 v-disabled-open=e68c090d8fc6 v-cellrender=f0cdd4e5f65e v-cellrender-live=a70f80cc37f1 v-cell-long=2a8c227e1822 v-cell-big=5c623e53ec76 v-extrafooter=0a3ffb59ef50 v-extrafooter-live=a00658c56503 v-prefix=7964d1b58cf3 v-prefix-live=167f25a9f8e4 v-suffix=33d9ac8d1ae4 v-suffix-live=174941609d20 v-footer-long=1f89bf8f03a0 v-footer-word=ca3c93ffd08d v-footer-big=66578995cf49 v-placeholder=03bb7c9647ca v-placeholder-live=27e60324f9cd v-allowclear=0e9a601cb6e2 v-allowclear-live=016cc9b8a040 v-size=6c62a368cf84 v-size-live=ba70fffbd47b v-variant=1346061561c7 v-variant-live=41f061380193 v-status=4d334be1e0fa v-status-live=94fbbad70aed v-open=b5b6e1dffcf6 v-open-live=2c295bcca261 v-placement=dbca2873bd8c v-placement-live=1add55884e75 v-container=bd1b7de2e6bb v-container-live=315f1256baf8 v-locale=65ec55b3a80a v-locale-live=ba2f37b2b848 v-classnames=2ad3a5ff10c1 v-classnames-live=cf8cc33ca2fd v-styles=1b68d0fa3f60 v-styles-live=9df7bf7ae94a v-class-style=0c2ee98c0f1c v-class-style-live=3e5eb756547a v-range-value=b551c85b7783 v-range-value-live=c05c69ee751b v-range-placeholder=3b551750f084 v-range-placeholder-live=4dd577637c59 v-range-disabled=b1d77e65af25 v-range-disabled-live=8c8757706d3d v-range-allowempty=525d0d79221e v-range-allowempty-live=1200690e6063 v-range-separator=8d5c020ef1d8 v-range-separator-live=afafa524022a v-range-order=2f602f15b3a3 v-range-order-live=b28189d331d7 v-range-disabledtime=7a437ecd4e4c v-range-disabledtime-live=e48dcecb89d6 v-range-presets=87c3ac98ab7a v-range-presets-live=fa82ede66b5c v-presets-long=d1f3677dab83 v-range-id=1823dec5885f v-range-id-live=20b8701e46d1 v-range-inputlabels=2ba0872c2bcf v-range-inputlabels-live=7176db563e54 v-range-autofocus=3c254b11578d v-range-autofocus-live=a3e8ba552942 m-typical=ba29c8738bdf m-focus-disabled=ddbe3cf394e7 m-focus-rapid=1b0dfb3a41b2 m-blur-disabled=cf30eddb6b83 m-blur-rapid=dc201ba14f4b v-range-autofocus-usual=9d19dfe47559 v-class-style-usual=2e0604901c15 s-choose=0191c304908e s-now=7b3cb12a50e3 s-given=69999fdf799f s-unread=bdb3ea7eaf3c s-double=13e836e2e41f s-tab=53392c9fa2a1 s-form=52d3dc2e6c74 s-halves=0b21f4ed2ada s-limit=af9edae918d8 s-null=81e8f07f76a6 s-clear=9d758e472561 s-beside=b71b2eb80abb texts-range-ends=229ec2d39cc6 texts-locale=b12f81236b0f r-swap=c78d79020370 r-now=0b423c66348a r-focus=75b2332a5abb r-preset=444689bbc962 r-scroll=6736a05e5587 f-away=3351518e27a7 f-same=213ac40a3768 f-drawer=9f4e4cd3b37c f-reset=2c6a90885fa1 f-reset-typing=6d089a014ad6 f-label=ea8bd9f46a7c -->
