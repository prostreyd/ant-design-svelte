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

<!-- three-views runs: basic-1=263e3eaf225f basic-2=57ea4aaa87aa basic-3=918e486f8730 basic-4=4d12268e377a basic-5=dc40d618fa69 basic-6=a2e404fc549a basic-7=dcaf147fd32a sizes-1=fdbe326c832e sizes-2=dfb239673757 sizes-3=76e02fae86d9 sizes-4=41bd3b714694 sizes-5=4ebf39e9d1dd sizes-6=0ebc0051f45b sizes-7=417b9893d681 variants-1=13e6a61fbc7c variants-2=bad8387a603f variants-3=b02bb2d2cefc variants-4=4417ab97ac2a variants-5=aaa8b8d67f5e variants-6=33d2230aea1f variants-7=f908eed0f32a status-1=369aec6aa117 status-2=32d5bb48f483 status-3=e9a82f192c7c status-4=c16f16a9e882 status-5=2019b79befa4 status-6=d9b9c8608363 status-7=38d89a0cd99e disabled-1=1cad446be388 disabled-2=346efb36eb41 disabled-3=758b5de358bc disabled-4=57367c5dc9c7 disabled-5=054b9246f0bc disabled-6=c612ed58260d disabled-7=9a4c509fe11d affixes-1=5c107bdbcded affixes-2=da78dd01104b affixes-3=04bbf861558d affixes-4=47a5915f602d affixes-5=e5214b79aaa3 affixes-6=cbc8e95d9449 affixes-7=b464c91b6e2e addons-1=b02e5ca8e1fc addons-2=472bcc2e59f1 addons-3=068a3bf198ea addons-4=a68d3b03f019 addons-5=5d140d83b678 addons-6=a19d4f5c3847 addons-7=d059a7200b22 clear-1=51373297873c clear-2=df4a5560e1fb clear-3=ef605ebeb3e0 clear-4=670c94a8c9b6 clear-5=d452a06bb7d5 clear-6=d89a5b7e8af8 clear-7=1870e2d9e306 count-1=0ea1b0b8b7a1 count-2=903fb26aff14 count-3=490666226387 count-4=8c7ae70e8678 count-5=e14ae510d1cd count-6=e9daf26c67b1 count-7=345981eae7b8 count-config-1=3393b73933c0 count-config-2=3a881500b866 count-config-3=9bd3ce812838 count-config-4=f6c17907c1d7 count-config-5=18bc8db81242 count-config-6=cccd11854ae8 count-config-7=f217cb82f72f controlled-1=68fb1b10c2cf controlled-2=75b0b821f9ce controlled-3=0c3e03d3350e controlled-4=643be1c3a2c1 controlled-5=90e86cc0423d controlled-6=1aaaa09e62fe controlled-7=f025e906161b textarea-1=4d659ab84aa7 textarea-2=20be8166f9e0 textarea-3=7f8bf941d612 textarea-4=0140fd2ac828 textarea-5=e4ee978d8ebe textarea-6=f48d68430b99 textarea-7=20dc6e9b44bc autosize-1=8540933616e6 autosize-2=315e6cc3c6ae autosize-3=a011b5b073a0 autosize-4=abb63714a698 autosize-5=6b1fe4ec6953 autosize-6=b2a5a9052767 autosize-7=72cc4b5ff586 password-1=8185ef1e6e80 password-2=03b1b3afcef0 password-3=132e93eb21b1 password-4=66257aab0eac password-5=9f0a9f7d9c8b password-6=0439e4b5d155 password-7=32b3cee059ec search-1=4457cd8d0b03 search-2=b09f3e17fa94 search-3=09af84969039 search-4=cd27e542ecf1 search-5=f719e7d56638 search-6=b2b11525a3b6 search-7=185901a22439 otp-1=0cbeccacf3b9 otp-2=6b5e45d41922 otp-3=51bd74ada18f otp-4=6be19c04e44d otp-5=076ec90156ab otp-6=3bc48fb973c3 otp-7=148050c8bfb5 otp-options-1=f31a57102c52 otp-options-2=15fa800a2c91 otp-options-3=b708f5b040c6 otp-options-4=02eaded086a5 otp-options-5=2cf238caaf70 otp-options-6=9b7ac7d96882 otp-options-7=a63c620256b3 semantic-1=3dd0fbac640b semantic-2=b28a05732589 semantic-3=8b46ac1e1c73 semantic-4=39d3aa168271 semantic-5=f2bd0d59b2d3 semantic-6=be68fd8bfba3 semantic-7=2721049e1d45 labels-1=d388c13360b8 labels-2=9637a94840b8 labels-3=c04c667d202d labels-4=e6e2648f88c0 labels-5=299bbebbebc7 labels-6=236242ef09c8 labels-7=914c6e6f1d6a native-1=56cdb12908ce native-2=45f1842d0d6d native-3=c72b8e73cd62 native-4=15a2a0391801 native-5=5e7737e01d4d native-6=2050f281674b native-7=081a274f4c6c clear-press=7d43af1774d2 password-press=90e70b5146b5 search-press=182557342ddf native-reset=777c09af2495 controlled-letters=90e0b1426bc5 otp-same=53c7703e94da otp-paste=0602d1bb7e9f otp-back=616ad3c16cb9 status-focus=20486197fc5b i-value=7cd62faff208 i-value-live=67f219abe2b9 i-disabled=8cf628872716 i-readonly=9e00678b8bc6 i-size=63a590e54ec1 i-variant=2032be03461d i-status=3c6f035119db i-clear=444ba075fa8a i-show-count=299d18afbfcf i-show-count-long=35d342314ed6 i-count=99b1bbc05a68 i-count-paste=c2ad4b374cb1 i-maxlength=c71a0932b5c3 i-maxlength-live=a96c7cbc4e74 a-value=a92c57d52446 a-value-live=f572e531d50b a-disabled=e370b9e314f7 a-readonly=e4bd727ddce6 a-size=405a6041b719 a-variant=15d6b30423c0 a-status=14740617c0d7 a-clear=5032f73ae741 a-show-count=4818c41ef9d0 a-show-count-long=9278b63f06e2 a-count=9ad0f117e1d8 a-count-paste=bfb98b6b3be4 a-maxlength=7ef30b3e7e90 a-maxlength-live=cbf77fd44676 i-prefix=b91667e50442 i-prefix-live=2f6ab1aa6b9f i-suffix=b447eec84553 i-suffix-live=78b07737983f i-addonBefore=19ca8452f29e i-addonBefore-live=439d590851a3 i-addonAfter=52b18d1bd6a6 i-addonAfter-live=ac0e64f8a2ba i-type=64b9d0271c6f auto=ab8f024873b6 auto-live=089bc6cd9bb8 visible=2cc9eb5cdb1b visible-disabled=2f979337e112 toggle=2cc2b6a13d8a toggle-keys=1edf62ff69ca icon-render=406976ca93fc icon-render-live=fa879da487f2 enter=508c6a3bbc4c enter-live=817f455635b7 loading=968af018434d loading-disabled=d2c2851982be icon=441c33cc86b9 icon-live=87ffe5796aac o-value=28752856e95b o-value-live=68c80489a519 o-length=afbc0efeb427 o-length-live=4821a585da3f o-mask=5a2bb47a0a8f o-mask-type=69db2df967e9 o-formatter=b71502b9b08a o-formatter-type=8676768cf83d o-separator=acd5f23fc8af o-separator-live=30f75779649c o-disabled=a8f0c32c50f4 o-size=001c73139cd0 o-variant=7fffb6533801 o-status=623f60504872 api-class=0fb45ff13c1d api-styles=d4256c49b19f textArea-class=93b6ddf30188 textArea-styles=2393da58da43 otp-class=06b735bae18a otp-styles=76f2e41e45a5 search-class=cc52463edc45 search-styles=f182288e792e m-focus=8c89d7f2008d m-focus-odd=75127e235232 m-focus-disabled=4ec5f909f063 m-blur=d27ee08e3a6c m-blur-rapid=a07780ce2bc5 m-blur-other=f66cc7c8348b layout=a866c20592dc -->
