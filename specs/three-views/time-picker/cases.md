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
| v-readonly-cross | edge [readonly, no-items] | `inputReadOnly` (api) | The cross of a read-only time and of a read-only range is pressed | three empty inputs, no cross left, no panel open | ok | B4 (H2 F2 S2 R1) |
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
| v-status-item | edge [empty, live-change] | `status` (api) | In an item with an error: no status, `status=""` and a warning; then the error goes | red, plain, yellow; then plain, plain, yellow | ok | A19 (H2 F1 S1 R1) |

<!-- three-views runs: basic-1=a5ae9ecf58dd basic-2=5d2a540f82cc basic-3=60ee9c5eadf8 basic-4=52cfebf9ef09 basic-5=76bd8a4c814a basic-6=b62bacf531e5 basic-7=7cce266ac96b format-1=72deaff10506 format-2=2494a3e994d0 format-3=49dda09aadeb format-4=74de6b50fc81 format-5=63a7b36705ae format-6=89935d730484 format-7=3033e80cf02c twelve-hours-1=d59b9b2536f0 twelve-hours-2=fbd24baeb652 twelve-hours-3=d331a63d81cd twelve-hours-4=daa99af564c8 twelve-hours-5=5b937bec1949 twelve-hours-6=39d2e175ab05 twelve-hours-7=0de24a0e7216 steps-1=a3d0782fada1 steps-2=5e76f807b1b2 steps-3=e975ac1af110 steps-4=6628c6f116fa steps-5=668c29627a6f steps-6=df6bb445cb40 steps-7=09a1a46c5119 disabled-times-1=c48ba2ba4448 disabled-times-2=5983ceddc02a disabled-times-3=97b9aca40a10 disabled-times-4=89195e11a832 disabled-times-5=5a4fb161e856 disabled-times-6=79257208ce05 disabled-times-7=97d252389fa8 confirm-1=9e8543ba2f71 confirm-2=64f256e47762 confirm-3=eaa4c42f98e0 confirm-4=316611d89a62 confirm-5=af462a40f6e0 confirm-6=7f32626034bd confirm-7=a258ba370e10 change-on-scroll-1=228d119d326f change-on-scroll-2=45c407c97879 change-on-scroll-3=df24c5cea5ca change-on-scroll-4=6ec2469d1d13 change-on-scroll-5=2a72f8424daa change-on-scroll-6=0df50ec89958 change-on-scroll-7=2c12fe737291 range-1=5529c78fc299 range-2=acf36c71f99d range-3=b2f6322151f2 range-4=f38e616c62fe range-5=c11bfa5bf8ee range-6=89e8bbcb68af range-7=d4ac301552f5 range-ends-1=47a448501843 range-ends-2=7420aa9e60e3 range-ends-3=15ae6c50e118 range-ends-4=b5032e284e10 range-ends-5=98fe325f7932 range-ends-6=20ea49811e9c range-ends-7=597f6cee6494 range-presets-1=e05686623be9 range-presets-2=711e05c8bde8 range-presets-3=735134159c1d range-presets-4=124a6d9ebb79 range-presets-5=006970a50aff range-presets-6=e3a1fa3286e3 range-presets-7=6d30998018a0 field-states-1=c98acaccaec6 field-states-2=7ff9e1c13f4e field-states-3=4524a167264c field-states-4=fc2b27ea030c field-states-5=c87c44a375ba field-states-6=4fbd7561b5a1 field-states-7=102bc54c60ea sizes-1=ed2422cbbabc sizes-2=339012d44f9a sizes-3=f8d72751ce7b sizes-4=a24ed6077765 sizes-5=78ea967c1a32 sizes-6=dab32a5bc110 sizes-7=ba5833ef2c31 variants-1=e9072fdbf7cb variants-2=d81ea8223a73 variants-3=6878fc8c77ed variants-4=08803b770671 variants-5=12eed2d64dc3 variants-6=6a93128a643f variants-7=7d1b563abd0a status-1=20f211ad1cb2 status-2=4ab51728533f status-3=1e7ec65a1187 status-4=22499e3db967 status-5=eb4ce4956762 status-6=5fb260abda0e status-7=6904c298acd2 icons-1=907d5cb2ccae icons-2=ed2e106fc24c icons-3=e79469a6ca89 icons-4=d74901121847 icons-5=50f2844c4d4c icons-6=d948eb60cbab icons-7=f958ebb3d4cd cells-1=5927e45bff3e cells-2=33ca3afd12cc cells-3=d791b0529586 cells-4=a9902f69162b cells-5=f26bffacf624 cells-6=f8da866d7438 cells-7=74f6f06325aa panel-1=9fdad2bcfd07 panel-2=8b5469830784 panel-3=e475ba8b9d86 panel-4=4f44d6e63ab0 panel-5=2f4cdc2bf477 panel-6=7c4a5eb4f05b panel-7=3407e21b7046 locale-1=f9d7c1167771 locale-2=401a4fb96f9e locale-3=d39b8bb4d658 locale-4=ec85a8fba514 locale-5=660c4e33e17b locale-6=c2f4525eab56 locale-7=3f95a60e366f events-1=266e92b3ef27 events-2=8885b6734133 events-3=1f8a6ecbe7f6 events-4=c926eb1d51d1 events-5=5b2a88a26f78 events-6=efa7361f2fda events-7=97fc8cac0e9e compact-1=635382734392 compact-2=4fb33f46a2c5 compact-3=75fd7b2dc16d compact-4=73b0196c2ace compact-5=e1ecbded18ed compact-6=071313bcc75d compact-7=fed354b2e302 semantic-1=1df44340a39e semantic-2=0860a2935485 semantic-3=53cf2610aa89 semantic-4=6b310c3d9081 semantic-5=a2450ce177a2 semantic-6=91cb1b7a6456 semantic-7=cb98584ff9a5 places=f24aa9be522c v-value=5570f8d9a3db v-value-live=8ff5a99bca84 v-format=711f416e6309 v-format-live=9914571ca1f4 v-use12hours=c9c2319818f9 v-use12hours-live=49e1afa00841 v-hourstep=10bb3270fb01 v-hourstep-live=84a646feda72 v-minutestep=0a2f727c487b v-minutestep-live=ea7c42f942d2 v-secondstep=c124ae287ae3 v-secondstep-live=f82a35cc7b86 v-disabledtime=9ed38b49ba6a v-disabledtime-live=d0ea20696740 v-hidedisabledoptions=d116301ce4b5 v-hidedisabledoptions-live=0aee70e39dd4 v-defaultopenvalue=6b97c30410e3 v-defaultopenvalue-live=aecd3ab6fcb1 v-needconfirm=18f757cf8dfd v-needconfirm-live=9698fd838819 v-shownow=fdcbb17506d5 v-shownow-live=c6cef10324d6 v-changeonscroll=68ad65c8b684 v-changeonscroll-live=c5e1b98b380b v-inputreadonly=8c3f57b6b019 v-inputreadonly-live=88028a8242a2 v-readonly-cross=3bd8effe2691 v-disabled=af7b06c13ac4 v-disabled-live=aa5c01de7df4 v-disabled-open=1b16411a60b2 v-cellrender=d0252ddec173 v-cellrender-live=2d81f9fbcd4c v-cell-long=2a2ea857e936 v-cell-big=66458a34cfd4 v-extrafooter=be2e242a0f44 v-extrafooter-live=6512f1255946 v-prefix=27a499141c67 v-prefix-live=99c7d1ee41e3 v-suffix=126da7a9a189 v-suffix-live=d745aebc5b36 v-footer-long=b85e1f0d6887 v-footer-word=d9e0ce2607d7 v-footer-big=e4a04866056f v-placeholder=f3998a17f466 v-placeholder-live=1c640399ff4f v-allowclear=7e8fdbecfb38 v-allowclear-live=b9724df7092f v-size=78cd00906217 v-size-live=10bba567e390 v-variant=2d2dcbed0391 v-variant-live=5b3b7b8564c8 v-status=7b1055cb9259 v-status-live=0cddf849fb60 v-open=ad5251f065ea v-open-live=daac80656482 v-placement=533ee192030f v-placement-live=006763151820 v-container=547099aebeb3 v-container-live=beb8bd68b3b5 v-locale=43e526d4d88b v-locale-live=443a358a942b v-classnames=cf2a22ce5e82 v-classnames-live=958204e498f0 v-styles=d80121b58889 v-styles-live=2742231e0f1f v-class-style=80060f3d8b84 v-class-style-live=67e16f12deb9 v-range-value=5975e67fc591 v-range-value-live=bd11ce8ed46d v-range-placeholder=1152dc64f1a6 v-range-placeholder-live=9ecc346d982d v-range-disabled=9079fbe635b1 v-range-disabled-live=285a68bcb11c v-range-allowempty=3d8e68be4291 v-range-allowempty-live=43fe9ab1230c v-range-separator=295320f9d0e0 v-range-separator-live=1b7c6ab5d067 v-range-order=6a6567d73bb6 v-range-order-live=dad79e2e2125 v-range-disabledtime=aa51f115206d v-range-disabledtime-live=50df43330233 v-range-presets=18eeac5d2e33 v-range-presets-live=334fef7fbccc v-presets-long=c24be0390378 v-range-id=968ffb6118c9 v-range-id-live=bc2943d132bb v-range-inputlabels=43c2b111bc27 v-range-inputlabels-live=5cf3ae2b5e41 v-range-autofocus=d33f81c68b74 v-range-autofocus-live=3bb2b2b558fb m-typical=ede459416cd7 m-focus-disabled=c645d07d8c48 m-focus-rapid=050c957d6c4a m-blur-disabled=62d92aa54256 m-blur-rapid=b5288aad9524 v-range-autofocus-usual=6d9ef970a5dd v-class-style-usual=2ad36565b06f s-choose=bdae72cb94ae s-now=2a50b6a1cc08 s-given=f44f6871b5d4 s-unread=648f40715109 s-double=91b4613cfbe1 s-tab=8135fbf970f4 s-form=a0d1832cd7bf s-halves=f689936b8b29 s-limit=c12c0c0f4369 s-null=44a8f1e8d1b3 s-clear=c97f371274be s-beside=c35043fb96b9 texts-range-ends=523a1829b2a1 texts-locale=9eb37e1699ba r-swap=951b989cb164 r-now=3d2f2a3a35da r-focus=8ce4380f1a0b r-preset=a37f5ff30719 r-scroll=a24133fdb9be f-away=aae5b18cf992 f-same=c2d0ad325c3c f-drawer=3d3d2330e53a f-reset=d6f2e7abce3a f-reset-typing=bbea284753dd f-label=e0d7a1c2e1a1 v-status-item=b86de27452d8 -->
