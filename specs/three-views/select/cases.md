# Three views: Select, scenarios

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
| basic-1 | typical | `basic`, `value` (api), `options` (api), `placeholder` (api), `value` (option), `label` (option), `disabled` (option) | Look at the example | an empty field and two lines | ok |
| basic-2 | typical | `basic`, `value` (api), `options` (api), `placeholder` (api), `value` (option), `label` (option), `disabled` (option) | Open every list in turn and close it by Escape | each list is on the screen, no field changes its size | ok |
| basic-3 | middle | `basic` | Change the theme of the site while the first list is open | the field and the list take the colors of the other theme | ok |
| basic-4 | edge [rtl] | `basic`, `value` (api), `options` (api), `placeholder` (api), `value` (option), `label` (option), `disabled` (option) | The example in `dir="rtl"`, the first list open | the parts are mirrored, the list starts at the right edge of the field | ok |
| basic-5 | edge [forced-colors, keyboard-only] | `basic` | Every field focused in forced colors | an outline is drawn around each | ok |
| basic-6 | edge [zoom-200, large-font] | `basic` | Zoom of 200 % (half of the width, not under 320 px), the first list open | nothing is cut or overlapping | ok |
| basic-7 | edge [keyboard-only, escape-midway, tab-back, rapid] | `basic`, `value` (api), `options` (api), `placeholder` (api), `value` (option), `label` (option), `disabled` (option) | Down, Down, Escape, Down, Tab, Shift+Tab on the first field | the value stays, the list is closed, the focus is back | ok |
| search-1 | typical | `search`, `showSearch` (api), `searchValue` (api), `filterOption` (api), `filterSort` (api), `optionFilterProp` (api), `notFoundContent` (api), `loading` (api) | Look at the example | three empty fields | ok |
| search-2 | typical | `search`, `showSearch` (api), `searchValue` (api), `filterOption` (api), `filterSort` (api), `optionFilterProp` (api), `notFoundContent` (api), `loading` (api) | Open every list in turn and close it by Escape | each list is on the screen, no field changes its size | ok |
| search-3 | middle | `search` | Change the theme of the site while the first list is open | the field and the list take the colors of the other theme | ok |
| search-4 | edge [rtl] | `search`, `showSearch` (api), `searchValue` (api), `filterOption` (api), `filterSort` (api), `optionFilterProp` (api), `notFoundContent` (api), `loading` (api) | The example in `dir="rtl"`, the first list open | the parts are mirrored, the list starts at the right edge of the field | ok |
| search-5 | edge [forced-colors, keyboard-only] | `search` | Every field focused in forced colors | an outline is drawn around each | ok |
| search-6 | edge [zoom-200, large-font] | `search` | Zoom of 200 % (half of the width, not under 320 px), the first list open | nothing is cut or overlapping | ok |
| search-7 | edge [keyboard-only, escape-midway, tab-back, rapid] | `search`, `showSearch` (api), `searchValue` (api), `filterOption` (api), `filterSort` (api), `optionFilterProp` (api), `notFoundContent` (api), `loading` (api) | Down, Down, Escape, Down, Tab, Shift+Tab on the first field | the value stays, the list is closed, the focus is back | ok |
| multiple-1 | typical | `multiple`, `mode` (api), `maxTagCount` (api), `maxTagPlaceholder` (api), `maxTagTextLength` (api), `maxCount` (api), `autoClearSearchValue` (api), `allowClear` (api) | Look at the example | tags, the third field folds the rest | ok |
| multiple-2 | typical | `multiple`, `mode` (api), `maxTagCount` (api), `maxTagPlaceholder` (api), `maxTagTextLength` (api), `maxCount` (api), `autoClearSearchValue` (api), `allowClear` (api) | Open every list in turn and close it by Escape | each list is on the screen, no field changes its size | ok |
| multiple-3 | middle | `multiple` | Change the theme of the site while the first list is open | the field and the list take the colors of the other theme | ok |
| multiple-4 | edge [rtl] | `multiple`, `mode` (api), `maxTagCount` (api), `maxTagPlaceholder` (api), `maxTagTextLength` (api), `maxCount` (api), `autoClearSearchValue` (api), `allowClear` (api) | The example in `dir="rtl"`, the first list open | the parts are mirrored, the list starts at the right edge of the field | ok |
| multiple-5 | edge [forced-colors, keyboard-only] | `multiple` | Every field focused in forced colors | an outline is drawn around each | ok |
| multiple-6 | edge [zoom-200, large-font] | `multiple` | Zoom of 200 % (half of the width, not under 320 px), the first list open | nothing is cut or overlapping | ok |
| multiple-7 | edge [keyboard-only, escape-midway, tab-back, rapid] | `multiple`, `mode` (api), `maxTagCount` (api), `maxTagPlaceholder` (api), `maxTagTextLength` (api), `maxCount` (api), `autoClearSearchValue` (api), `allowClear` (api) | Down, Down, Escape, Down, Tab, Shift+Tab on the first field | the value stays, the list is closed, the focus is back | ok |
| tags-1 | typical | `tags`, `mode` (api), `tokenSeparators` (api) | Look at the example | one tag, one empty field | ok |
| tags-2 | typical | `tags`, `mode` (api), `tokenSeparators` (api) | Open every list in turn and close it by Escape | each list is on the screen, no field changes its size | ok |
| tags-3 | middle | `tags` | Change the theme of the site while the first list is open | the field and the list take the colors of the other theme | ok |
| tags-4 | edge [rtl] | `tags`, `mode` (api), `tokenSeparators` (api) | The example in `dir="rtl"`, the first list open | the parts are mirrored, the list starts at the right edge of the field | ok |
| tags-5 | edge [forced-colors, keyboard-only] | `tags` | Every field focused in forced colors | an outline is drawn around each | ok |
| tags-6 | edge [zoom-200, large-font] | `tags` | Zoom of 200 % (half of the width, not under 320 px), the first list open | nothing is cut or overlapping | ok |
| tags-7 | edge [keyboard-only, escape-midway, tab-back, rapid] | `tags`, `mode` (api), `tokenSeparators` (api) | Down, Down, Escape, Down, Tab, Shift+Tab on the first field | the value stays, the list is closed, the focus is back | ok |
| appearance-1 | typical | `appearance`, `size` (api), `variant` (api), `status` (api), `disabled` (api), `prefix` (api), `suffix` (api), `loading` (api), `loadingIcon` (api), `allowClear` (api), `menuItemSelectedIcon` (api), `removeIcon` (api) | Look at the example | the sizes, the variants, the statuses, the icons | ok |
| appearance-2 | typical | `appearance`, `size` (api), `variant` (api), `status` (api), `disabled` (api), `prefix` (api), `suffix` (api), `loading` (api), `loadingIcon` (api), `allowClear` (api), `menuItemSelectedIcon` (api), `removeIcon` (api) | Open every list in turn and close it by Escape | each list is on the screen, no field changes its size | ok |
| appearance-3 | middle | `appearance` | Change the theme of the site while the first list is open | the field and the list take the colors of the other theme | ok |
| appearance-4 | edge [rtl] | `appearance`, `size` (api), `variant` (api), `status` (api), `disabled` (api), `prefix` (api), `suffix` (api), `loading` (api), `loadingIcon` (api), `allowClear` (api), `menuItemSelectedIcon` (api), `removeIcon` (api) | The example in `dir="rtl"`, the first list open | the parts are mirrored, the list starts at the right edge of the field | ok |
| appearance-5 | edge [forced-colors, keyboard-only] | `appearance` | Every field focused in forced colors | an outline is drawn around each | ok |
| appearance-6 | edge [zoom-200, large-font] | `appearance` | Zoom of 200 % (half of the width, not under 320 px), the first list open | nothing is cut or overlapping | ok |
| appearance-7 | edge [keyboard-only, escape-midway, tab-back, rapid] | `appearance`, `size` (api), `variant` (api), `status` (api), `disabled` (api), `prefix` (api), `suffix` (api), `loading` (api), `loadingIcon` (api), `allowClear` (api), `menuItemSelectedIcon` (api), `removeIcon` (api) | Down, Down, Escape, Down, Tab, Shift+Tab on the first field | the value stays, the list is closed, the focus is back | ok |
| groups-1 | typical | `groups`, `fieldNames` (api), `options` (api), `label` (group), `disabled` (option) | Look at the example | an empty field and Kyrgyzstan | ok |
| groups-2 | typical | `groups`, `fieldNames` (api), `options` (api), `label` (group), `disabled` (option) | Open every list in turn and close it by Escape | each list is on the screen, no field changes its size | ok |
| groups-3 | middle | `groups` | Change the theme of the site while the first list is open | the field and the list take the colors of the other theme | ok |
| groups-4 | edge [rtl] | `groups`, `fieldNames` (api), `options` (api), `label` (group), `disabled` (option) | The example in `dir="rtl"`, the first list open | the parts are mirrored, the list starts at the right edge of the field | ok |
| groups-5 | edge [forced-colors, keyboard-only] | `groups` | Every field focused in forced colors | an outline is drawn around each | ok |
| groups-6 | edge [zoom-200, large-font] | `groups` | Zoom of 200 % (half of the width, not under 320 px), the first list open | nothing is cut or overlapping | ok |
| groups-7 | edge [keyboard-only, escape-midway, tab-back, rapid] | `groups`, `fieldNames` (api), `options` (api), `label` (group), `disabled` (option) | Down, Down, Escape, Down, Tab, Shift+Tab on the first field | the value stays, the list is closed, the focus is back | ok |
| custom-1 | typical | `custom`, `optionRender` (api), `labelRender` (api), `tagRender` (api), `popupRender` (api), `popupMatchSelectWidth` (api) | Look at the example | an emoji, a tag with a border, an empty field | ok |
| custom-2 | typical | `custom`, `optionRender` (api), `labelRender` (api), `tagRender` (api), `popupRender` (api), `popupMatchSelectWidth` (api) | Open every list in turn and close it by Escape | each list is on the screen, no field changes its size | ok |
| custom-3 | middle | `custom` | Change the theme of the site while the first list is open | the field and the list take the colors of the other theme | ok |
| custom-4 | edge [rtl] | `custom`, `optionRender` (api), `labelRender` (api), `tagRender` (api), `popupRender` (api), `popupMatchSelectWidth` (api) | The example in `dir="rtl"`, the first list open | the parts are mirrored, the list starts at the right edge of the field | ok |
| custom-5 | edge [forced-colors, keyboard-only] | `custom` | Every field focused in forced colors | an outline is drawn around each | ok |
| custom-6 | edge [zoom-200, large-font] | `custom` | Zoom of 200 % (half of the width, not under 320 px), the first list open | nothing is cut or overlapping | ok |
| custom-7 | edge [keyboard-only, escape-midway, tab-back, rapid] | `custom`, `optionRender` (api), `labelRender` (api), `tagRender` (api), `popupRender` (api), `popupMatchSelectWidth` (api) | Down, Down, Escape, Down, Tab, Shift+Tab on the first field | the value stays, the list is closed, the focus is back | ok |
| popup-1 | typical | `popup`, `placement` (api), `popupMatchSelectWidth` (api), `listHeight` (api), `container` (api), `open` (api) | Look at the example | seven fields and a button | ok |
| popup-2 | typical | `popup`, `placement` (api), `popupMatchSelectWidth` (api), `listHeight` (api), `container` (api), `open` (api) | Open every list in turn and close it by Escape | each list is on the screen, no field changes its size | ok |
| popup-3 | middle | `popup` | Change the theme of the site while the first list is open | the field and the list take the colors of the other theme | ok |
| popup-4 | edge [rtl] | `popup`, `placement` (api), `popupMatchSelectWidth` (api), `listHeight` (api), `container` (api), `open` (api) | The example in `dir="rtl"`, the first list open | the parts are mirrored, the list starts at the right edge of the field | ok |
| popup-5 | edge [forced-colors, keyboard-only] | `popup` | Every field focused in forced colors | an outline is drawn around each | ok |
| popup-6 | edge [zoom-200, large-font] | `popup` | Zoom of 200 % (half of the width, not under 320 px), the first list open | nothing is cut or overlapping | ok |
| popup-7 | edge [keyboard-only, escape-midway, tab-back, rapid] | `popup`, `placement` (api), `popupMatchSelectWidth` (api), `listHeight` (api), `container` (api), `open` (api) | Down, Down, Escape, Down, Tab, Shift+Tab on the first field | the value stays, the list is closed, the focus is back | ok |
| control-1 | typical | `control`, `value` (api), `defaultActiveFirstOption` (api) | Look at the example | a field, a checkbox, a field | ok |
| control-2 | typical | `control`, `value` (api), `defaultActiveFirstOption` (api) | Open every list in turn and close it by Escape | each list is on the screen, no field changes its size | ok |
| control-3 | middle | `control` | Change the theme of the site while the first list is open | the field and the list take the colors of the other theme | ok |
| control-4 | edge [rtl] | `control`, `value` (api), `defaultActiveFirstOption` (api) | The example in `dir="rtl"`, the first list open | the parts are mirrored, the list starts at the right edge of the field | ok |
| control-5 | edge [forced-colors, keyboard-only] | `control` | Every field focused in forced colors | an outline is drawn around each | ok |
| control-6 | edge [zoom-200, large-font] | `control` | Zoom of 200 % (half of the width, not under 320 px), the first list open | nothing is cut or overlapping | ok |
| control-7 | edge [keyboard-only, escape-midway, tab-back, rapid] | `control`, `value` (api), `defaultActiveFirstOption` (api) | Down, Down, Escape, Down, Tab, Shift+Tab on the first field | the value stays, the list is closed, the focus is back | ok |
| labels-1 | typical | `labels`, `showSearch` (api) | Look at the example | every field has a name | ok |
| labels-2 | typical | `labels`, `showSearch` (api) | Open every list in turn and close it by Escape | each list is on the screen, no field changes its size | ok |
| labels-3 | middle | `labels` | Change the theme of the site while the first list is open | the field and the list take the colors of the other theme | ok |
| labels-4 | edge [rtl] | `labels`, `showSearch` (api) | The example in `dir="rtl"`, the first list open | the parts are mirrored, the list starts at the right edge of the field | ok |
| labels-5 | edge [forced-colors, keyboard-only] | `labels` | Every field focused in forced colors | an outline is drawn around each | ok |
| labels-6 | edge [zoom-200, large-font] | `labels` | Zoom of 200 % (half of the width, not under 320 px), the first list open | nothing is cut or overlapping | ok |
| labels-7 | edge [keyboard-only, escape-midway, tab-back, rapid] | `labels`, `showSearch` (api) | Down, Down, Escape, Down, Tab, Shift+Tab on the first field | the value stays, the list is closed, the focus is back | ok |
| semantic-1 | typical | `semantic`, `classNames` (api), `styles` (api), `prefix` (api) | Look at the example | a dashed frame, a bold tag, a red cross | ok |
| semantic-2 | typical | `semantic`, `classNames` (api), `styles` (api), `prefix` (api) | Open every list in turn and close it by Escape | each list is on the screen, no field changes its size | ok |
| semantic-3 | middle | `semantic` | Change the theme of the site while the first list is open | the field and the list take the colors of the other theme | ok |
| semantic-4 | edge [rtl] | `semantic`, `classNames` (api), `styles` (api), `prefix` (api) | The example in `dir="rtl"`, the first list open | the parts are mirrored, the list starts at the right edge of the field | ok |
| semantic-5 | edge [forced-colors, keyboard-only] | `semantic` | Every field focused in forced colors | an outline is drawn around each | ok |
| semantic-6 | edge [zoom-200, large-font] | `semantic` | Zoom of 200 % (half of the width, not under 320 px), the first list open | nothing is cut or overlapping | ok |
| semantic-7 | edge [keyboard-only, escape-midway, tab-back, rapid] | `semantic`, `classNames` (api), `styles` (api), `prefix` (api) | Down, Down, Escape, Down, Tab, Shift+Tab on the first field | the value stays, the list is closed, the focus is back | ok |
| children-1 | typical | `children`, `children` (api), `options` (api), `label` (group), `class` (group), `children` (group), `value` (option), `label` (option), `disabled` (option), `class` (option), `children` (option) | Look at the example | Option B and an empty field | ok |
| children-2 | typical | `children`, `children` (api), `options` (api), `label` (group), `class` (group), `children` (group), `value` (option), `label` (option), `disabled` (option), `class` (option), `children` (option) | Open every list in turn and close it by Escape | each list is on the screen, no field changes its size | ok |
| children-3 | middle | `children` | Change the theme of the site while the first list is open | the field and the list take the colors of the other theme | ok |
| children-4 | edge [rtl] | `children`, `children` (api), `options` (api), `label` (group), `class` (group), `children` (group), `value` (option), `label` (option), `disabled` (option), `class` (option), `children` (option) | The example in `dir="rtl"`, the first list open | the parts are mirrored, the list starts at the right edge of the field | ok |
| children-5 | edge [forced-colors, keyboard-only] | `children` | Every field focused in forced colors | an outline is drawn around each | ok |
| children-6 | edge [zoom-200, large-font] | `children` | Zoom of 200 % (half of the width, not under 320 px), the first list open | nothing is cut or overlapping | ok |
| children-7 | edge [keyboard-only, escape-midway, tab-back, rapid] | `children`, `children` (api), `options` (api), `label` (group), `class` (group), `children` (group), `value` (option), `label` (option), `disabled` (option), `class` (option), `children` (option) | Down, Down, Escape, Down, Tab, Shift+Tab on the first field | the value stays, the list is closed, the focus is back | ok |
| responsive-1 | typical | `responsive`, `maxTagCount` (api), `maxTagPlaceholder` (api) | Look at the example | one row of tags in both | ok |
| responsive-2 | typical | `responsive`, `maxTagCount` (api), `maxTagPlaceholder` (api) | Open every list in turn and close it by Escape | each list is on the screen, no field changes its size | ok |
| responsive-3 | middle | `responsive` | Change the theme of the site while the first list is open | the field and the list take the colors of the other theme | ok |
| responsive-4 | edge [rtl] | `responsive`, `maxTagCount` (api), `maxTagPlaceholder` (api) | The example in `dir="rtl"`, the first list open | the parts are mirrored, the list starts at the right edge of the field | ok |
| responsive-5 | edge [forced-colors, keyboard-only] | `responsive` | Every field focused in forced colors | an outline is drawn around each | ok |
| responsive-6 | edge [zoom-200, large-font] | `responsive` | Zoom of 200 % (half of the width, not under 320 px), the first list open | nothing is cut or overlapping | ok |
| responsive-7 | edge [keyboard-only, escape-midway, tab-back, rapid] | `responsive`, `maxTagCount` (api), `maxTagPlaceholder` (api) | Down, Down, Escape, Down, Tab, Shift+Tab on the first field | the value stays, the list is closed, the focus is back | ok |
| basic-pick | typical | `basic`, `value` (api), `options` (api), `label` (option) | Pick Tashkent, open the list again | the label is in the field, the picked option is marked | ok |
| basic-disabled | edge [disabled-mix, double-click] | `basic`, `disabled` (option) | Press the disabled option twice | nothing is picked, the list stays | ok |
| search-type | typical | `search`, `filterOption` (api), `filterSort` (api), `searchValue` (api), `optionFilterProp` (api) | Type "compilers", the team of two people | Dennis before Grace | ok |
| search-none | edge [no-items, no-spaces, long-text] | `search`, `notFoundContent` (api), `searchValue` (api) | Type a word of 120 letters | "Nobody found"; the line under the field wraps | ok |
| search-remote | edge [rapid, change-while-open] | `search`, `loading` (api) | Type "cat" into the field of the server | a spinner, then one word; the field keeps its size | ok |
| multiple-pick | typical | `multiple`, `mode` (api), `maxCount` (api) | Pick every language, then remove the first tag | the tags wrap, the list follows the field | ok |
| multiple-back | edge [rapid, keyboard-only] | `multiple` | Backspace four times in the first field | no tag is left | ok |
| multiple-limit | typical | `multiple`, `maxCount` (api) | Pick a second language where two are the limit | the other options are gray | ok |
| multiple-clear | typical | `multiple`, `allowClear` (api) | Press the cross | empty, the focus is in the field, the list stays closed | ok |
| tags-type | typical | `tags`, `tokenSeparators` (api) | Type "red, green, blue" | two tags, "blue" is being typed | ok |
| tags-long | edge [long-text, no-spaces] | `tags`, `value` (api) | A tag of 120 letters | the tag is cut in the field; the line under it wraps | ok |
| groups-search | typical | `groups`, `label` (group) | Type "li" | Linus alone, under Engineers | ok |
| custom-press | typical | `custom`, `popupRender` (api), `tagRender` (api) | Press the button in the list, then remove the custom tag | the button counts, the list stays; no tag | ok |
| popup-places | typical | `popup`, `placement` (api) | Pick each placement, open the second list | above or under the field, at its left or right edge | ok |
| popup-scroll | edge [many-items, keyboard-only] | `popup`, `listHeight` (api) | End, then PageUp in the list of forty | the highlighted option is in view | ok |
| popup-button | typical | `popup`, `open` (api) | Open the list from the page, press outside | open, then closed and reported once | ok |
| control-locked | edge [wrong-value, double-click] | `control`, `value` (api) | Pick another plan while it is locked, then unlocked | Free, then Pro | ok |
| labels-press | typical | `labels` | Press the label of a field that does not search | the field has the focus, the list is closed | ok |
| children-insert | edge [live-change, rapid] | `children`, `children` (api), `children` (group) | Insert an option, reverse the group, open the list | the order of the markup | ok |
| responsive-type | edge [long-text, rapid] | `responsive`, `maxTagCount` (api) | Type a text longer than the row, then remove it | one row all the time | ok |
| status-focus | edge [keyboard-only] | `appearance`, `status` (api) | The keyboard focus on the fields with a status | an outline, or a border that changes by 3:1 | ok |
| v-value | edge [empty, only-spaces, long-text, rtl, emoji, wrong-value] | `value` (api) | Values that no option has | each is shown as its own text; a long one is cut | ok |
| v-value-live | edge [live-change, change-while-open] | `value` (api) | The page changes the value while the list is open | the field and the mark follow | ok |
| v-mode | edge [wrong-value, live-change] | `mode` (api) | multiple, then a mode that does not exist | one value without a tag | ok |
| v-options | edge [no-items, one-item, many-items, long-item] | `options` (api) | No options, one, a thousand, long ones | an empty picture; the others fit the screen | ok |
| v-options-odd | edge [wrong-value, change-while-open, live-change] | `options` (api) | Entries that are no options, two of one value; replaced while open | the odd ones are left out; the new list is shown | ok |
| v-names | edge [wrong-value, empty] | `fieldNames` (api) | Keys that the data does not have | an empty list, no error | ok |
| v-names-live | edge [live-change] | `fieldNames` (api) | The key of the label changes | the other label is shown | ok |
| v-placeholder | edge [empty, only-spaces, long-text, rtl] | `placeholder` (api) | Odd texts, in the three kinds of field | a long one is cut before the arrow | ok |
| v-placeholder-live | edge [live-change, emoji] | `placeholder` (api) | It comes and goes | the height stays | ok |
| v-disabled | edge [live-change, change-while-open, disabled-mix] | `disabled` (api) | Turned on while the list is open, with everything else | the list closes, no cross, the size stays | ok |
| v-disabled-tags | edge [disabled-mix, double-click] | `disabled` (api) | A disabled field with tags, pressed twice | gray tags without crosses, no list | ok |
| v-loading | edge [live-change, rapid] | `loading` (api) | On and off many times | no size changes | ok |
| v-loading-mix | edge [disabled-mix] | `loading` (api) | Loading and disabled, and without an arrow | a gray spinner; a spinner | ok |
| v-size | edge [wrong-value, live-change] | `size` (api) | small, then a size that does not exist | the middle one | ok |
| v-size-tags | edge [many-items] | `size` (api) | Many tags in the three sizes | the rows wrap, the tags stay inside | ok |
| v-size-letters | edge [long-text] | `size` (api) | Letters that go under the line, in tags of the three sizes | no letter is cut at the bottom | ok |
| v-size-row | edge [long-item] | `mode` (api) | One long tag, no text typed, the field not in use | the field is one row high | ok |
| v-variant | edge [wrong-value, live-change, rapid] | `variant` (api) | underlined and a variant that does not exist, many times | a border on every side | ok |
| v-variant-mix | edge [disabled-mix] | `variant` (api) | Every variant with each status, and disabled | red, yellow and gray in each | ok |
| v-status | edge [wrong-value, live-change] | `status` (api) | error, then a status that does not exist | a plain field that is not invalid | ok |
| v-status-focus | edge [keyboard-only] | `status` (api) | The keyboard focus on every variant with an error | an outline around each | ok |
| v-prefix | edge [empty, only-spaces, long-text, rtl] | `prefix` (api) | Odd texts, with one value and with tags | a long one leaves room for the value | ok |
| v-prefix-live | edge [live-change, change-while-open] | `prefix` (api) | It comes and goes while the list is open | the list stays, the height too | ok |
| v-suffix | edge [empty, only-spaces, long-text, rtl] | `suffix` (api) | Odd texts, with one value and with tags | a long one leaves room for the value | ok |
| v-suffix-live | edge [live-change, change-while-open] | `suffix` (api) | It comes and goes while the list is open | the list stays, the height too | ok |
| v-clear | edge [double-click, empty, long-text] | `allowClear` (api) | A cross pressed twice; an empty name and a long icon | cleared once, the list stays closed; the long one leaves room | ok |
| v-clear-open | edge [change-while-open, keyboard-only] | `allowClear` (api) | Tab to the cross, Enter | empty, the focus is in the field | ok |
| v-remove | edge [empty, only-spaces, long-text, rtl] | `removeIcon` (api) | Odd texts as the icon of a tag | the tag stays inside the field | ok |
| v-remove-live | edge [live-change, emoji] | `removeIcon` (api) | An emoji, then none | the cross is back | ok |
| v-mark | edge [empty, only-spaces, long-text, rtl] | `menuItemSelectedIcon` (api) | Odd texts as the mark, the third list open | the text of the option keeps its room | ok |
| v-mark-live | edge [live-change, change-while-open] | `menuItemSelectedIcon` (api) | It changes while the list is open | the mark of the page | ok |
| v-wait | edge [empty, only-spaces, long-text, rtl] | `loadingIcon` (api) | Odd texts as the spinner | a long one leaves room for the value | ok |
| v-wait-live | edge [live-change] | `loadingIcon` (api) | A text, then none | the spinner is back | ok |
| v-search | edge [live-change, change-while-open] | `showSearch` (api) | Turned on while the list is open | the list stays, the value too | ok |
| v-search-off | edge [keyboard-only] | `showSearch` (api) | Tags that do not search: Down, Enter, Backspace | a tag comes and goes | ok |
| v-text | edge [empty, only-spaces, long-text, rtl] | `searchValue` (api) | Odd texts given by the page, the lists open | the text of the page is in the field; nothing past it | ok |
| v-text-live | edge [live-change, change-while-open] | `searchValue` (api) | The page changes the text while the list is open | the list is filtered again | ok |
| v-filter | edge [wrong-value, no-items] | `filterOption` (api) | A function that keeps nothing | the empty picture | ok |
| v-filter-live | edge [live-change, change-while-open] | `filterOption` (api) | Turned off while a text filters | the whole list is back | ok |
| v-sort | edge [live-change, change-while-open] | `filterSort` (api) | The order is turned while a text filters | Cherry, Banana, Apple | ok |
| v-sort-odd | edge [wrong-value] | `filterSort` (api) | A function that returns NaN | the order of the list, no error | ok |
| v-prop | edge [empty, only-spaces, long-text, rtl, wrong-value] | `optionFilterProp` (api) | Keys that no option has | nothing matches, no error | ok |
| v-prop-live | edge [live-change, change-while-open] | `optionFilterProp` (api) | From the label to the value while a text filters | the other option matches | ok |
| v-keep | edge [live-change, rapid] | `autoClearSearchValue` (api) | Off, a pick, then on, a pick | the text stays, then goes | ok |
| v-keep-long | edge [long-text, paste] | `autoClearSearchValue` (api) | A long text that stays after the tags | the field grows by rows, the text scrolls | ok |
| v-count | edge [zero, negative, huge, wrong-value] | `maxTagCount` (api) | 0, -1, 1000000 and a word | only the rest; only the rest or all; all; no error | ok |
| v-count-live | edge [live-change, many-items, rapid] | `maxTagCount` (api) | From one row to a number and back | one row again | ok |
| v-rest | edge [empty, only-spaces, long-text, rtl] | `maxTagPlaceholder` (api) | Odd texts for the rest | a long one is cut inside the field | ok |
| v-rest-live | edge [live-change, long-text] | `maxTagPlaceholder` (api) | A long text in the one row, then none | one row; "+ 1 ..." | ok |
| v-length | edge [zero, negative, huge, emoji] | `maxTagTextLength` (api) | 0, -1, 1000000, and two of five emoji | only dots; the whole text or dots; whole; two emoji | ok |
| v-length-live | edge [live-change] | `maxTagTextLength` (api) | From 3 to none | the whole text | ok |
| v-max | edge [zero, negative, huge] | `maxCount` (api) | 0, -1 and 1000000 | every option is gray in the first two | ok |
| v-max-live | edge [live-change, change-while-open, paste] | `maxCount` (api) | A limit under the number of values | the values stay, the rest is gray | ok |
| v-tokens | edge [empty, only-spaces, paste] | `tokenSeparators` (api) | An empty separator and a space; "red  green" is pasted | two tags | ok |
| v-tokens-only | edge [wrong-value, rapid] | `tokenSeparators` (api) | Only separators | no tag, an empty field | ok |
| v-tag | edge [long-text] | `tagRender` (api) | A long tag | it stays inside the field | ok |
| v-tag-press | edge [rapid, double-click] | `tagRender` (api) | The button of a tag pressed twice | the tag is gone, no error (the second press may fall on the field and open the list) | ok |
| v-row | edge [long-text, many-items] | `optionRender` (api) | Long rows, one on two lines | the text is cut or wraps in the row | ok |
| v-row-live | edge [live-change, change-while-open] | `optionRender` (api) | What it draws changes while the list is open | the new texts | ok |
| v-label | edge [long-text, no-spaces] | `labelRender` (api) | A long text, with one value and in a tag | cut inside the field | ok |
| v-label-live | edge [live-change] | `labelRender` (api) | What it draws changes | the new text | ok |
| v-none | edge [empty, only-spaces, long-text, rtl] | `notFoundContent` (api) | Odd texts for an empty list | the long one wraps in the list | ok |
| v-none-live | edge [live-change, change-while-open] | `notFoundContent` (api) | It changes while the list is open | the new text | ok |
| v-open | edge [live-change, rapid] | `open` (api) | Turned many times by the page | open at the end | ok |
| v-open-disabled | edge [disabled-mix, no-items] | `open` (api) | Open and disabled; open and hidden | no list | ok |
| v-place | edge [wrong-value] | `placement` (api) | A placement that does not exist | under the field | ok |
| v-place-edge | edge [many-items, live-change] | `placement` (api) | At the right edge of the screen, wider than the field, above where there is no room | on the screen, under the field | ok |
| v-match | edge [zero, negative, huge] | `popupMatchSelectWidth` (api) | 0, -50 and 1000000 | as wide as the field, twice; as wide as the screen | ok |
| v-match-long | edge [long-item] | `popupMatchSelectWidth` (api) | As wide as its content, which is longer than the screen | the text is cut at the edge of the screen | ok |
| v-height | edge [zero, negative, huge] | `listHeight` (api) | 0, -10 and 1000000 with eighty options | the default height for the first two; the third is as high as its options, past the screen, because it was asked for | ok |
| v-height-live | edge [live-change, change-while-open] | `listHeight` (api) | Lower while the list is open | the list is lower at once | ok |
| v-container | edge [wrong-value] | `container` (api) | A function that gives nothing | the list is shown at the end of the page | ok |
| v-container-box | edge [many-items, long-item] | `container` (api) | A box that scrolls | the list is at the field; on a phone the screen moves a list that is wider than the box, and the box cuts it (specs/popup.md, known limitation) | ok |
| v-panel | edge [long-text, no-spaces] | `popupRender` (api) | A long line and an input under the list | the line wraps, the input takes the focus, the list stays | ok |
| v-panel-none | edge [wrong-value, empty] | `popupRender` (api) | It leaves the list out | its own text, no error | ok |
| v-first | edge [keyboard-only] | `defaultActiveFirstOption` (api) | Off: open by a press, Enter | nothing is highlighted, nothing is picked | ok |
| v-first-disabled | edge [disabled-mix] | `defaultActiveFirstOption` (api) | The first options are disabled | the first usable one is highlighted | ok |
| v-children | edge [no-items, live-change, change-while-open] | `children` (api) | No children, then two | an empty picture, then the options | ok |
| v-children-many | edge [many-items, long-item] | `children` (api) | Two hundred options as markup | the list scrolls | ok |
| v-class | edge [live-change, wrong-value] | `classNames` (api) | Classes and a part that does not exist, then none | nothing stays | ok |
| v-class-tags | edge [many-items] | `classNames` (api) | A class on the options of a long list | on each of them | ok |
| v-styles | edge [transparent, current-color] | `styles` (api) | A transparent arrow, an outline in the color of the text | both are drawn | ok |
| v-styles-live | edge [live-change, huge] | `styles` (api) | A list of 9999999 px, then none | on the screen in both | ok |
| g-label | edge [empty, only-spaces, long-text, rtl] | `label` (group) | Odd texts as the label | a long one is cut in the list | ok |
| g-label-number | edge [zero, negative, huge] | `label` (group) | Numbers as labels | each is drawn | ok |
| g-label-live | edge [live-change, change-while-open, no-items] | `label` (group) | It changes while the list is open; a group of no options | the new text | ok |
| g-class | edge [long-text, empty, rtl, only-spaces] | `class` (group) | An empty class, two classes, a long one | the classes are on the groups | ok |
| g-class-live | edge [live-change] | `class` (group) | It goes while the list is open | no class is left | ok |
| g-children | edge [no-items, live-change, change-while-open] | `children` (group) | A group without options, then with one | the option comes | ok |
| g-children-many | edge [many-items, long-item] | `children` (group) | A hundred options in a group | the list scrolls | ok |
| o-value | edge [empty, only-spaces, zero, long-text, rtl, negative, huge] | `value` (option) | Odd values without a label | every row can be picked | ok |
| o-value-empty | edge [empty, live-change] | `value` (option) | The option of an empty value is picked | its label is in the field, not the placeholder | ok |
| o-label | edge [empty, only-spaces, long-text, rtl, emoji] | `label` (option) | Odd labels | rows of one height; a long one is cut | ok |
| o-label-number | edge [zero, negative, huge] | `label` (option) | Numbers as labels, 0 is picked | each is drawn, 0 is in the field | ok |
| o-label-live | edge [live-change, no-spaces] | `label` (option) | The label of the picked option becomes a long word | cut in the field | ok |
| o-disabled | edge [live-change, change-while-open, disabled-mix] | `disabled` (option) | The highlighted option is turned off | gray, Enter does not pick it | ok |
| o-disabled-all | edge [keyboard-only, disabled-mix] | `disabled` (option) | Every option is disabled; the picked tag too | no cross on the tag; Backspace keeps it | ok |
| o-class | edge [empty, only-spaces, long-text, rtl] | `class` (option) | Odd classes | the good ones are on the option | ok |
| o-class-live | edge [live-change] | `class` (option) | It goes while the list is open | no class is left | ok |
| o-children | edge [long-text, no-spaces] | `children` (option) | A long content, the label is short | cut in the list; the label is in the field | ok |
| o-children-live | edge [live-change, change-while-open, emoji] | `children` (option) | The content changes while the list is open | the new content | ok |
| m-focus | typical | `focus` (method) | focus() from a button | the field has the focus, the list is closed | ok |
| m-focus-search | edge [rapid] | `focus` (method) | focus() five times, of a field that searches | the focus is in the text | ok |
| m-focus-disabled | edge [disabled-mix] | `focus` (method) | focus() of a disabled field | nothing happens, no error | ok |
| m-blur | typical | `blur` (method) | blur() with the list open | no focus, the list is closed | ok |
| m-blur-rapid | edge [rapid] | `blur` (method) | blur() after each of five | no focus, no error | ok |
| m-blur-other | edge [wrong-value] | `blur` (method) | blur() while another element has the focus | that one keeps it | ok |
| layout | edge [long-text, rtl] | `value` (api), `mode` (api) | In a crowded flex row, beside a button, in a compact block, in a line of text, in both directions | every field keeps to its place | ok |
| search-early | edge [rapid] | `search`, `showSearch` (api) | A name typed before the scripts of the page have come | "Ada" stays in the field, and the list opens with one person | ok | B8 (H2 F2 S2 R2) |
| popup-again | typical | `popup`, `listHeight` (api) | Pick the last but four of forty options, then open the list three times | the chosen option is in view and highlighted each time | ok | B4 (H2 F1 S2 R1) |
| multiple-highlight | middle | `multiple`, `mode` (api), `value` (api) | The highlight on one of two chosen options, by the keys | the highlighted one differs from the other chosen one, and both from the rest | ok | B4 (H2 F1 S2 R1) |
| basic-forced-list | edge [forced-colors, keyboard-only] | `basic`, `value` (api) | Pick Tashkent, open the list again in forced colors, Up | the text of the highlighted option is seen; the bar is on Tashkent alone | ok | B10 (H2 F3 S1 R1) |
| appearance-forced-disabled | edge [forced-colors, disabled-mix] | `appearance`, `disabled` (api) | The disabled field in forced colors | its border, text and arrow have the gray of the system | ok | C10 (H3 F3 S1 R1) |
| v-row-forced | edge [forced-colors] | `optionRender` (api) | Texts that the app colors, in the highlighted option | they have the color of the highlighted text and no background of their own | ok | C1 (H2 F3 S2 R1) |
| v-options-late | edge [change-while-open, live-change, keyboard-only] | `options` (api) | The options come while the list is open, then Enter | the first one is highlighted, then it is in the field | ok | A19 (H2 F2 S1 R1) |
| v-panel-back | edge [escape-midway, tab-back] | `popupRender` (api) | An input under the list has the focus: Escape; then again, and an option is picked | the list closes, the focus is in the field both times | ok | A19 (H2 F2 S1 R1) |
| v-panel-none-search | edge [no-items, wrong-value] | `popupRender` (api) | It leaves the list out, and a text that nothing matches is typed | the text of the app stays, no error | ok | B1 (H1 F3 S2 R1) |
| v-form-label | typical | `value` (api) | Press the label of a form item, then a button inside such a label | the focus is in the field, the list is closed; the button keeps the focus | ok | C4 (H3 F1 S2 R1) |
| v-size-mix | edge [one-item] | `size` (api) | A tag beside a prefix and a suffix, in the three sizes and both modes | each field has the height of its size | ok | D1 (H3 F2 S2 R1) |
| v-match-pick | edge [long-item] | `popupMatchSelectWidth` (api) | The longest option is picked in a narrow field whose list is wider, with one value and with tags | the list keeps its width | ok | D1 (H3 F2 S2 R1) |
| v-options-null | edge [wrong-value, no-items] | `options` (api) | null for the options and for every prop that data fills later; null inside an option | an empty list; then fields as without these props, the second option can be picked | ok | A10 (H1 F2 S2 R1) |
| v-max-null | edge [wrong-value] | `maxCount` (api) | null as the limit | no limit: two options are picked | ok | B7 (H2 F2 S2 R1) |
| v-mode-case | edge [rapid, keyboard-only] | `mode` (api) | In tags: "beta" where the list has "Beta", then where it has both; Enter | the tag "Beta"; then the tag "beta" | ok | A7 (H1 F2 S1 R1) |
| v-value-places | edge [long-text] | `value` (api) | A long value and a long placeholder in places that grow with their content: beside a label and in a column of a grid | the text is cut, the page does not scroll sideways | ok | B7 (H2 F2 S2 R1) |
| v-value-filters | edge [one-item] | `value` (api) | A value of a usual length in a row with an Input | the value is whole | ok | B4 (H2 F1 S2 R1) |
| multiple-low | edge [many-items, keyboard-only] | `multiple`, `options` (api) | The list of languages on a screen 375 px high: Page Down, then Page Up | the list is on the screen, not under 120 px; the last and the first option come into view | ok | B7 (H2 F2 S2 R1) |
| multiple-turn | edge [change-while-open, many-items] | `multiple`, `options` (api) | The screen gets 375 px high while the list is open on its last option | the list gets lower, the highlighted option stays in view | ok | B8 (H2 F2 S2 R2) |
| v-value-auto | edge [long-item] | `value` (api) | Fields of `width: auto`: a short value, a middle one, tags of seven lengths | each is as wide as its text, in one row | ok | D2 (H3 F2 S2 R2) |

