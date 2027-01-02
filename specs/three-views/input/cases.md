# Three views: Input, scenarios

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
| basic-1 | typical | `basic`, `value` (api) | Look at the example | an empty field with its placeholder | ok |
| basic-2 | typical | `basic`, `value` (api) | Type into every field | the text is there, no field changes its size | ok | A4 (H1 F1 S2 R1) |
| basic-3 | middle | `basic` | Change the theme of the site while the example is shown | the texts, the borders and the icons take the colors of the other theme | ok |
| basic-4 | edge [rtl] | `basic`, `value` (api) | The example in `dir="rtl"` | the parts are mirrored, nothing leaves its field | ok |
| basic-5 | edge [forced-colors, keyboard-only] | `basic` | Every field focused in forced colors | an outline is drawn around each | ok |
| basic-6 | edge [zoom-200, large-font] | `basic` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| basic-7 | edge [long-text, no-spaces] | `basic` | A word of 120 letters in every field, Enter in each | the field scrolls; the text the example writes wraps in its box | ok |
| sizes-1 | typical | `sizes`, `size` (api) | Look at the example | large, medium and small; the aliases are as high as medium | ok |
| sizes-2 | typical | `sizes`, `size` (api) | Type into every field | the text is there, no field changes its size | ok |
| sizes-3 | middle | `sizes` | Change the theme of the site while the example is shown | the texts, the borders and the icons take the colors of the other theme | ok |
| sizes-4 | edge [rtl] | `sizes`, `size` (api) | The example in `dir="rtl"` | the parts are mirrored, nothing leaves its field | ok |
| sizes-5 | edge [forced-colors, keyboard-only] | `sizes` | Every field focused in forced colors | an outline is drawn around each | ok |
| sizes-6 | edge [zoom-200, large-font] | `sizes` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| sizes-7 | edge [long-text, no-spaces] | `sizes` | A word of 120 letters in every field, Enter in each | the field scrolls; the text the example writes wraps in its box | ok |
| variants-1 | typical | `variants`, `variant` (api) | Look at the example | a border, a background, nothing, a line under the text | ok |
| variants-2 | typical | `variants`, `variant` (api) | Type into every field | the text is there, no field changes its size | ok |
| variants-3 | middle | `variants` | Change the theme of the site while the example is shown | the texts, the borders and the icons take the colors of the other theme | ok |
| variants-4 | edge [rtl] | `variants`, `variant` (api) | The example in `dir="rtl"` | the parts are mirrored, nothing leaves its field | ok |
| variants-5 | edge [forced-colors, keyboard-only] | `variants` | Every field focused in forced colors | an outline is drawn around each | ok |
| variants-6 | edge [zoom-200, large-font] | `variants` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| variants-7 | edge [long-text, no-spaces] | `variants` | A word of 120 letters in every field, Enter in each | the field scrolls; the text the example writes wraps in its box | ok |
| status-1 | typical | `status`, `status` (api) | Look at the example | red and yellow; error alone is invalid | ok |
| status-2 | typical | `status`, `status` (api) | Type into every field | the text is there, no field changes its size | ok |
| status-3 | middle | `status` | Change the theme of the site while the example is shown | the texts, the borders and the icons take the colors of the other theme | ok |
| status-4 | edge [rtl] | `status`, `status` (api) | The example in `dir="rtl"` | the parts are mirrored, nothing leaves its field | ok |
| status-5 | edge [forced-colors, keyboard-only] | `status` | Every field focused in forced colors | an outline is drawn around each | ok |
| status-6 | edge [zoom-200, large-font] | `status` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| status-7 | edge [long-text, no-spaces] | `status` | A word of 120 letters in every field, Enter in each | the field scrolls; the text the example writes wraps in its box | ok |
| disabled-1 | typical | `disabled`, `disabled` (api), `readonly` (api) | Look at the example | two gray fields, the read-only one is plain | ok |
| disabled-2 | typical | `disabled`, `disabled` (api), `readonly` (api) | Type into every field | the text is there, no field changes its size | ok |
| disabled-3 | middle | `disabled` | Change the theme of the site while the example is shown | the texts, the borders and the icons take the colors of the other theme | ok |
| disabled-4 | edge [rtl] | `disabled`, `disabled` (api), `readonly` (api) | The example in `dir="rtl"` | the parts are mirrored, nothing leaves its field | ok |
| disabled-5 | edge [forced-colors, keyboard-only] | `disabled` | Every field focused in forced colors | an outline is drawn around each | ok |
| disabled-6 | edge [zoom-200, large-font] | `disabled` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| disabled-7 | edge [long-text, no-spaces] | `disabled` | A word of 120 letters in every field, Enter in each | the field scrolls; the text the example writes wraps in its box | ok |
| affixes-1 | typical | `affixes`, `prefix` (api), `suffix` (api) | Look at the example | the texts lie inside of the border | ok |
| affixes-2 | typical | `affixes`, `prefix` (api), `suffix` (api) | Type into every field | the text is there, no field changes its size | ok |
| affixes-3 | middle | `affixes` | Change the theme of the site while the example is shown | the texts, the borders and the icons take the colors of the other theme | ok |
| affixes-4 | edge [rtl] | `affixes`, `prefix` (api), `suffix` (api) | The example in `dir="rtl"` | the parts are mirrored, nothing leaves its field | ok |
| affixes-5 | edge [forced-colors, keyboard-only] | `affixes` | Every field focused in forced colors | an outline is drawn around each | ok |
| affixes-6 | edge [zoom-200, large-font] | `affixes` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| affixes-7 | edge [long-text, no-spaces] | `affixes` | A word of 120 letters in every field, Enter in each | the field scrolls; the text the example writes wraps in its box | ok |
| addons-1 | typical | `addons`, `addonBefore` (api), `addonAfter` (api) | Look at the example | the cells are joined to the fields | ok |
| addons-2 | typical | `addons`, `addonBefore` (api), `addonAfter` (api) | Type into every field | the text is there, no field changes its size | ok |
| addons-3 | middle | `addons` | Change the theme of the site while the example is shown | the texts, the borders and the icons take the colors of the other theme | ok |
| addons-4 | edge [rtl] | `addons`, `addonBefore` (api), `addonAfter` (api) | The example in `dir="rtl"` | the parts are mirrored, nothing leaves its field | ok |
| addons-5 | edge [forced-colors, keyboard-only] | `addons` | Every field focused in forced colors | an outline is drawn around each | ok |
| addons-6 | edge [zoom-200, large-font] | `addons` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| addons-7 | edge [long-text, no-spaces] | `addons` | A word of 120 letters in every field, Enter in each | the field scrolls; the text the example writes wraps in its box | ok |
| clear-1 | typical | `clear`, `allowClear` (api) | Look at the example | a cross in each field | ok |
| clear-2 | typical | `clear`, `allowClear` (api) | Type into every field | the text is there, no field changes its size | ok |
| clear-3 | middle | `clear` | Change the theme of the site while the example is shown | the texts, the borders and the icons take the colors of the other theme | ok |
| clear-4 | edge [rtl] | `clear`, `allowClear` (api) | The example in `dir="rtl"` | the parts are mirrored, nothing leaves its field | ok |
| clear-5 | edge [forced-colors, keyboard-only] | `clear` | Every field focused in forced colors | an outline is drawn around each | ok |
| clear-6 | edge [zoom-200, large-font] | `clear` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| clear-7 | edge [long-text, no-spaces] | `clear` | A word of 120 letters in every field, Enter in each | the field scrolls; the text the example writes wraps in its box | ok |
| count-1 | typical | `count`, `showCount` (api), `maxlength` (api) | Look at the example | 0, 0 / 20 and the formatted text | ok |
| count-2 | typical | `count`, `showCount` (api), `maxlength` (api) | Type into every field | the text is there, no field changes its size | ok |
| count-3 | middle | `count` | Change the theme of the site while the example is shown | the texts, the borders and the icons take the colors of the other theme | ok |
| count-4 | edge [rtl] | `count`, `showCount` (api), `maxlength` (api) | The example in `dir="rtl"` | the parts are mirrored, nothing leaves its field | ok |
| count-5 | edge [forced-colors, keyboard-only] | `count` | Every field focused in forced colors | an outline is drawn around each | ok |
| count-6 | edge [zoom-200, large-font] | `count` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| count-7 | edge [long-text, no-spaces] | `count` | A word of 120 letters in every field, Enter in each | the field scrolls; the text the example writes wraps in its box | ok |
| count-config-1 | typical | `count-config`, `count` (api) | Look at the example | the first count is red | ok |
| count-config-2 | typical | `count-config`, `count` (api) | Type into every field | the text is there, no field changes its size | ok |
| count-config-3 | middle | `count-config` | Change the theme of the site while the example is shown | the texts, the borders and the icons take the colors of the other theme | ok |
| count-config-4 | edge [rtl] | `count-config`, `count` (api) | The example in `dir="rtl"` | the parts are mirrored, nothing leaves its field | ok |
| count-config-5 | edge [forced-colors, keyboard-only] | `count-config` | Every field focused in forced colors | an outline is drawn around each | ok |
| count-config-6 | edge [zoom-200, large-font] | `count-config` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| count-config-7 | edge [long-text, no-spaces] | `count-config` | A word of 120 letters in every field, Enter in each | the field scrolls; the text the example writes wraps in its box | ok |
| controlled-1 | typical | `controlled`, `value` (api) | Look at the example | two empty fields | ok |
| controlled-2 | typical | `controlled`, `value` (api) | Type into every field | the text is there, no field changes its size | ok | A4 (H1 F1 S2 R1) |
| controlled-3 | middle | `controlled` | Change the theme of the site while the example is shown | the texts, the borders and the icons take the colors of the other theme | ok |
| controlled-4 | edge [rtl] | `controlled`, `value` (api) | The example in `dir="rtl"` | the parts are mirrored, nothing leaves its field | ok |
| controlled-5 | edge [forced-colors, keyboard-only] | `controlled` | Every field focused in forced colors | an outline is drawn around each | ok |
| controlled-6 | edge [zoom-200, large-font] | `controlled` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| controlled-7 | edge [long-text, no-spaces] | `controlled` | A word of 120 letters in every field, Enter in each | the field scrolls; the text the example writes wraps in its box | ok |
| textarea-1 | typical | `textarea`, `value` (textArea), `disabled` (textArea), `readonly` (textArea), `size` (textArea), `variant` (textArea), `status` (textArea), `allowClear` (textArea), `showCount` (textArea), `count` (textArea), `maxlength` (textArea) | Look at the example | six areas, the second count is red | ok |
| textarea-2 | typical | `textarea`, `value` (textArea), `disabled` (textArea), `readonly` (textArea), `size` (textArea), `variant` (textArea), `status` (textArea), `allowClear` (textArea), `showCount` (textArea), `count` (textArea), `maxlength` (textArea) | Type into every field | the text is there, no field changes its size | ok | A4 (H1 F1 S2 R1) |
| textarea-3 | middle | `textarea` | Change the theme of the site while the example is shown | the texts, the borders and the icons take the colors of the other theme | ok |
| textarea-4 | edge [rtl] | `textarea`, `value` (textArea), `disabled` (textArea), `readonly` (textArea), `size` (textArea), `variant` (textArea), `status` (textArea), `allowClear` (textArea), `showCount` (textArea), `count` (textArea), `maxlength` (textArea) | The example in `dir="rtl"` | the parts are mirrored, nothing leaves its field | ok |
| textarea-5 | edge [forced-colors, keyboard-only] | `textarea` | Every field focused in forced colors | an outline is drawn around each | ok |
| textarea-6 | edge [zoom-200, large-font] | `textarea` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| textarea-7 | edge [long-text, no-spaces] | `textarea` | A word of 120 letters in every field, Enter in each | the field scrolls; the text the example writes wraps in its box | ok |
| autosize-1 | typical | `autosize`, `autoSize` (textArea) | Look at the example | both are two lines high | ok |
| autosize-2 | typical | `autosize`, `autoSize` (textArea) | Type into every field | the text is there, no field changes its size | ok |
| autosize-3 | middle | `autosize` | Change the theme of the site while the example is shown | the texts, the borders and the icons take the colors of the other theme | ok |
| autosize-4 | edge [rtl] | `autosize`, `autoSize` (textArea) | The example in `dir="rtl"` | the parts are mirrored, nothing leaves its field | ok |
| autosize-5 | edge [forced-colors, keyboard-only] | `autosize` | Every field focused in forced colors | an outline is drawn around each | ok |
| autosize-6 | edge [zoom-200, large-font] | `autosize` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| autosize-7 | edge [long-text, no-spaces] | `autosize` | A word of 120 letters in every field, Enter in each | the field scrolls; the text the example writes wraps in its box | ok |
| password-1 | typical | `password`, `visible` (password), `visibilityToggle` (password), `iconRender` (password) | Look at the example | the texts are hidden, one field has no button | ok |
| password-2 | typical | `password`, `visible` (password), `visibilityToggle` (password), `iconRender` (password) | Type into every field | the text is there, no field changes its size | ok | A4 (H1 F1 S2 R1) |
| password-3 | middle | `password` | Change the theme of the site while the example is shown | the texts, the borders and the icons take the colors of the other theme | ok |
| password-4 | edge [rtl] | `password`, `visible` (password), `visibilityToggle` (password), `iconRender` (password) | The example in `dir="rtl"` | the parts are mirrored, nothing leaves its field | ok |
| password-5 | edge [forced-colors, keyboard-only] | `password` | Every field focused in forced colors | an outline is drawn around each | ok |
| password-6 | edge [zoom-200, large-font] | `password` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| password-7 | edge [long-text, no-spaces] | `password` | A word of 120 letters in every field, Enter in each | the field scrolls; the text the example writes wraps in its box | ok |
| search-1 | typical | `search`, `enterButton` (search), `loading` (search), `searchIcon` (search) | Look at the example | the buttons are as high as their fields | ok |
| search-2 | typical | `search`, `enterButton` (search), `loading` (search), `searchIcon` (search) | Type into every field | the text is there, no field changes its size | ok | A4 (H1 F1 S2 R1) |
| search-3 | middle | `search` | Change the theme of the site while the example is shown | the texts, the borders and the icons take the colors of the other theme | ok |
| search-4 | edge [rtl] | `search`, `enterButton` (search), `loading` (search), `searchIcon` (search) | The example in `dir="rtl"` | the parts are mirrored, nothing leaves its field | ok |
| search-5 | edge [forced-colors, keyboard-only] | `search` | Every field focused in forced colors | an outline is drawn around each | ok |
| search-6 | edge [zoom-200, large-font] | `search` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| search-7 | edge [long-text, no-spaces] | `search` | A word of 120 letters in every field, Enter in each | the field scrolls; the text the example writes wraps in its box | ok |
| otp-1 | typical | `otp`, `value` (otp), `length` (otp) | Look at the example | six cells and four | ok |
| otp-2 | typical | `otp`, `value` (otp), `length` (otp) | Type into every field | the text is there, no field changes its size | ok | A4 (H1 F1 S2 R1) |
| otp-3 | middle | `otp` | Change the theme of the site while the example is shown | the texts, the borders and the icons take the colors of the other theme | ok |
| otp-4 | edge [rtl] | `otp`, `value` (otp), `length` (otp) | The example in `dir="rtl"` | the parts are mirrored, nothing leaves its field | ok |
| otp-5 | edge [forced-colors, keyboard-only] | `otp` | Every field focused in forced colors | an outline is drawn around each | ok |
| otp-6 | edge [zoom-200, large-font] | `otp` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| otp-7 | edge [long-text, no-spaces] | `otp` | A word of 120 letters in every field, Enter in each | the field scrolls; the text the example writes wraps in its box | ok |
| otp-options-1 | typical | `otp-options`, `mask` (otp), `formatter` (otp), `separator` (otp), `disabled` (otp), `size` (otp), `variant` (otp), `status` (otp) | Look at the example | dots, stars, capital letters, dashes | ok |
| otp-options-2 | typical | `otp-options`, `mask` (otp), `formatter` (otp), `separator` (otp), `disabled` (otp), `size` (otp), `variant` (otp), `status` (otp) | Type into every field | the text is there, no field changes its size | ok |
| otp-options-3 | middle | `otp-options` | Change the theme of the site while the example is shown | the texts, the borders and the icons take the colors of the other theme | ok |
| otp-options-4 | edge [rtl] | `otp-options`, `mask` (otp), `formatter` (otp), `separator` (otp), `disabled` (otp), `size` (otp), `variant` (otp), `status` (otp) | The example in `dir="rtl"` | the parts are mirrored, nothing leaves its field | ok |
| otp-options-5 | edge [forced-colors, keyboard-only] | `otp-options` | Every field focused in forced colors | an outline is drawn around each | ok |
| otp-options-6 | edge [zoom-200, large-font] | `otp-options` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| otp-options-7 | edge [long-text, no-spaces] | `otp-options` | A word of 120 letters in every field, Enter in each | the field scrolls; the text the example writes wraps in its box | ok |
| semantic-1 | typical | `semantic`, `classNames` (api), `styles` (api), `classNames` (textArea), `styles` (textArea), `classNames` (otp), `styles` (otp), `classNames` (search), `styles` (search) | Look at the example | the styled parts | ok |
| semantic-2 | typical | `semantic`, `classNames` (api), `styles` (api), `classNames` (textArea), `styles` (textArea), `classNames` (otp), `styles` (otp), `classNames` (search), `styles` (search) | Type into every field | the text is there, no field changes its size | ok |
| semantic-3 | middle | `semantic` | Change the theme of the site while the example is shown | the texts, the borders and the icons take the colors of the other theme | ok |
| semantic-4 | edge [rtl] | `semantic`, `classNames` (api), `styles` (api), `classNames` (textArea), `styles` (textArea), `classNames` (otp), `styles` (otp), `classNames` (search), `styles` (search) | The example in `dir="rtl"` | the parts are mirrored, nothing leaves its field | ok |
| semantic-5 | edge [forced-colors, keyboard-only] | `semantic` | Every field focused in forced colors | an outline is drawn around each | ok |
| semantic-6 | edge [zoom-200, large-font] | `semantic` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| semantic-7 | edge [long-text, no-spaces] | `semantic` | A word of 120 letters in every field, Enter in each | the field scrolls; the text the example writes wraps in its box | ok |
| labels-1 | typical | `labels`, `type` (api) | Look at the example | every field has a name | ok |
| labels-2 | typical | `labels`, `type` (api) | Type into every field | the text is there, no field changes its size | ok |
| labels-3 | middle | `labels` | Change the theme of the site while the example is shown | the texts, the borders and the icons take the colors of the other theme | ok |
| labels-4 | edge [rtl] | `labels`, `type` (api) | The example in `dir="rtl"` | the parts are mirrored, nothing leaves its field | ok |
| labels-5 | edge [forced-colors, keyboard-only] | `labels` | Every field focused in forced colors | an outline is drawn around each | ok |
| labels-6 | edge [zoom-200, large-font] | `labels` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| labels-7 | edge [long-text, no-spaces] | `labels` | A word of 120 letters in every field, Enter in each | the field scrolls; the text the example writes wraps in its box | ok |
| native-1 | typical | `native`, `type` (api) | Look at the example | four fields and two buttons | ok |
| native-2 | typical | `native`, `type` (api) | Type into every field | the text is there, no field changes its size | ok | A4 (H1 F1 S2 R1) |
| native-3 | middle | `native` | Change the theme of the site while the example is shown | the texts, the borders and the icons take the colors of the other theme | ok |
| native-4 | edge [rtl] | `native`, `type` (api) | The example in `dir="rtl"` | the parts are mirrored, nothing leaves its field | ok |
| native-5 | edge [forced-colors, keyboard-only] | `native` | Every field focused in forced colors | an outline is drawn around each | ok |
| native-6 | edge [zoom-200, large-font] | `native` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| native-7 | edge [long-text, no-spaces] | `native` | A word of 120 letters in every field, Enter in each | the field scrolls; the text the example writes wraps in its box | ok |
| clear-press | typical | `clear`, `allowClear` (api) | Press each cross | the fields are empty, the focus is in the last one, the size stays | ok | A4 (H1 F1 S2 R1) |
| password-press | typical | `password`, `visible` (password), `visibilityToggle` (password), `iconRender` (password) | Press each eye twice | the text is shown, then hidden | ok | B1 (H2 F1 S2 R1) |
| search-press | typical | `search`, `loading` (search) | Search by Enter, and press the icon while it loads | one search, the spinner takes the place of the icon | ok | B1 (H2 F1 S2 R1) |
| native-reset | typical | `native` | Fill the form in, then Reset | every field is empty | ok | A7 (H1 F2 S1 R1) |
| controlled-letters | edge [wrong-value, rapid] | `controlled` | Letters in the field of digits | only the digits stay | ok | A7 (H1 F2 S1 R1) |
| otp-same | edge [rapid, keyboard-only] | `otp` | A code typed over an old one that has the same digit in the same place (1234, then 1956) | 1956, the focus goes on after every key | ok | A8 (H1 F2 S1 R2) |
| otp-paste | edge [paste, only-spaces] | `otp` | Paste "123 456" | 123456 | ok | A1 (H1 F1 S1 R1) |
| otp-back | edge [tab-back, rapid] | `otp` | Six digits, then Backspace eight times, and Shift+Tab | empty, the focus leaves the code | ok | A10 (H1 F2 S2 R1) |
| status-focus | edge [keyboard-only] | `status` | The keyboard focus on each field with a status | something changes by 3:1, as on a field without a status | ok | A22 (H2 F2 S1 R1) |
| i-value | edge [empty, only-spaces, long-text, rtl, emoji] | `value` (api) | Odd texts | each one is kept as it is | ok | A13 (H1 F3 S1 R1) |
| i-value-live | edge [wrong-value, live-change] | `value` (api) | null, then a text | empty, then the text | ok | A7 (H1 F2 S1 R1) |
| i-disabled | edge [live-change, disabled-mix] | `disabled` (api) | Turned on while the field has the focus, with everything else | gray, no cross, the size stays | ok |
| i-readonly | edge [readonly, live-change] | `readonly` (api) | Turned on, then typed into | the text stays, no cross | ok |
| i-size | edge [wrong-value, live-change] | `size` (api) | small, then a size that does not exist | the middle one | ok |
| i-variant | edge [wrong-value, live-change, rapid] | `variant` (api) | underlined and a variant that does not exist, many times | a border on every side | ok |
| i-status | edge [wrong-value, live-change] | `status` (api) | error, then a status that does not exist | a plain field that is not invalid | ok |
| i-clear | edge [only-spaces, double-click, empty] | `allowClear` (api) | A field of spaces, its cross pressed twice; an empty name and a long icon | cleared, the focus is in the field | ok |
| i-show-count | edge [emoji, empty] | `showCount` (api) | An emoji, no text, an empty result of the formatter | 1, 0 and nothing | ok |
| i-show-count-long | edge [long-text] | `showCount` (api) | A formatter that returns a long text | it stays in the field | ok |
| i-count | edge [zero, negative, huge] | `count` (api) | Limits of 0, -1 and 1000000000 | the first two are passed | ok |
| i-count-paste | edge [paste, emoji] | `count` (api) | Ten emoji where eight fit | cut at eight whole ones | ok | A7 (H1 F2 S1 R1) |
| i-maxlength | edge [zero, negative, huge] | `maxlength` (api) | 0, -1 and 1000000 | nothing can be typed; no limit; no limit | ok | A7 (H1 F2 S1 R1) |
| i-maxlength-live | edge [live-change] | `maxlength` (api) | A limit under the length of the text | the text is kept, the count tells it | ok | A7 (H1 F2 S1 R1) |
| a-value | edge [empty, only-spaces, long-text, rtl, emoji] | `value` (textArea) | Odd texts | each one is kept as it is | ok | A13 (H1 F3 S1 R1) |
| a-value-live | edge [wrong-value, live-change] | `value` (textArea) | null, then a text | empty, then the text | ok | A7 (H1 F2 S1 R1) |
| a-disabled | edge [live-change, disabled-mix] | `disabled` (textArea) | Turned on while the field has the focus, with everything else | gray, no cross, the size stays | ok |
| a-readonly | edge [readonly, live-change] | `readonly` (textArea) | Turned on, then typed into | the text stays, no cross | ok |
| a-size | edge [wrong-value, live-change] | `size` (textArea) | small, then a size that does not exist | the middle one | ok |
| a-variant | edge [wrong-value, live-change, rapid] | `variant` (textArea) | underlined and a variant that does not exist, many times | a border on every side | ok |
| a-status | edge [wrong-value, live-change] | `status` (textArea) | error, then a status that does not exist | a plain field that is not invalid | ok |
| a-clear | edge [only-spaces, double-click, empty] | `allowClear` (textArea) | A field of spaces, its cross pressed twice; an empty name and a long icon | cleared, the focus is in the field | ok |
| a-show-count | edge [emoji, empty] | `showCount` (textArea) | An emoji, no text, an empty result of the formatter | 1, 0 and nothing | ok |
| a-show-count-long | edge [long-text] | `showCount` (textArea) | A formatter that returns a long text | it stays in the field | ok |
| a-count | edge [zero, negative, huge] | `count` (textArea) | Limits of 0, -1 and 1000000000 | the first two are passed | ok |
| a-count-paste | edge [paste, emoji] | `count` (textArea) | Ten emoji where eight fit | cut at eight whole ones | ok | A7 (H1 F2 S1 R1) |
| a-maxlength | edge [zero, negative, huge] | `maxlength` (textArea) | 0, -1 and 1000000 | nothing can be typed; no limit; no limit | ok | A7 (H1 F2 S1 R1) |
| a-maxlength-live | edge [live-change] | `maxlength` (textArea) | A limit under the length of the text | the text is kept, the count tells it | ok | A7 (H1 F2 S1 R1) |
| i-prefix | edge [empty, only-spaces, long-text, rtl] | `prefix` (api) | Odd texts | an empty one draws nothing; a long one leaves room for the text | ok |
| i-prefix-live | edge [live-change, rapid] | `prefix` (api) | It comes and goes while the field is typed into | the text is kept | ok | A7 (H1 F2 S1 R1) |
| i-suffix | edge [empty, only-spaces, long-text, rtl] | `suffix` (api) | Odd texts | an empty one draws nothing; a long one leaves room for the text | ok |
| i-suffix-live | edge [live-change, rapid] | `suffix` (api) | It comes and goes while the field is typed into | the text is kept | ok | A7 (H1 F2 S1 R1) |
| i-addonBefore | edge [empty, only-spaces, long-text, rtl] | `addonBefore` (api) | Odd texts | an empty one draws nothing; a long one leaves room for the text | ok |
| i-addonBefore-live | edge [live-change, rapid] | `addonBefore` (api) | It comes and goes while the field is typed into | the text is kept | ok | A7 (H1 F2 S1 R1) |
| i-addonAfter | edge [empty, only-spaces, long-text, rtl] | `addonAfter` (api) | Odd texts | an empty one draws nothing; a long one leaves room for the text | ok |
| i-addonAfter-live | edge [live-change, rapid] | `addonAfter` (api) | It comes and goes while the field is typed into | the text is kept | ok | A7 (H1 F2 S1 R1) |
| i-type | edge [wrong-value, live-change] | `type` (api) | number, then a type that does not exist | a text field with the same text | ok | A13 (H1 F3 S1 R1) |
| auto | edge [zero, negative, huge] | `autoSize` (textArea) | Rows of 0, -3, and 1000000 at most; the least over the most | one line; one line; the text decides; the most wins | ok |
| auto-live | edge [live-change, many-items] | `autoSize` (textArea) | A hidden area with thirty lines that is shown, then autoSize goes | as high as its text, then the height of the browser | ok |
| visible | edge [live-change, rapid] | `visible` (password) | Turned many times by the page | the text is shown | ok |
| visible-disabled | edge [disabled-mix, readonly] | `visible` (password) | Shown and disabled; shown and read-only | the button is off in the first | ok |
| toggle | edge [live-change, empty] | `visibilityToggle` (password) | The button goes and comes back, with an empty name | the field takes its room | ok |
| toggle-keys | edge [keyboard-only] | `visibilityToggle` (password) | Tab to the button, Space | the text is shown, the focus stays on the button | ok |
| icon-render | edge [long-text] | `iconRender` (password) | A long text as the icon | it stays in the field | ok |
| icon-render-live | edge [rapid, live-change] | `iconRender` (password) | Words of other lengths, pressed many times | the last word | ok |
| enter | edge [empty, only-spaces, long-text, rtl] | `enterButton` (search) | Odd texts on the button | an empty one gives the icon in the field; a long one leaves room for the text | ok |
| enter-live | edge [live-change, rapid] | `enterButton` (search) | The button comes while the field is typed into | the text is kept | ok | A7 (H1 F2 S1 R1) |
| loading | edge [live-change, rapid] | `loading` (search) | On and off many times, over an icon and over a text | no size changes | ok |
| loading-disabled | edge [disabled-mix, double-click] | `loading` (search) | Loading and disabled | a gray button with the spinner | ok |
| icon | edge [empty, only-spaces, long-text, rtl] | `searchIcon` (search) | Odd texts as the icon | a long one stays in the field | ok |
| icon-live | edge [emoji, live-change] | `searchIcon` (search) | An emoji, then none | the glass is back | ok |
| o-value | edge [empty, only-spaces, long-text, rtl, emoji] | `value` (otp) | Odd texts | one character a cell, what does not fit is dropped | ok | A13 (H1 F3 S1 R1) |
| o-value-live | edge [wrong-value, live-change] | `value` (otp) | null, then a code | empty, then the code | ok | A7 (H1 F2 S1 R1) |
| o-length | edge [zero, negative, huge] | `length` (otp) | 0, -4 and 1000000 with a decimal point | six cells each | ok |
| o-length-live | edge [live-change, many-items] | `length` (otp) | Twelve cells on a phone, then four | they shrink together; then the usual width | ok |
| o-mask | edge [empty, emoji, rtl, only-spaces, long-text] | `mask` (otp) | Odd masks | an empty one hides nothing, a long one gives its first character | ok |
| o-mask-type | edge [rapid, keyboard-only] | `mask` (otp) | Type a code under a mask, then over it | the new code | ok | A8 (H1 F2 S1 R2) |
| o-formatter | edge [empty, long-text] | `formatter` (otp) | Results that are empty and too long | empty cells; the first six | ok |
| o-formatter-type | edge [rapid, keyboard-only] | `formatter` (otp) | A small letter where its capital is shown | the focus goes on | ok | A10 (H1 F2 S2 R1) |
| o-separator | edge [empty, only-spaces, long-text, rtl] | `separator` (otp) | Odd texts between the cells | the cells keep room for a character | ok |
| o-separator-live | edge [live-change] | `separator` (otp) | A dash that comes and goes | no separator is left | ok |
| o-disabled | edge [live-change, disabled-mix] | `disabled` (otp) | Turned on with a status | every cell is gray | ok |
| o-size | edge [wrong-value, live-change] | `size` (otp) | large, then a size that does not exist | cells of the middle size | ok |
| o-variant | edge [wrong-value, live-change] | `variant` (otp) | underlined, then one that does not exist | a border on every side | ok |
| o-status | edge [wrong-value, live-change] | `status` (otp) | error, then one that does not exist | plain cells | ok |
| api-class | edge [live-change, wrong-value] | `classNames` (api) | Classes and a part that does not exist, then none | nothing stays | ok |
| api-styles | edge [transparent, current-color] | `styles` (api) | A transparent text, an outline in the color of the text | both are drawn | ok |
| textArea-class | edge [live-change, wrong-value] | `classNames` (textArea) | Classes and a part that does not exist, then none | nothing stays | ok |
| textArea-styles | edge [transparent, current-color] | `styles` (textArea) | A transparent text, an outline in the color of the text | both are drawn | ok |
| otp-class | edge [live-change, wrong-value] | `classNames` (otp) | Classes and a part that does not exist, then none | nothing stays | ok |
| otp-styles | edge [transparent, current-color] | `styles` (otp) | A transparent text, an outline in the color of the text | both are drawn | ok |
| search-class | edge [live-change, wrong-value] | `classNames` (search) | Classes and a part that does not exist, then none | nothing stays | ok |
| search-styles | edge [transparent, current-color] | `styles` (search) | A transparent text, an outline in the color of the text | both are drawn | ok |
| m-focus | typical | `focus` (method) | focus() with the caret at the end | the field has the focus | ok |
| m-focus-odd | edge [wrong-value] | `focus` (method) | A cursor that does not exist | the field has the focus | ok |
| m-focus-disabled | edge [disabled-mix] | `focus` (method) | focus() of a disabled field | nothing happens, no error | ok |
| m-blur | typical | `blur` (method) | blur() after the focus | the field has no focus | ok |
| m-blur-rapid | edge [rapid] | `blur` (method) | blur() after each of five | no focus, no error | ok |
| m-blur-other | edge [wrong-value] | `blur` (method) | blur() while another element has the focus | that one keeps it | ok |
| layout | edge [long-text, rtl] | `value` (api), `value` (otp) | In a crowded flex row, beside a button, in a compact block, in a line of text, in both directions | every field keeps to its place | ok |
| otp-tab | edge [keyboard-only, tab-back] | `otp` | Two digits, Tab, Shift+Tab, then Shift+Tab three times; and Tab from an empty code | Tab leaves the code; Shift+Tab comes back to the third cell, goes to the second and the first, and leaves the code; one Tab leaves an empty one | ok | A4 (H1 F1 S2 R1) |
| otp-refused | edge [wrong-value, keyboard-only] | `value` (otp) | A code of digits only: in 1234 a letter over the second one, then 9 | 1934, the focus is in the third cell | ok | A7 (H1 F2 S1 R1) |
| otp-emptied | edge [live-change] | `value` (otp) | The application empties a wrong code after its last digit, a new one is typed | the focus goes to the first cell, the new digits fill it from there | ok | B4 (H2 F2 S2 R1) |
| otp-click | edge [double-click, rapid] | `otp` | Seven clicks on the cells of 12, at the start, the middle and the end of a cell | the character of the clicked cell is selected after each | ok | C4 (H3 F1 S2 R1) |
| otp-drag | middle | `otp` | The selected 1 of 195 dragged with the mouse to the next cell | 195 stays | ok | A14 (H1 F3 S1 R2) |
| otp-label | middle | `value` (otp) | Click the label of a code in a required FormItem, type a digit | the third cell, the first empty one, takes it; the cells are required, not the group | ok | A22 (H2 F2 S1 R1) |
| search-ime | edge [keyboard-only] | `search` | The Enter that ends an IME composition in Safari (key code 229 after the end), then a plain Enter | nothing is searched by the first; "neko" by the second | ok | B4 (H2 F2 S2 R1) |
| buttons-apart | middle | `allowClear` (api), `visibilityToggle` (password), `searchIcon` (search) | A cross beside an eye and beside a magnifier, in every size and from right to left; a press 14 px beside the center of the eye | 24 px between the centers; the password stays | ok | A10 (H1 F2 S2 R1) |
| area-scrollbar | edge [many-items, rtl] | `allowClear` (textArea) | Thirty lines in three rows, with a scrollbar that takes 15 px, in both directions; the cross pressed | the cross lies beside the scrollbar, as far from it as the text from the other edge; pressed, the text is gone and the cross is back at the edge | ok | A10 (H1 F2 S2 R1) |
| i-count-silent | edge [long-text, live-change] | `count` (api) | More words than `count.max` allows and no visible count, then fewer | invalid without a red border, then valid | ok | A22 (H2 F2 S1 R1) |
| nulls | edge [wrong-value] | `searchIcon` (search), `allowClear` (api), `count` (api), `size` (api), `iconRender` (password), `visible` (password) | `null` in place of an icon, a limit, a size and `visible` | the usual icons, no red count, a button as high as its field, an eye that is not pressed | ok | A16 (H1 F3 S2 R1) |
| search-addon | edge [long-text, disabled-mix] | `enterButton` (search), `addonBefore` (api), `disabled` (api) | A search field between an addon and a button in 190 px, in 100 % and disabled | both texts are whole, the field has straight corners on both sides, one line between the disabled field and its button | ok | B4 (H2 F2 S2 R1) |
| addons-underlined | middle | `variant` (api), `addonBefore` (api), `addonAfter` (api) | An underlined field between two addons, plain, with an error and disabled | one line of one color under the three parts, no box and no background | ok | D1 (H3 F2 S2 R1) |
| auto-scroll | edge [many-items, rapid] | `autoSize` (textArea) | Five letters typed four lines above the end of thirty lines, in a box of 200 px that is scrolled to its end | the box stays where it is scrolled to | ok | B4 (H2 F2 S2 R1) |
| auto-styles | edge [rapid] | `autoSize` (textArea), `styles` (textArea) | A padding from a variable, a flex and a height of the application; two letters typed, removed, one more | the padding is 20 px and the height 100 px all the time, no field grows | ok | D4 (H3 F3 S2 R1) |
| auto-hint | edge [live-change] | `autoSize` (textArea), `allowClear` (textArea) | The placeholder of an empty field gets three lines; a cross comes to a text that fills its line | both are as high as fields that had them from the start | ok | A22 (H2 F2 S1 R1) |
| i-status-item | edge [empty, live-change] | `status` (api) | In an item with an error: no status, `status=""` and a warning; then the error goes | red, plain, yellow; then plain, plain, yellow | ok | A19 (H2 F1 S1 R1) |

