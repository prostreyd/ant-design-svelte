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

| Id | Level | Covers | Case | Expected | Result |
| --- | --- | --- | --- | --- | --- |
| basic-1 | typical | `basic`, `value` (api) | Look at the example | an empty field with its placeholder | ok |
| basic-2 | typical | `basic`, `value` (api) | Type into every field | the text is there, no field changes its size | ok |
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
| controlled-2 | typical | `controlled`, `value` (api) | Type into every field | the text is there, no field changes its size | ok |
| controlled-3 | middle | `controlled` | Change the theme of the site while the example is shown | the texts, the borders and the icons take the colors of the other theme | ok |
| controlled-4 | edge [rtl] | `controlled`, `value` (api) | The example in `dir="rtl"` | the parts are mirrored, nothing leaves its field | ok |
| controlled-5 | edge [forced-colors, keyboard-only] | `controlled` | Every field focused in forced colors | an outline is drawn around each | ok |
| controlled-6 | edge [zoom-200, large-font] | `controlled` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| controlled-7 | edge [long-text, no-spaces] | `controlled` | A word of 120 letters in every field, Enter in each | the field scrolls; the text the example writes wraps in its box | ok |
| textarea-1 | typical | `textarea`, `value` (textArea), `disabled` (textArea), `readonly` (textArea), `size` (textArea), `variant` (textArea), `status` (textArea), `allowClear` (textArea), `showCount` (textArea), `count` (textArea), `maxlength` (textArea) | Look at the example | six areas, the second count is red | ok |
| textarea-2 | typical | `textarea`, `value` (textArea), `disabled` (textArea), `readonly` (textArea), `size` (textArea), `variant` (textArea), `status` (textArea), `allowClear` (textArea), `showCount` (textArea), `count` (textArea), `maxlength` (textArea) | Type into every field | the text is there, no field changes its size | ok |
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
| password-2 | typical | `password`, `visible` (password), `visibilityToggle` (password), `iconRender` (password) | Type into every field | the text is there, no field changes its size | ok |
| password-3 | middle | `password` | Change the theme of the site while the example is shown | the texts, the borders and the icons take the colors of the other theme | ok |
| password-4 | edge [rtl] | `password`, `visible` (password), `visibilityToggle` (password), `iconRender` (password) | The example in `dir="rtl"` | the parts are mirrored, nothing leaves its field | ok |
| password-5 | edge [forced-colors, keyboard-only] | `password` | Every field focused in forced colors | an outline is drawn around each | ok |
| password-6 | edge [zoom-200, large-font] | `password` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| password-7 | edge [long-text, no-spaces] | `password` | A word of 120 letters in every field, Enter in each | the field scrolls; the text the example writes wraps in its box | ok |
| search-1 | typical | `search`, `enterButton` (search), `loading` (search), `searchIcon` (search) | Look at the example | the buttons are as high as their fields | ok |
| search-2 | typical | `search`, `enterButton` (search), `loading` (search), `searchIcon` (search) | Type into every field | the text is there, no field changes its size | ok |
| search-3 | middle | `search` | Change the theme of the site while the example is shown | the texts, the borders and the icons take the colors of the other theme | ok |
| search-4 | edge [rtl] | `search`, `enterButton` (search), `loading` (search), `searchIcon` (search) | The example in `dir="rtl"` | the parts are mirrored, nothing leaves its field | ok |
| search-5 | edge [forced-colors, keyboard-only] | `search` | Every field focused in forced colors | an outline is drawn around each | ok |
| search-6 | edge [zoom-200, large-font] | `search` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| search-7 | edge [long-text, no-spaces] | `search` | A word of 120 letters in every field, Enter in each | the field scrolls; the text the example writes wraps in its box | ok |
| otp-1 | typical | `otp`, `value` (otp), `length` (otp) | Look at the example | six cells and four | ok |
| otp-2 | typical | `otp`, `value` (otp), `length` (otp) | Type into every field | the text is there, no field changes its size | ok |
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
| native-2 | typical | `native`, `type` (api) | Type into every field | the text is there, no field changes its size | ok |
| native-3 | middle | `native` | Change the theme of the site while the example is shown | the texts, the borders and the icons take the colors of the other theme | ok |
| native-4 | edge [rtl] | `native`, `type` (api) | The example in `dir="rtl"` | the parts are mirrored, nothing leaves its field | ok |
| native-5 | edge [forced-colors, keyboard-only] | `native` | Every field focused in forced colors | an outline is drawn around each | ok |
| native-6 | edge [zoom-200, large-font] | `native` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| native-7 | edge [long-text, no-spaces] | `native` | A word of 120 letters in every field, Enter in each | the field scrolls; the text the example writes wraps in its box | ok |
| clear-press | typical | `clear`, `allowClear` (api) | Press each cross | the fields are empty, the focus is in the last one, the size stays | ok |
| password-press | typical | `password`, `visible` (password), `visibilityToggle` (password), `iconRender` (password) | Press each eye twice | the text is shown, then hidden | ok |
| search-press | typical | `search`, `loading` (search) | Search by Enter, and press the icon while it loads | one search, the spinner takes the place of the icon | ok |
| native-reset | typical | `native` | Fill the form in, then Reset | every field is empty | ok |
| controlled-letters | edge [wrong-value, rapid] | `controlled` | Letters in the field of digits | only the digits stay | ok |
| otp-same | edge [rapid, keyboard-only] | `otp` | A code typed over an old one that has the same digit in the same place (1234, then 1956) | 1956, the focus goes on after every key | ok |
| otp-paste | edge [paste, only-spaces] | `otp` | Paste "123 456" | 123456 | ok |
| otp-back | edge [tab-back, rapid] | `otp` | Six digits, then Backspace eight times, and Shift+Tab | empty, the focus leaves the code | ok |
| status-focus | edge [keyboard-only] | `status` | The keyboard focus on each field with a status | something changes by 3:1, as on a field without a status | ok |
| i-value | edge [empty, only-spaces, long-text, rtl, emoji] | `value` (api) | Odd texts | each one is kept as it is | ok |
| i-value-live | edge [wrong-value, live-change] | `value` (api) | null, then a text | empty, then the text | ok |
| i-disabled | edge [live-change, disabled-mix] | `disabled` (api) | Turned on while the field has the focus, with everything else | gray, no cross, the size stays | ok |
| i-readonly | edge [readonly, live-change] | `readonly` (api) | Turned on, then typed into | the text stays, no cross | ok |
| i-size | edge [wrong-value, live-change] | `size` (api) | small, then a size that does not exist | the middle one | ok |
| i-variant | edge [wrong-value, live-change, rapid] | `variant` (api) | underlined and a variant that does not exist, many times | a border on every side | ok |
| i-status | edge [wrong-value, live-change] | `status` (api) | error, then a status that does not exist | a plain field that is not invalid | ok |
| i-clear | edge [only-spaces, double-click, empty] | `allowClear` (api) | A field of spaces, its cross pressed twice; an empty name and a long icon | cleared, the focus is in the field | ok |
| i-show-count | edge [emoji, empty] | `showCount` (api) | An emoji, no text, an empty result of the formatter | 1, 0 and nothing | ok |
| i-show-count-long | edge [long-text] | `showCount` (api) | A formatter that returns a long text | it stays in the field | ok |
| i-count | edge [zero, negative, huge] | `count` (api) | Limits of 0, -1 and 1000000000 | the first two are passed | ok |
| i-count-paste | edge [paste, emoji] | `count` (api) | Ten emoji where eight fit | cut at eight whole ones | ok |
| i-maxlength | edge [zero, negative, huge] | `maxlength` (api) | 0, -1 and 1000000 | nothing can be typed; no limit; no limit | ok |
| i-maxlength-live | edge [live-change] | `maxlength` (api) | A limit under the length of the text | the text is kept, the count tells it | ok |
| a-value | edge [empty, only-spaces, long-text, rtl, emoji] | `value` (textArea) | Odd texts | each one is kept as it is | ok |
| a-value-live | edge [wrong-value, live-change] | `value` (textArea) | null, then a text | empty, then the text | ok |
| a-disabled | edge [live-change, disabled-mix] | `disabled` (textArea) | Turned on while the field has the focus, with everything else | gray, no cross, the size stays | ok |
| a-readonly | edge [readonly, live-change] | `readonly` (textArea) | Turned on, then typed into | the text stays, no cross | ok |
| a-size | edge [wrong-value, live-change] | `size` (textArea) | small, then a size that does not exist | the middle one | ok |
| a-variant | edge [wrong-value, live-change, rapid] | `variant` (textArea) | underlined and a variant that does not exist, many times | a border on every side | ok |
| a-status | edge [wrong-value, live-change] | `status` (textArea) | error, then a status that does not exist | a plain field that is not invalid | ok |
| a-clear | edge [only-spaces, double-click, empty] | `allowClear` (textArea) | A field of spaces, its cross pressed twice; an empty name and a long icon | cleared, the focus is in the field | ok |
| a-show-count | edge [emoji, empty] | `showCount` (textArea) | An emoji, no text, an empty result of the formatter | 1, 0 and nothing | ok |
| a-show-count-long | edge [long-text] | `showCount` (textArea) | A formatter that returns a long text | it stays in the field | ok |
| a-count | edge [zero, negative, huge] | `count` (textArea) | Limits of 0, -1 and 1000000000 | the first two are passed | ok |
| a-count-paste | edge [paste, emoji] | `count` (textArea) | Ten emoji where eight fit | cut at eight whole ones | ok |
| a-maxlength | edge [zero, negative, huge] | `maxlength` (textArea) | 0, -1 and 1000000 | nothing can be typed; no limit; no limit | ok |
| a-maxlength-live | edge [live-change] | `maxlength` (textArea) | A limit under the length of the text | the text is kept, the count tells it | ok |
| i-prefix | edge [empty, only-spaces, long-text, rtl] | `prefix` (api) | Odd texts | an empty one draws nothing; a long one leaves room for the text | ok |
| i-prefix-live | edge [live-change, rapid] | `prefix` (api) | It comes and goes while the field is typed into | the text is kept | ok |
| i-suffix | edge [empty, only-spaces, long-text, rtl] | `suffix` (api) | Odd texts | an empty one draws nothing; a long one leaves room for the text | ok |
| i-suffix-live | edge [live-change, rapid] | `suffix` (api) | It comes and goes while the field is typed into | the text is kept | ok |
| i-addonBefore | edge [empty, only-spaces, long-text, rtl] | `addonBefore` (api) | Odd texts | an empty one draws nothing; a long one leaves room for the text | ok |
| i-addonBefore-live | edge [live-change, rapid] | `addonBefore` (api) | It comes and goes while the field is typed into | the text is kept | ok |
| i-addonAfter | edge [empty, only-spaces, long-text, rtl] | `addonAfter` (api) | Odd texts | an empty one draws nothing; a long one leaves room for the text | ok |
| i-addonAfter-live | edge [live-change, rapid] | `addonAfter` (api) | It comes and goes while the field is typed into | the text is kept | ok |
| i-type | edge [wrong-value, live-change] | `type` (api) | number, then a type that does not exist | a text field with the same text | ok |
| auto | edge [zero, negative, huge] | `autoSize` (textArea) | Rows of 0, -3, and 1000000 at most; the least over the most | one line; one line; the text decides; the most wins | ok |
| auto-live | edge [live-change, many-items] | `autoSize` (textArea) | A hidden area with thirty lines that is shown, then autoSize goes | as high as its text, then the height of the browser | ok |
| visible | edge [live-change, rapid] | `visible` (password) | Turned many times by the page | the text is shown | ok |
| visible-disabled | edge [disabled-mix, readonly] | `visible` (password) | Shown and disabled; shown and read-only | the button is off in the first | ok |
| toggle | edge [live-change, empty] | `visibilityToggle` (password) | The button goes and comes back, with an empty name | the field takes its room | ok |
| toggle-keys | edge [keyboard-only] | `visibilityToggle` (password) | Tab to the button, Space | the text is shown, the focus stays on the button | ok |
| icon-render | edge [long-text] | `iconRender` (password) | A long text as the icon | it stays in the field | ok |
| icon-render-live | edge [rapid, live-change] | `iconRender` (password) | Words of other lengths, pressed many times | the last word | ok |
| enter | edge [empty, only-spaces, long-text, rtl] | `enterButton` (search) | Odd texts on the button | an empty one gives the icon in the field; a long one leaves room for the text | ok |
| enter-live | edge [live-change, rapid] | `enterButton` (search) | The button comes while the field is typed into | the text is kept | ok |
| loading | edge [live-change, rapid] | `loading` (search) | On and off many times, over an icon and over a text | no size changes | ok |
| loading-disabled | edge [disabled-mix, double-click] | `loading` (search) | Loading and disabled | a gray button with the spinner | ok |
| icon | edge [empty, only-spaces, long-text, rtl] | `searchIcon` (search) | Odd texts as the icon | a long one stays in the field | ok |
| icon-live | edge [emoji, live-change] | `searchIcon` (search) | An emoji, then none | the glass is back | ok |
| o-value | edge [empty, only-spaces, long-text, rtl, emoji] | `value` (otp) | Odd texts | one character a cell, what does not fit is dropped | ok |
| o-value-live | edge [wrong-value, live-change] | `value` (otp) | null, then a code | empty, then the code | ok |
| o-length | edge [zero, negative, huge] | `length` (otp) | 0, -4 and 1000000 with a decimal point | six cells each | ok |
| o-length-live | edge [live-change, many-items] | `length` (otp) | Twelve cells on a phone, then four | they shrink together; then the usual width | ok |
| o-mask | edge [empty, emoji, rtl, only-spaces, long-text] | `mask` (otp) | Odd masks | an empty one hides nothing, a long one gives its first character | ok |
| o-mask-type | edge [rapid, keyboard-only] | `mask` (otp) | Type a code under a mask, then over it | the new code | ok |
| o-formatter | edge [empty, long-text] | `formatter` (otp) | Results that are empty and too long | empty cells; the first six | ok |
| o-formatter-type | edge [rapid, keyboard-only] | `formatter` (otp) | A small letter where its capital is shown | the focus goes on | ok |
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