<!-- three-views runs: basic-1=c6a73fedc79f basic-2=d6005e946e6e basic-3=995f01643160 basic-4=9705b5802b80 basic-5=83a43dc5537a basic-6=546c7e6b1795 basic-7=b3acfc424140 search-1=40f7a9338fd6 search-2=576656a546ee search-3=2bc942fe3949 search-4=66e44bc32904 search-5=f32137ffc78c search-6=f24026b1bfdb search-7=20e638108680 multiple-1=c9812a48a2a6 multiple-2=aa1e42f69833 multiple-3=a42b098c1709 multiple-4=ea5ad7998e46 multiple-5=d6dc75aef04b multiple-6=b973e8b068e0 multiple-7=b970da9088b3 tags-1=b7ea391ba6d1 tags-2=6cd1469d656d tags-3=38c7b940de39 tags-4=5f8f8d87680f tags-5=5bfa994e6b9b tags-6=42c466cad5b9 tags-7=7ecc99fa5600 appearance-1=d15591ede565 appearance-2=c2a683707355 appearance-3=a9bac397761a appearance-4=445ef5ce5079 appearance-5=1a7e7360b5a7 appearance-6=91cf2842eff1 appearance-7=9d79e782ed9b groups-1=053168a29cc5 groups-2=6a9f5e48f93e groups-3=ae98a11af61a groups-4=cd9aaad4fbff groups-5=e81ce9df0bcd groups-6=bd14dabd86f2 groups-7=f9326c5f8678 custom-1=9dccac2af4c3 custom-2=e15a0edb2c20 custom-3=fc33ceddc406 custom-4=96c075994803 custom-5=50f195574aa4 custom-6=aa3ac7a8b8cf custom-7=8995ca8a653c popup-1=5443ca98f751 popup-2=cb65ee8228bf popup-3=7474b8f00be6 popup-4=833ea42cb469 popup-5=7a55db00beda popup-6=a925f44c5fae popup-7=74cc7c192aac control-1=8d59e87e8c0b control-2=ca889b3f461c control-3=7e2830a37053 control-4=c5a38c7037a5 control-5=5427a78e4a02 control-6=1dec86aa4d0d control-7=e57bf6fdf370 labels-1=e65b12585256 labels-2=5c213a72f5d6 labels-3=80af0c098df7 labels-4=3753b65352c6 labels-5=3ecef5a2c3e1 labels-6=e18aaca5184f labels-7=e3a6db3a8f36 semantic-1=fe30f76d6267 semantic-2=b21e98274107 semantic-3=11a25c879d5b semantic-4=b6b2541efafd semantic-5=7582bf4034c0 semantic-6=b0c16b96cf14 semantic-7=0fe9151c2c6c children-1=c568725d5cf2 children-2=48a7052fd99e children-3=10e9faf13571 children-4=4dfb8d6ed050 children-5=9fb993591b33 children-6=a5202ed5d7b8 children-7=273cddf09f4e responsive-1=1eff043b65e7 responsive-2=1a2570fdfb05 responsive-3=2c5fe4e40d66 responsive-4=6b11b54a31ab responsive-5=93725fa2eea4 responsive-6=433cb8f51e13 responsive-7=7d864050f6e9 basic-pick=31b7638a0a45 basic-disabled=d3f22b4bf988 search-type=7fb6e2bd9ece search-none=65e8964d993d search-remote=ae0d8bc4f109 multiple-pick=caece034e98d multiple-back=ffde440d606c multiple-limit=40d284465650 multiple-clear=aa0868d322f3 tags-type=bbeb03a32837 tags-long=d685010f461f groups-search=87962ab70d55 custom-press=61a38ceeb0fd popup-places=98c608fba723 popup-scroll=44e1d9c0aa5c popup-button=e3cf1445255c control-locked=c95fc120fbbb labels-press=12694e4f17cf children-insert=339973ff63d6 responsive-type=7bd1891d7dd0 status-focus=1128b881e9be v-value=ccae7cb739dc v-value-live=a6f6b80949e1 v-mode=7304afe34660 v-options=adad101530b8 v-options-odd=387b7cb135ee v-names=7a8990679455 v-names-live=07c75b2676d0 v-placeholder=59f2ea4b681e v-placeholder-live=bba72b9b9f3f v-disabled=4da072a6b884 v-disabled-tags=062e769fe9b4 v-loading=06271646dc1c v-loading-mix=179d602687b3 v-size=3002e9ec56f1 v-size-tags=2fbb7d08d47f v-size-letters=48a3d4f2c337 v-size-row=1fbc02340286 v-variant=d0d4f26e56d6 v-variant-mix=13714478c01e v-status=267e6e63ac1b v-status-focus=306ec177a574 v-prefix=445341e7ab7c v-prefix-live=acae79c25bf9 v-suffix=8e99a22c75f7 v-suffix-live=ea004edb37a1 v-clear=b492d6311a06 v-clear-open=af4f74965b98 v-remove=963e73791ed5 v-remove-live=9bd0a1a2264f v-mark=1da7e63de9bb v-mark-live=640303e2214f v-wait=5948b62235e7 v-wait-live=6162273e47d4 v-search=b4c5f0b7c249 v-search-off=e13dba17b58f v-text=1ee4f8dc54bf v-text-live=bf6ca64d9c4a v-filter=64ad448331a0 v-filter-live=e1c8aeaacbb2 v-sort=e0cdd8544c49 v-sort-odd=ed2d0506df3d v-prop=915c66f6f753 v-prop-live=99b95c191dad v-keep=bf2a9d8d1c0c v-keep-long=608cdbf1aeae v-count=75b791a5e81d v-count-live=e64533893003 v-rest=c0cf52b022d8 v-rest-live=c92370dbda50 v-length=293418467857 v-length-live=18eb562792a6 v-max=35d8e9da76e8 v-max-live=1707d7e3ed5c v-tokens=17ba699a32d1 v-tokens-only=4d0dfc99ecef v-tag=b200ad1eacd3 v-tag-press=e41468ac17a0 v-row=e1893f9c01fa v-row-live=94f3fddfbe32 v-label=603e0a2952b6 v-label-live=74b546e36624 v-none=cc8320f9af21 v-none-live=ca8111a4a281 v-open=c0188e2cc54f v-open-disabled=f22c7e1bb772 v-place=4c21ea00d61e v-place-edge=f3db648df223 v-match=4b83f97698d2 v-match-long=c5eac5bee3a3 v-height=fd91851cc4e7 v-height-live=54ec6139b466 v-container=cac0179c6faa v-container-box=161c47a12a03 v-panel=1e327065bbc0 v-panel-none=81dc1b178705 v-first=1fd8e5b03be5 v-first-disabled=50dcd56bcda3 v-children=771f104e8bb3 v-children-many=63262cdcc5cf v-class=046500ee19fd v-class-tags=614bbde7c355 v-styles=7eb209671468 v-styles-live=7863dab8efa8 g-label=3530a4f3ce30 g-label-number=25baa7633c88 g-label-live=f5ead7508131 g-class=9348ab5ee313 g-class-live=2240290ce75b g-children=294ab5a25a63 g-children-many=7a4d401a3dc3 o-value=ca13dc5ba3ba o-value-empty=001696ad80d6 o-label=96f11d90628e o-label-number=9a7b34d2336e o-label-live=3bc40bce8147 o-disabled=a9899496af1c o-disabled-all=bc86b62b5521 o-class=4985ea5219f5 o-class-live=f1f7fd12cf57 o-children=30f0460ffa0e o-children-live=0316f2663e42 m-focus=7964913899f5 m-focus-search=ac52f1f298c6 m-focus-disabled=0afc39aad407 m-blur=15ffddbd4e14 m-blur-rapid=85e5cb9fce4c m-blur-other=32c3c4f500f9 layout=72f4eda12288 search-early=397fcee64f1c popup-again=8f5ecedfd1a2 multiple-highlight=2aa32d55e668 basic-forced-list=357f76e0c814 appearance-forced-disabled=9663a95760fa v-row-forced=e43c984a269b v-options-late=c075821cae73 v-panel-back=1bc5f7d3689d v-panel-none-search=631e9ff58ab0 v-form-label=3087676b842a v-size-mix=90f658724dc9 v-match-pick=31ed26cd7c40 v-options-null=95b5fa5f60b9 v-max-null=516bbc92bb32 v-mode-case=7505c9079de8 v-value-places=0065b8e8e42d v-value-filters=f92b0871a743 multiple-low=2c7dc6490a9a multiple-turn=4773d9e5c19f v-value-auto=971b86eb62bb -->
