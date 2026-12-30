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

<!-- three-views runs: basic-1=10b36c49c47a basic-2=85e8fac3764a basic-3=29e80601af59 basic-4=6429b19dadc4 basic-5=beb924c8e376 basic-6=9b9e7ffed41f basic-7=d0bd219f8d03 format-1=ff4986c568cb format-2=85dbac46aeaa format-3=5205e89dd79e format-4=9442a821c3b4 format-5=2d77552067fd format-6=c8dc520f909f format-7=7ad940961078 twelve-hours-1=bc67d983eff5 twelve-hours-2=692ea7a67a36 twelve-hours-3=371ff233c55c twelve-hours-4=64c6d18062bf twelve-hours-5=b7c875f5fde3 twelve-hours-6=9643aee0d803 twelve-hours-7=57047dd07a49 steps-1=099b9ae44418 steps-2=989d42248992 steps-3=f1283fd0909f steps-4=2ac4107af66c steps-5=eefe1c0ad0d5 steps-6=c027c5345631 steps-7=fba3e8466a3f disabled-times-1=95ed585ff99f disabled-times-2=ea06490878f3 disabled-times-3=1eeccad9cddd disabled-times-4=1fd733b6b51b disabled-times-5=35dda0e698ae disabled-times-6=2beb5ed1e322 disabled-times-7=99080f3d95dc confirm-1=ff1ddaae0608 confirm-2=6d3ba0418ef6 confirm-3=29008b84ad4b confirm-4=6478ab3339a0 confirm-5=6f9e17f0ad66 confirm-6=430c3b8a622a confirm-7=2339cb526188 change-on-scroll-1=0b25e4f91097 change-on-scroll-2=23111d99aef4 change-on-scroll-3=e0a185f387b6 change-on-scroll-4=e7cc906fd762 change-on-scroll-5=1ba727cb934c change-on-scroll-6=a845d2b0472f change-on-scroll-7=ca9cc821b47d range-1=96e2a2913f86 range-2=58c5df89c2f2 range-3=81d31b3ba584 range-4=c441bb04bb97 range-5=a78bfbc7d42a range-6=054d504df257 range-7=17cc0ff33053 range-ends-1=6b142b1e5fe8 range-ends-2=f8e1b043008f range-ends-3=b3c29d1d35f1 range-ends-4=3775c9674773 range-ends-5=2654bf9c7eb3 range-ends-6=35f7dc7dd294 range-ends-7=3d6755a14aaa range-presets-1=1fbe8d82c599 range-presets-2=ece3427c23c4 range-presets-3=76504d4add0b range-presets-4=bdb91b739895 range-presets-5=eee8359606e3 range-presets-6=40cb98ab38fc range-presets-7=179edb54d4fb field-states-1=3f46d5570574 field-states-2=0a629da064a0 field-states-3=032ccc8082da field-states-4=b34521369dec field-states-5=4b67b4fa6980 field-states-6=6c7dfd6ff718 field-states-7=85148c69e16d sizes-1=3d71afd135bd sizes-2=62b4a9a1bf72 sizes-3=8dbea2c29cf8 sizes-4=5ecbbde24487 sizes-5=ba62839e1888 sizes-6=ec150a88d572 sizes-7=ad4c8102b0da variants-1=135af64678aa variants-2=f6e9475c775d variants-3=4bf86bb2a360 variants-4=479ec9e76c5f variants-5=01edbafc1d27 variants-6=86fe6b549398 variants-7=81ff97de38e2 status-1=49573486a8ea status-2=6e322f8680db status-3=6ebc355b62f6 status-4=ae89008c7074 status-5=5418b551c1c4 status-6=e516fe466368 status-7=a2adafd76907 icons-1=252d16158f36 icons-2=353de9578052 icons-3=f3fa3808c0d2 icons-4=138725100518 icons-5=b46d9f75adbd icons-6=3ef82fa0ca14 icons-7=331143b22e68 cells-1=bc83da58253c cells-2=b28b8bb8a30b cells-3=4565dfd178dd cells-4=278f0ff36ee5 cells-5=7ba5a9c9a591 cells-6=0ef40fcd37b6 cells-7=44357f8a46eb panel-1=52571d3c8360 panel-2=b788a5e01994 panel-3=b1c845b36e36 panel-4=becef64f45f8 panel-5=fb9cc6d4989b panel-6=4078133b601b panel-7=082cadbd9969 locale-1=a5f2fa3be9c1 locale-2=c50a8c4ce02b locale-3=c5e2ae5078cc locale-4=923b35cf7999 locale-5=3b81ad84586d locale-6=2201664496f0 locale-7=8a22c90e3533 events-1=7d56b89af480 events-2=f87b4f4e4a1d events-3=6dc1692762e4 events-4=73fdb3e27690 events-5=ee0cbb44402e events-6=2e19836f842b events-7=2fc774bf76c7 compact-1=ac40bb1e6464 compact-2=6ce368d4e367 compact-3=65ce8ec5177c compact-4=f2b6cce6c306 compact-5=5726148e8dce compact-6=4c964ebaae1e compact-7=6de0f51ef401 semantic-1=f55bff1fba3f semantic-2=ca34a099ac9c semantic-3=cd6ba2934a2d semantic-4=a1f4aedfee90 semantic-5=660beaf8f37a semantic-6=46dfdcbf5e91 semantic-7=3fa222dff81c places=6467e45c0804 v-value=b0f8b14d028a v-value-live=5b24ce99b976 v-format=42acb696f6e5 v-format-live=1b870b86f5a5 v-use12hours=1f27138ef799 v-use12hours-live=1f1290f72364 v-hourstep=4a5560e52014 v-hourstep-live=b56c782cd946 v-minutestep=587116d489d8 v-minutestep-live=d8e7c81e5c62 v-secondstep=8d65cd025867 v-secondstep-live=b7f8e2eb67e8 v-disabledtime=1e934ce7980e v-disabledtime-live=0fea1f8d0f50 v-hidedisabledoptions=2c0144d3a76f v-hidedisabledoptions-live=73a8590213d4 v-defaultopenvalue=71c38dee5ec3 v-defaultopenvalue-live=aca87a4add80 v-needconfirm=11524b882036 v-needconfirm-live=75ecb1bd5b74 v-shownow=a9f660a3e9d3 v-shownow-live=7b01539e0d22 v-changeonscroll=4d90042adbdb v-changeonscroll-live=1ed35df2ba42 v-inputreadonly=1c0cd27c066a v-inputreadonly-live=a35b460a57ce v-disabled=bce8cb5d8f15 v-disabled-live=4da379c7fba4 v-disabled-open=68fcf1649364 v-cellrender=4481589f1c58 v-cellrender-live=8c4342329e45 v-cell-long=e14a7e697d9a v-cell-big=748b3911f139 v-extrafooter=8c7f11a2e1a4 v-extrafooter-live=fa62ae8ad5c1 v-prefix=c176eca5c7fe v-prefix-live=cf223793a0d7 v-suffix=6e049eb1aa47 v-suffix-live=42131d4115f3 v-footer-long=ca140e9dacb4 v-footer-word=d85da73d5514 v-footer-big=b7e7a539ddbe v-placeholder=78dcc026526e v-placeholder-live=adb1146462dd v-allowclear=c51964c9954e v-allowclear-live=464206231be6 v-size=229959d9f06f v-size-live=9b02209b25a8 v-variant=d349147c9be6 v-variant-live=3e31a621bc2a v-status=4ffca2828ad8 v-status-live=9da48a5375c8 v-open=0dbd1add8be1 v-open-live=ac6bd7240b53 v-placement=83de898b33df v-placement-live=acbc4498e613 v-container=cb763d9075cb v-container-live=df5a530fbda0 v-locale=5c77b5a7c795 v-locale-live=6e221a788540 v-classnames=0250a9e65c10 v-classnames-live=3f3d24c11430 v-styles=41cd8126146e v-styles-live=146779476f8f v-class-style=2088a765641d v-class-style-live=64ed8e5e658c v-range-value=2f8d06c67a4a v-range-value-live=3586aee15683 v-range-placeholder=21cfb4db1b8d v-range-placeholder-live=563868e1b282 v-range-disabled=3131fe478efc v-range-disabled-live=0cb0170ec631 v-range-allowempty=b927a5abc566 v-range-allowempty-live=029dd2def379 v-range-separator=1512ee1079f3 v-range-separator-live=da020a674b24 v-range-order=d8c856934959 v-range-order-live=17c9b29029e7 v-range-disabledtime=3dccc322adea v-range-disabledtime-live=d022e86581c9 v-range-presets=1eb4bf1a564f v-range-presets-live=5b8933cf1113 v-presets-long=ea091efef467 v-range-id=cadb6781edf7 v-range-id-live=31ec43b52e99 v-range-inputlabels=040c88280297 v-range-inputlabels-live=24c8e6bb8d0d v-range-autofocus=537e64dbb9a1 v-range-autofocus-live=fcf140bc4f45 m-typical=9888ac4340b1 m-focus-disabled=e4c8ec68b220 m-focus-rapid=07a623cca93c m-blur-disabled=564c2b15e18e m-blur-rapid=2fb2e3eaf1c8 v-range-autofocus-usual=d65a9f69259e v-class-style-usual=315fe7c568f1 s-choose=35a08ea01ab1 s-now=2c65221a88bc s-given=c931e99fe49c s-unread=7f15e75bd5ab s-double=026225d87e75 s-tab=2077b0ba74cd s-form=e0bad0b766d0 s-halves=e2dcc9b70068 s-limit=2956119dcf08 s-null=8af253b6d1b1 s-clear=d5ae9045d3bc s-beside=58f0ab44865e texts-range-ends=4535e5493133 texts-locale=94c6e41bb445 r-swap=48e51275494b r-now=6a5165d041fb r-focus=e1b85f42e61e r-preset=ccbad973dbfd r-scroll=ef557b639b30 f-away=c9cab23e9738 f-same=82fbec5cc36d f-drawer=fc58115ae7a6 -->