<!-- three-views runs: basic-1=06f5640a00a4 basic-2=a0864f08df7f basic-3=a7e5920887fc basic-4=9ceffa0f720d basic-5=7fa00f76d67e basic-6=6c97551f3b94 basic-7=426d0baa917c sizes-1=c89f53e6797c sizes-2=daa0c98c44a3 sizes-3=c036870b0719 sizes-4=2f2d26378e53 sizes-5=a91f3185922f sizes-6=df9e2707e0f9 sizes-7=8dd5aded038e variants-1=b735deab55fd variants-2=2a1326ebde15 variants-3=92a119c3578d variants-4=b08784dc91c9 variants-5=fe623ad23c49 variants-6=16a0a4825c30 variants-7=27b81f34bc4c status-1=74f7abb8da07 status-2=4da1a71c9431 status-3=33968f27c427 status-4=68d51df6d149 status-5=b0905169c26f status-6=47100bffbf94 status-7=c2aace59aa97 disabled-1=f2cd8e472488 disabled-2=d1d25cba5f49 disabled-3=102d79c92d87 disabled-4=84dc1d2f40bb disabled-5=fc50f6753948 disabled-6=6913f6cf71df disabled-7=f2145cfc425d affixes-1=2c998672c564 affixes-2=85c7709f198c affixes-3=489ffb63d6f8 affixes-4=880e2fcdb6f9 affixes-5=a26ec0c5d6c4 affixes-6=19c7c6d4677b affixes-7=2d8415ff308b addons-1=af4acffb01ff addons-2=a79ff33b9cab addons-3=288685e15a2a addons-4=e5ae1791a709 addons-5=ff87c8f021ef addons-6=87686ad3f6ac addons-7=01d9ef7fdb93 clear-1=d4a4f0083d27 clear-2=aad233589c56 clear-3=867eabba6c29 clear-4=49045dc322d8 clear-5=a533f33a8db8 clear-6=328e66eb94cd clear-7=c7e6ed8d9b7a count-1=5003eaca15a5 count-2=1464558b67f4 count-3=2ccdd70612d5 count-4=54e2ec042c88 count-5=0f897eddbdff count-6=cad222610249 count-7=f1c98fa61a3f count-config-1=96aeee78806b count-config-2=88aec9e805dd count-config-3=832154753965 count-config-4=1d3ed491b712 count-config-5=cec168b709ad count-config-6=26c48de5399e count-config-7=ff8b4b140b2a controlled-1=a99d98ddb717 controlled-2=eb93f3e97777 controlled-3=4731d4882fb3 controlled-4=4e71dc2abdca controlled-5=3cc2b5161fb8 controlled-6=8e09c2c21cd2 controlled-7=b420aaa93c0e textarea-1=c4ebd2b8be65 textarea-2=83596aa26df9 textarea-3=5e7f58983808 textarea-4=1109d4dc79cc textarea-5=1e89c01626ea textarea-6=2c0046ce84a9 textarea-7=f71efa98b02d autosize-1=3066e7282eba autosize-2=0808344470eb autosize-3=9ca832b15347 autosize-4=76b4e93b5527 autosize-5=b9946400dea1 autosize-6=6c74bca8bdff autosize-7=80beb72e102d password-1=05dc329e42f2 password-2=bb93826d3777 password-3=1fe90af9b337 password-4=8dfb6153f488 password-5=0774d337d228 password-6=de61cd535111 password-7=d0123033a081 search-1=14156da3fe82 search-2=e9220dcf4d93 search-3=834407a65ad3 search-4=8e49cff3746e search-5=1f4da230633e search-6=e0dc650dea57 search-7=142ce237b3b9 otp-1=deff751a1bc1 otp-2=e4b6664ad4f6 otp-3=edf4f2b60781 otp-4=612d68f50435 otp-5=4bd5b8b9c456 otp-6=905510eb3169 otp-7=786c47d64ccd otp-options-1=b6b80583f252 otp-options-2=b87bd022ed1d otp-options-3=5d650a2beeca otp-options-4=0272d4dc1575 otp-options-5=5ea4ebd81ff2 otp-options-6=61e818b3e9ad otp-options-7=ec0051ffaef8 semantic-1=696c35705cac semantic-2=4fbcd93115e6 semantic-3=a9be682e0d55 semantic-4=349924b3f3ab semantic-5=6ab855d13cf3 semantic-6=747944a9eb84 semantic-7=f4ba43f13da5 labels-1=36ce73c97a5c labels-2=f4eaaa514d30 labels-3=21e7355aba36 labels-4=c92a3cc8e23b labels-5=0faa3046cccc labels-6=563ec6a947ba labels-7=836ba97dd93d native-1=f1d050ccaa63 native-2=9be5c0d68d14 native-3=8982dc6d91a9 native-4=b91bcbdaf042 native-5=c784b0577551 native-6=ce12cc7a811f native-7=12e2cbb2fc53 clear-press=5fc1b482144f password-press=fa83bc0ded2c search-press=eb6e7630215c native-reset=0af968c0b16d controlled-letters=ed67c80e0d6c otp-same=e5a5e663626e otp-paste=824a5a9852d5 otp-back=7fffb70222c8 status-focus=fa9e80be468d i-value=74fd387e5acf i-value-live=471f33f92697 i-disabled=daf49761b140 i-readonly=509f336681c2 i-size=8873ad333269 i-variant=adc5509ea088 i-status=9b38cacd35ad i-clear=8f5bf4efb487 i-show-count=110af97e12f9 i-show-count-long=db6b01602d64 i-count=71f86f1a6e8c i-count-paste=45caa99cedb0 i-maxlength=dfcb9c453ad5 i-maxlength-live=8e32dad7ab4f a-value=894551c2f019 a-value-live=82a68bf4d233 a-disabled=4ef33150e591 a-readonly=20fb2c07151a a-size=37fbdf1298a9 a-variant=296afcc0af4b a-status=a9c6aa186f9f a-clear=dbfffe9ce1b2 a-show-count=8f3f2ddddaba a-show-count-long=6f7c6b4b3d50 a-count=13f4a2e463d0 a-count-paste=3f0dde408aa0 a-maxlength=86b6ff6dd4d8 a-maxlength-live=d7cb6dba6737 i-prefix=fdd92e66b5bb i-prefix-live=76f915f8ba67 i-suffix=20ebe490b38a i-suffix-live=5d0e9dcbf892 i-addonBefore=76f5d8c8978d i-addonBefore-live=e3f49723f49a i-addonAfter=6d350336be2a i-addonAfter-live=dbcd0e47bb1f i-type=e0a743aca641 auto=6c593273f2ef auto-live=023e559d50a7 visible=20fbdefa52ab visible-disabled=4b93683ecda7 toggle=ed2b927c684b toggle-keys=a09cd0a576af icon-render=ced73ea60e9b icon-render-live=efc1f9940eef enter=c219238509a8 enter-live=757c5df8c703 loading=da966ed7bcc7 loading-disabled=4622787bbf63 icon=133f25d9bc16 icon-live=9e00cb7050e7 o-value=194740275ff5 o-value-live=5594382855ba o-length=0628768725f8 o-length-live=db4d926476cb o-mask=344aa268c33f o-mask-type=d845d2260329 o-formatter=511ae735bf5a o-formatter-type=524126545843 o-separator=ab5d8849629e o-separator-live=2bec1c5c7e0d o-disabled=c1011cff7438 o-size=5abe30874884 o-variant=49455b5f628d o-status=83c6bb3dbae9 api-class=35c15087ed99 api-styles=77ecf1956baf textArea-class=ea0c9f46b117 textArea-styles=86b8e2562110 otp-class=1224e6cdaf06 otp-styles=d018887aa291 search-class=9c2f10c5160a search-styles=2bbdc60ce6ee m-focus=9ee975f3a4e6 m-focus-odd=b3c83dbdeb24 m-focus-disabled=327c81dee4cd m-blur=7fba685f3bb4 m-blur-rapid=74eaef7973ca m-blur-other=212b6f7baea4 layout=ce13f9b06f2f -->
