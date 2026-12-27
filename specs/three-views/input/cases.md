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

<!-- three-views runs: basic-1=b36e720ca781 basic-2=b2140efa0547 basic-3=d8b61556ae2f basic-4=bed339394a7f basic-5=6e9fec58af0b basic-6=005a7693f6c4 basic-7=6424bc958af3 sizes-1=90564cc8bb3e sizes-2=182b4bea3ce3 sizes-3=735a403f9e08 sizes-4=d7a2cd4ba797 sizes-5=21349eb534f8 sizes-6=c77f0f5b8b5b sizes-7=e3e5b7d45495 variants-1=211513a22417 variants-2=e18d14337bbe variants-3=217e59c63455 variants-4=428533db6cc9 variants-5=8a7dd3538f35 variants-6=7726ef82dd70 variants-7=8f588ff4eb70 status-1=8251490c5dd7 status-2=d63cadebf285 status-3=2d17e9d2cf65 status-4=7bf1e8c0696d status-5=24313f51ca80 status-6=9b2de781933a status-7=76abf2739e89 disabled-1=0bc2c629f058 disabled-2=c82a70eda595 disabled-3=7aa91f9922ca disabled-4=7afa0644a860 disabled-5=b784eca851c8 disabled-6=c5733dfaa84f disabled-7=3b28ffb8ef2d affixes-1=a27d6a0ac2d3 affixes-2=0f76c7c68ed6 affixes-3=45f917e74530 affixes-4=5b274fe3a618 affixes-5=1d1b1db8c6d3 affixes-6=7d28afef137c affixes-7=714ac1fbf5ed addons-1=28892a5394d9 addons-2=e33388419387 addons-3=4fe90e93ba37 addons-4=7edd2999fb78 addons-5=0fc8e6f6d8b4 addons-6=74989f84cd78 addons-7=ddc1e24b11d0 clear-1=37225ba43554 clear-2=4a5c574336e1 clear-3=cb2fb11acc79 clear-4=68838fec6c82 clear-5=a68d52d4a925 clear-6=deb3745bc779 clear-7=3337a3d2a31a count-1=071833b6232b count-2=2062affb4003 count-3=d0a9a5343808 count-4=c2d86276a9b5 count-5=2868018e0a84 count-6=ba376125d374 count-7=33da06c2791e count-config-1=fed25cfaa535 count-config-2=16d9465acc95 count-config-3=d6cb4fba62be count-config-4=af95d3494c79 count-config-5=f41df5023df2 count-config-6=026fbdb39735 count-config-7=8a0ea6592397 controlled-1=470ff599ad85 controlled-2=e0c36193d3f1 controlled-3=ef76392e4212 controlled-4=0c9c04ff0352 controlled-5=35bda909f29f controlled-6=550417ed099f controlled-7=123e8f958235 textarea-1=21fd027626c8 textarea-2=3a79c3da0e51 textarea-3=e9918a87f646 textarea-4=9295534d0789 textarea-5=a86534b2ef8b textarea-6=733c4f2b9327 textarea-7=fb71c2bfadf0 autosize-1=8dcd82419dac autosize-2=667000eada72 autosize-3=6682beade073 autosize-4=bf4685444107 autosize-5=c5715054fe98 autosize-6=18c7557bec79 autosize-7=138dffe7e6c1 password-1=a6e6ade7db6a password-2=235dc47866d4 password-3=2829bde5c5c6 password-4=12eddbabb76c password-5=345049e5dce0 password-6=863b788d45c5 password-7=4ff0dc5a1709 search-1=eea14a619c0d search-2=9320ed8ccd5e search-3=8ce094ebd451 search-4=dc29883798b0 search-5=11e869b70e38 search-6=4de10c5bf9ec search-7=c86355a015a8 otp-1=1b15a2378517 otp-2=396152aad1ab otp-3=030443d96320 otp-4=045a5a0d513c otp-5=c58189c06cad otp-6=597819b3fb80 otp-7=36e8b3d5865d otp-options-1=afda49bbaa56 otp-options-2=38c55bde16eb otp-options-3=ced69d1c6c33 otp-options-4=05a90744baca otp-options-5=3ee2ed0c7b8e otp-options-6=a4c2f6053c74 otp-options-7=223c362b5835 semantic-1=a7917fd24729 semantic-2=404f1c2dfb83 semantic-3=526f3faa9bed semantic-4=97e2c1a212eb semantic-5=28fcfd4e5627 semantic-6=362fbe085809 semantic-7=c68ee5938fc6 labels-1=d054e08518f1 labels-2=6c440ab5bb4e labels-3=64d9e65600c7 labels-4=922ebcfc9a19 labels-5=856d2d183b3a labels-6=7000abb09dc6 labels-7=dbb348b00eb1 native-1=24689b9e1362 native-2=9f64c2860af0 native-3=8ee7c3148cad native-4=b4a716275a3a native-5=8012f3fef754 native-6=977116ab815c native-7=64524e19eb0e clear-press=3fe8cecd676f password-press=29e738b5e4b4 search-press=5afb5be022fc native-reset=d3fe52f9f13c controlled-letters=2985d77a225e otp-same=d6c559e67cb1 otp-paste=0a38ed3f4ed1 otp-back=89e423964be7 status-focus=bbeaaf2966f5 i-value=0f55df821b75 i-value-live=3477784d71c1 i-disabled=d7e07f4487fd i-readonly=2dbf851706ed i-size=45a2f74be74f i-variant=9e90fa2348e9 i-status=421f907beaa3 i-clear=0ea9838ae8e2 i-show-count=7cb8e544e101 i-show-count-long=7837ca594c7d i-count=0f2af684030f i-count-paste=e76dc0c50fb5 i-maxlength=19f16e26413b i-maxlength-live=1b95fdb440bb a-value=4016ac60da36 a-value-live=2459d7b51bbe a-disabled=160a62ad82d9 a-readonly=326a28f9fdc4 a-size=83eb802c3b78 a-variant=953df01735ca a-status=e312a25cbc65 a-clear=c56d7496d818 a-show-count=cfd2be55aee9 a-show-count-long=8b7024132f96 a-count=15af8b732e69 a-count-paste=8f80893a581a a-maxlength=58352303ae36 a-maxlength-live=fdad882696af i-prefix=16761f0ca5eb i-prefix-live=bb1ebb212cbc i-suffix=fa9a691ca8bc i-suffix-live=cc7c7225463f i-addonBefore=1692e2c5a3f8 i-addonBefore-live=2c46a518d359 i-addonAfter=4d4dbddca9ca i-addonAfter-live=0355d99d2889 i-type=bc3333d0d29a auto=889f3a889372 auto-live=52cc2cb1d2ce visible=835c5980bb2d visible-disabled=d3090fbe391c toggle=89ee581e9e8b toggle-keys=7d30c0869476 icon-render=346cabbe712b icon-render-live=04b8539abd33 enter=ef854a4ecc4c enter-live=311a00d99291 loading=e1da7cb2f612 loading-disabled=9316773039db icon=f338f7bc9200 icon-live=da96db4c9359 o-value=fdd397b63ea6 o-value-live=25e5db53355f o-length=1f2e3af710ee o-length-live=e0ce53a861e8 o-mask=bf77b145c944 o-mask-type=0282f78b8508 o-formatter=7126393ae231 o-formatter-type=4c0b46098df1 o-separator=fc5054266f0f o-separator-live=7936f52dcc1f o-disabled=5e4330e230b6 o-size=031a71a085ce o-variant=357d9ba9ae7f o-status=54feb52740de api-class=5169e03be768 api-styles=a251d60021ab textArea-class=9754f1ace8c9 textArea-styles=b7994b77dfb8 otp-class=889373a06ef0 otp-styles=a28765fa67b3 search-class=5a2d93c7b5d2 search-styles=7275faa3a117 m-focus=a417b1fa3869 m-focus-odd=d3bb7573de53 m-focus-disabled=2b302a469bb1 m-blur=e8e42d0756c8 m-blur-rapid=45825c172400 m-blur-other=3d6aa1e07dcf layout=0a7c08660721 otp-tab=e364a1ac3b6b otp-refused=b5a5602040d1 otp-emptied=a33949ba3add otp-click=bf8c39ed14f8 otp-drag=8fdebba8c44d otp-label=adc4fb5c65c8 search-ime=ba04ba2d9dd6 buttons-apart=afe961151b42 area-scrollbar=a0b41dc4c4fa i-count-silent=21fb4367000b nulls=8b829a2cdbb9 search-addon=39e8239cf619 addons-underlined=41ebcc05edb6 auto-scroll=74d478551b82 auto-styles=9d1c96e11b64 auto-hint=ce2da667c809 -->
