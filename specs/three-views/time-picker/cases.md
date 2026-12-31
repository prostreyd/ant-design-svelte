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

<!-- three-views runs: basic-1=5111ee6d494d basic-2=1b42fa1078d7 basic-3=b4c3e1f1eb51 basic-4=5e4d77a59fed basic-5=4bd58e5c0794 basic-6=b411b4e97c28 basic-7=4870be9df427 format-1=2caec7df6b8d format-2=124d05ceb5f2 format-3=6798f6bbd07b format-4=c7dc3f609317 format-5=8698ab99aeb5 format-6=e79922da4c8c format-7=893a5ff919e5 twelve-hours-1=0557bef93cae twelve-hours-2=b0d196b8872e twelve-hours-3=e84e745e7abe twelve-hours-4=49e1df9aff84 twelve-hours-5=404d4259be2f twelve-hours-6=ce79b22b7443 twelve-hours-7=2df5a24148cf steps-1=9abb6164f387 steps-2=151b639796dd steps-3=404aae341eec steps-4=0d312ef91cd3 steps-5=10a3bf95ebf8 steps-6=500ce2d980b6 steps-7=3a8b33ac7779 disabled-times-1=6556a91f0c7a disabled-times-2=07c229fd3de1 disabled-times-3=5877c807d9d6 disabled-times-4=27856f5348d3 disabled-times-5=68d291c9b335 disabled-times-6=a02646fd754f disabled-times-7=0664bf5a05d0 confirm-1=5349feddaa5e confirm-2=73477baca7aa confirm-3=8d8eff382929 confirm-4=6aa6c29bea1e confirm-5=c614566394fc confirm-6=f446af15f42c confirm-7=b6e4f3b968f1 change-on-scroll-1=b4d56d261fa7 change-on-scroll-2=f890aa44af62 change-on-scroll-3=6abc205ee0d7 change-on-scroll-4=5c52c4ca8279 change-on-scroll-5=222db3ee3b75 change-on-scroll-6=24a69a92095a change-on-scroll-7=d704be1585ee range-1=03ec09b6098f range-2=0277e5e4f291 range-3=456420aad9e7 range-4=1275ef0fe372 range-5=59333e4e0a12 range-6=c4778a3d9eb7 range-7=752495d320e4 range-ends-1=c0239d4e49ce range-ends-2=ca58fe562824 range-ends-3=2a7bf07929ec range-ends-4=c5dd8401f391 range-ends-5=5e344c2784c4 range-ends-6=28586ddde46f range-ends-7=ed2e0a6d1819 range-presets-1=1340e519af8d range-presets-2=1f6ec1dc55ec range-presets-3=7b3c2a3a686f range-presets-4=478dbb937c06 range-presets-5=a581745c88f4 range-presets-6=36181b9ce5b0 range-presets-7=1009adffef9c field-states-1=5dd1892bea5d field-states-2=e2e727a2d56f field-states-3=06ce7ac58576 field-states-4=63437848fe0c field-states-5=2122f64f9b2c field-states-6=1eb3beabe4ba field-states-7=81d8aabd47ec sizes-1=0da5e188fb73 sizes-2=febc5506b66a sizes-3=3ea0805b49d1 sizes-4=32d9dcdb9a4f sizes-5=3d4601e18514 sizes-6=af0f6e5c4c19 sizes-7=4feadf4559b0 variants-1=02fe93d31fcd variants-2=572a33d76b2d variants-3=091e93243543 variants-4=9dcfc789463e variants-5=4acdb8c5564d variants-6=1b9aa3725424 variants-7=fb51430dbeb0 status-1=0d912fc4f42a status-2=1a273b881317 status-3=9662aef43f53 status-4=37e122065e7c status-5=1b14a093c032 status-6=73a998afc7ed status-7=bc58dc61a79b icons-1=d7967adf0f16 icons-2=6c57a7ddcd10 icons-3=8cccca997452 icons-4=45216b6b3119 icons-5=7e7c35bbeb70 icons-6=caa7cc66e610 icons-7=93137a39c331 cells-1=ad99069784e9 cells-2=7a9c01afe799 cells-3=86ab64e6213d cells-4=beeef93f5d06 cells-5=0754c1f8351e cells-6=59a0f7dc15e7 cells-7=72c4e19169cf panel-1=de99cc65432f panel-2=1046b3e240cd panel-3=e83ebcb8f343 panel-4=2a65de2f02c4 panel-5=a2ba8b059135 panel-6=3bf4e44c3e38 panel-7=c7749f54c744 locale-1=387e525007a1 locale-2=b99729bf03ed locale-3=6a13dd5010fd locale-4=8b09970119e7 locale-5=d4834cce56d2 locale-6=83e7c1b46e90 locale-7=760801254175 events-1=b259a7af1de4 events-2=97982114d16f events-3=8580e5a60c03 events-4=7c840ff4a5ad events-5=8bc7b5a7bf97 events-6=b4b291088c6c events-7=e583e128a653 compact-1=ccc7ee686671 compact-2=1b5b99f40af3 compact-3=b542b6903aa9 compact-4=d67cfacd8a68 compact-5=13a12744c92b compact-6=560f11c1a677 compact-7=6f4e85d9fd75 semantic-1=a677eff86165 semantic-2=702fe4f42842 semantic-3=1eea9817a337 semantic-4=1bd8619f6ab4 semantic-5=99e771710ae8 semantic-6=214cf530e0aa semantic-7=7a14564ffe81 places=bb8277b8fbd3 v-value=c89c3228958e v-value-live=6733c1823531 v-format=1786be789405 v-format-live=a8458adfc7f6 v-use12hours=cf3f39366fb8 v-use12hours-live=0f3dbdbe6c31 v-hourstep=4f9a1e6eaa1f v-hourstep-live=226f4c415c64 v-minutestep=ec3252a15eee v-minutestep-live=868f5754f45b v-secondstep=fdcbbd7831c9 v-secondstep-live=faaf24763372 v-disabledtime=effc06a37bc8 v-disabledtime-live=b016deed5a0a v-hidedisabledoptions=4db0b2827423 v-hidedisabledoptions-live=a3d555a638cd v-defaultopenvalue=76fad684934b v-defaultopenvalue-live=b5056f2d4a1a v-needconfirm=1c4b269a86f3 v-needconfirm-live=862e03bc180b v-shownow=43208ed63801 v-shownow-live=93f31518f6d8 v-changeonscroll=2748e2057496 v-changeonscroll-live=ca00c3a522ce v-inputreadonly=87a0fda07470 v-inputreadonly-live=ce3afd5aa739 v-readonly-cross=7adb7461c13e v-disabled=82553c2dea25 v-disabled-live=6fef2f05f172 v-disabled-open=48e5518c157a v-cellrender=78a0dd0375fd v-cellrender-live=205ad4ede63e v-cell-long=3f49b5ba165d v-cell-big=78863c2bec99 v-extrafooter=840eba3be0b3 v-extrafooter-live=c1e7827b72f6 v-prefix=69d61ada834e v-prefix-live=94f995108cfd v-suffix=b6238ad8e6b4 v-suffix-live=583e943c5827 v-footer-long=72c548286dbf v-footer-word=ef827c169396 v-footer-big=a930f370bd25 v-placeholder=db60803a2f3d v-placeholder-live=12ecdd050019 v-allowclear=88af4e1deb8a v-allowclear-live=ce71c0e7bb06 v-size=e7bed60546d1 v-size-live=c4ef9ad77120 v-variant=a04c69bcf260 v-variant-live=5863edaae40a v-status=3d79c4140cc4 v-status-live=2bd499897f25 v-open=ae189272f4d9 v-open-live=e79c7bfbffd5 v-placement=7ebb54a1cca6 v-placement-live=e26037002340 v-container=04b8b9368424 v-container-live=68dee0c3b5e4 v-locale=88784e19b9c8 v-locale-live=2709a36da5da v-classnames=1d5910cc6226 v-classnames-live=474f313cfc97 v-styles=06cdeff2c57f v-styles-live=787a55626512 v-class-style=bb4851888f20 v-class-style-live=7d2f9436b374 v-range-value=9a01ab7b20f5 v-range-value-live=3639d5140a9d v-range-placeholder=cc0c8546cf02 v-range-placeholder-live=b0a2e4485857 v-range-disabled=d0cab153ec8a v-range-disabled-live=b84c45c59d06 v-range-allowempty=a22f2767f430 v-range-allowempty-live=e9f0ac65cd94 v-range-separator=746e24fc955f v-range-separator-live=c98cd5045ab1 v-range-order=b7010c28affe v-range-order-live=24983cbb7678 v-range-disabledtime=089adc1d592c v-range-disabledtime-live=209727cb3f90 v-range-presets=45efb8bbbfa5 v-range-presets-live=4c123d476a13 v-presets-long=38b7076cddbf v-range-id=ff32900983a0 v-range-id-live=82e2aaceca8b v-range-inputlabels=5daee08cae29 v-range-inputlabels-live=53be59be8e8a v-range-autofocus=6ddadaea3efb v-range-autofocus-live=55a384dc39b4 m-typical=d4d70a275628 m-focus-disabled=884ce9134569 m-focus-rapid=3a7dd188658f m-blur-disabled=b4ae2f1d02e4 m-blur-rapid=11651434e5b1 v-range-autofocus-usual=a5db5972d094 v-class-style-usual=56e05b7497f3 s-choose=eec74a8694c6 s-now=81473b6d869f s-given=cd4e519d43bf s-unread=d1310cf1fa0c s-double=031f67791a95 s-tab=8553e5f1e3bf s-form=e04daab45234 s-halves=5b6aaf654141 s-limit=e0794d7e16d6 s-null=eff60d63fcab s-clear=9bf55c5ef2a4 s-beside=4e617816b739 texts-range-ends=4ef2d83e178f texts-locale=0e120a473eb4 r-swap=05e89f853f98 r-now=774b21e9abbf r-focus=078ceed4a50c r-preset=4cd5e2c2d507 r-scroll=df806a951452 f-away=0909661b9dd6 f-same=2a9211f6ead0 f-drawer=1709ea1c821b f-reset=ff7d755daa73 f-reset-typing=fb01805334d8 f-label=58bce76db456 -->