<!-- three-views runs: basic-1=0147309e7ebe basic-2=8098b9d78688 basic-3=bffd3617d71f basic-4=4442ac27f325 basic-5=311a58a90123 basic-6=3bc201a8227e basic-7=ed6601385f12 sizes-1=5c5f552b43aa sizes-2=691bca155621 sizes-3=3a94e8f1a360 sizes-4=265dd028c96a sizes-5=727eb1098c72 sizes-6=37c4b2e8fd22 sizes-7=7f4a39d2b4ac variants-1=18d87e2fa4df variants-2=2cd0897fc578 variants-3=32595860a953 variants-4=23f6c57a28e9 variants-5=bfd2ad9565d5 variants-6=a62cbc94e4c1 variants-7=cd5d6faecb9a status-1=4015a13e1638 status-2=54cdcbad5687 status-3=1cd2e07fa585 status-4=08e800f644bc status-5=b83e3381980d status-6=14c82341e0a4 status-7=6cbf4d19d074 disabled-1=c4ded656a648 disabled-2=7991957dc7ab disabled-3=14546fc41aed disabled-4=92cf8b0be30f disabled-5=27154655e2c4 disabled-6=eb8256c85336 disabled-7=fe3495b682aa affixes-1=764f2e116307 affixes-2=e43d57495525 affixes-3=a4636bc75d6e affixes-4=617c6e4c3be0 affixes-5=43cfc3d61a49 affixes-6=57b9c37d4347 affixes-7=78bb76715445 addons-1=dd48eb4121a2 addons-2=f47b760eaade addons-3=79a286f6539e addons-4=6ade2bf9aeaa addons-5=deadd3a5c511 addons-6=0915bcf06cec addons-7=ca77bf48a405 clear-1=7eb436d1c8bc clear-2=2f1b1700ed62 clear-3=5e1f1d5540f6 clear-4=4f5d978cc29f clear-5=a474b775ba40 clear-6=aed6a2e797c8 clear-7=2754a637f7d0 count-1=4a3f00b4fd64 count-2=f82edf5cb2fa count-3=758a8c10308e count-4=5b80c2d0bdce count-5=aca8c808def8 count-6=f8665038988c count-7=401649bacb32 count-config-1=dfaea5e6dd58 count-config-2=e87585f18162 count-config-3=e43ad58306da count-config-4=15173681accf count-config-5=a9c1de45ffdf count-config-6=736bb7781a9c count-config-7=6ffd27c545ee controlled-1=077ca8f5e95d controlled-2=8c5aadb647d8 controlled-3=631feab841a5 controlled-4=16d066a382c9 controlled-5=174bf034485f controlled-6=3404b9f3cb23 controlled-7=b21127c14046 textarea-1=9135481c838f textarea-2=67d5056d380b textarea-3=33e689bce73c textarea-4=ebd3c7d636ba textarea-5=d1c7f71d56f1 textarea-6=c47ae5bc07cb textarea-7=05b3a2b46c57 autosize-1=15c3568cd449 autosize-2=965e7de02d63 autosize-3=153784f1ac09 autosize-4=c41c8a3a1059 autosize-5=cde91ff72090 autosize-6=e9966810efeb autosize-7=1b346001b2d2 password-1=8bcd15ea3058 password-2=bdbc57c15bcd password-3=884dcb740ca9 password-4=8bc2a309bf0c password-5=9c603e7200ba password-6=e9327eea1019 password-7=39e52821b254 search-1=e63d15830381 search-2=6a77dc24548a search-3=3ab8ce69e886 search-4=ed2fd90123f6 search-5=f8ae6690fc18 search-6=2002bc80cfb9 search-7=2b2df24b2f10 otp-1=6e9e9d3d7e42 otp-2=0362e0a015af otp-3=27f8972e53ca otp-4=6a5201526bb1 otp-5=5284dca654fb otp-6=cb3933be8de1 otp-7=6aa5b5f159f3 otp-options-1=48228e8f1126 otp-options-2=05a5b859e26f otp-options-3=8d3b28055764 otp-options-4=9d79951a828b otp-options-5=4dd7424f062c otp-options-6=2f40ca8e53f2 otp-options-7=87d2084f39bf semantic-1=5d441f492039 semantic-2=3a04b0169b1b semantic-3=f8d2614fd4c8 semantic-4=355958adc5c0 semantic-5=5bf0cdbe807c semantic-6=46b959200edd semantic-7=ba153d3161fd labels-1=1496c5b1913b labels-2=6dfbac985af4 labels-3=8d6cd323ed30 labels-4=f4807f26c423 labels-5=227ebfc45c5b labels-6=164e139cdc22 labels-7=22ae67cc23b0 native-1=afab5e1861fa native-2=98dbf31c719b native-3=0a3dbbf48b79 native-4=9b569255aa2d native-5=488afb8a439c native-6=488cfa2bdcf0 native-7=f56f4f11bda1 clear-press=230193d81af5 password-press=af26e367f7c9 search-press=904bca864c40 native-reset=2452b6763e7f controlled-letters=0dd8ac5fa3b0 otp-same=34d5d0eedf17 otp-paste=ddb497355388 otp-back=a8a9c068862e status-focus=d2b791fe4d55 i-value=709983d394a7 i-value-live=e65befb301be i-disabled=506132b6821e i-readonly=1d3b67cc91a9 i-size=791f4ee94a47 i-variant=b397c7719407 i-status=60697e4fd382 i-clear=e2cf21a8374c i-show-count=3ae8086ca107 i-show-count-long=3d08b276d3de i-count=d0f8bbbacbbf i-count-paste=86b110ab195e i-maxlength=65c59c469669 i-maxlength-live=9533615c5db1 a-value=1b41d96f0cc6 a-value-live=dd0393d33c38 a-disabled=98a759edf9c5 a-readonly=2c560030198a a-size=c0b96fc460a6 a-variant=b8def463ee36 a-status=d9be921f0ffe a-clear=9eb006961712 a-show-count=9ce0622d499b a-show-count-long=9a2fc8e08a1e a-count=6e6b06e1647a a-count-paste=653f1443d777 a-maxlength=24c5da8d501b a-maxlength-live=1ad385e83588 i-prefix=92150dd7dee9 i-prefix-live=11f0fe07acf1 i-suffix=ff14f8ad05b6 i-suffix-live=20fadf30487e i-addonBefore=59670adc207d i-addonBefore-live=6c1bec77b88b i-addonAfter=7b41c3c119dc i-addonAfter-live=d0dcf8265eed i-type=333b7cb07b8d auto=5605aa0f11c8 auto-live=d20864cd972a visible=6dff6b14310f visible-disabled=2ec12e3f9a18 toggle=b8a279ee0088 toggle-keys=a540b899a093 icon-render=52fff51cff3c icon-render-live=89408a83dd88 enter=89e9ffc1e75f enter-live=c7e93fcbd94a loading=8c367dc2cfa3 loading-disabled=aea3e567f8de icon=525d23bc763e icon-live=9c0dd6b4eb01 o-value=79a3e05a46c1 o-value-live=4b05ad7a30e8 o-length=aa46a6c95a02 o-length-live=a54087bb050e o-mask=16b109c71af3 o-mask-type=146d7797b8ca o-formatter=9f5fd0c3e88d o-formatter-type=c6baa6efe9ba o-separator=381e0a52191a o-separator-live=7227a5d8788f o-disabled=2387e3a54daf o-size=e5b00b404c58 o-variant=51cf7d36bca7 o-status=b24b6f8ddedf api-class=dc9212855522 api-styles=c737e1b54e52 textArea-class=ae7865a1ea6c textArea-styles=f67618d78cf3 otp-class=f2b5dc6d54d4 otp-styles=ba36aef45429 search-class=76aeb1543689 search-styles=49a59a8ab31b m-focus=38af57b0757f m-focus-odd=a0951ec8370c m-focus-disabled=6daffe337088 m-blur=e6aeb42910f4 m-blur-rapid=f31aaa0f26cc m-blur-other=aba9064ae2ef layout=816ce4381e6b otp-tab=0a9bc8ddaea4 otp-refused=289bb8930aef otp-emptied=d08b956a86dc otp-click=baf4d8497caa otp-drag=466d26544810 otp-label=92d5ef2189ca search-ime=e23d99b17582 buttons-apart=48a65555f57c area-scrollbar=9282dd535e0c i-count-silent=ffd3f5013b46 nulls=2ee29fdc445f search-addon=8fb9cd322787 addons-underlined=bd2bee53b49f auto-scroll=a761b4d79327 auto-styles=2fd3bd0900c1 auto-hint=706217ba9bb8 i-status-item=40550220a77e -->
