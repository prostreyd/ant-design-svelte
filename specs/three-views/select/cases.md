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
| search-early | edge [rapid] | `search`, `showSearch` (api) | A name typed before the scripts of the page have come | "Ada" stays in the field, and the list opens with one person | ok | B5 (H2 F2 S2 R2) |
| popup-again | typical | `popup`, `listHeight` (api) | Pick the last but four of forty options, then open the list three times | the chosen option is in view and highlighted each time | ok | B1 (H2 F1 S2 R1) |
| multiple-highlight | middle | `multiple`, `mode` (api), `value` (api) | The highlight on one of two chosen options, by the keys | the highlighted one differs from the other chosen one, and both from the rest | ok | B1 (H2 F1 S2 R1) |
| basic-forced-list | edge [forced-colors, keyboard-only] | `basic`, `value` (api) | Pick Tashkent, open the list again in forced colors, Up | the text of the highlighted option is seen; the bar is on Tashkent alone | ok | B7 (H2 F3 S1 R1) |
| appearance-forced-disabled | edge [forced-colors, disabled-mix] | `appearance`, `disabled` (api) | The disabled field in forced colors | its border, text and arrow have the gray of the system | ok | C10 (H3 F3 S1 R1) |
| v-row-forced | edge [forced-colors] | `optionRender` (api) | Texts that the app colors, in the highlighted option | they have the color of the highlighted text and no background of their own | ok | C1 (H2 F3 S2 R1) |
| v-options-late | edge [change-while-open, live-change, keyboard-only] | `options` (api) | The options come while the list is open, then Enter | the first one is highlighted, then it is in the field | ok | A22 (H2 F2 S1 R1) |
| v-panel-back | edge [escape-midway, tab-back] | `popupRender` (api) | An input under the list has the focus: Escape; then again, and an option is picked | the list closes, the focus is in the field both times | ok | A22 (H2 F2 S1 R1) |
| v-panel-none-search | edge [no-items, wrong-value] | `popupRender` (api) | It leaves the list out, and a text that nothing matches is typed | the text of the app stays, no error | ok | A16 (H1 F3 S2 R1) |
| v-form-label | typical | `value` (api) | Press the label of a form item, then a button inside such a label | the focus is in the field, the list is closed; the button keeps the focus | ok | C4 (H3 F1 S2 R1) |
| v-size-mix | edge [one-item] | `size` (api) | A tag beside a prefix and a suffix, in the three sizes and both modes | each field has the height of its size | ok | D1 (H3 F2 S2 R1) |
| v-match-pick | edge [long-item] | `popupMatchSelectWidth` (api) | The longest option is picked in a narrow field whose list is wider, with one value and with tags | the list keeps its width | ok | D1 (H3 F2 S2 R1) |
| v-options-null | edge [wrong-value, no-items] | `options` (api) | null for the options and for every prop that data fills later; null inside an option | an empty list; then fields as without these props, the second option can be picked | ok | A10 (H1 F2 S2 R1) |
| v-max-null | edge [wrong-value] | `maxCount` (api) | null as the limit | no limit: two options are picked | ok | B4 (H2 F2 S2 R1) |
| v-mode-case | edge [rapid, keyboard-only] | `mode` (api) | In tags: "beta" where the list has "Beta", then where it has both; Enter | the tag "Beta"; then the tag "beta" | ok | A7 (H1 F2 S1 R1) |
| v-value-places | edge [long-text] | `value` (api) | A long value and a long placeholder in places that grow with their content: beside a label and in a column of a grid | the text is cut, the page does not scroll sideways | ok | B4 (H2 F2 S2 R1) |
| v-value-filters | edge [one-item] | `value` (api) | A value of a usual length in a row with an Input | the value is whole | ok | B1 (H2 F1 S2 R1) |
| multiple-low | edge [many-items, keyboard-only] | `multiple`, `options` (api) | The list of languages on a screen 375 px high: Page Down, then Page Up | the list is on the screen, not under 120 px; the last and the first option come into view | ok | B4 (H2 F2 S2 R1) |
| multiple-turn | edge [change-while-open, many-items] | `multiple`, `options` (api) | The screen gets 375 px high while the list is open on its last option | the list gets lower, the highlighted option stays in view | ok | B5 (H2 F2 S2 R2) |
| v-value-auto | edge [long-item] | `value` (api) | Fields of `width: auto`: a short value, a middle one, tags of seven lengths | each is as wide as its text, in one row | ok | D2 (H3 F2 S2 R2) |
| s-row | middle | `value` (api), `placeholder` (api) | In a `SpaceCompact` that is not a block: beside a TimePicker, beside a DatePicker, beside an Input, and an empty one with a placeholder beside a TimePicker | the value, the placeholder and the time are seen whole, the row beside the Input is no wider than its place | ok | B4 (H2 F2 S2 R1) |
| v-status-item | edge [empty, live-change] | `status` (api) | In an item with an error: no status, `status=""` and a warning; then the error goes | red, plain, yellow; then plain, plain, yellow | ok | A19 (H2 F1 S1 R1) |

<!-- three-views runs: basic-1=85aa088da284 basic-2=27e8f13964a0 basic-3=cb4ea6a74af0 basic-4=ee0fc7c77a3a basic-5=e3436b1a6873 basic-6=51ed1f0231d2 basic-7=4f124b087074 search-1=2e114b32d43d search-2=4de8a0adfa7d search-3=0c50c9215a32 search-4=5d4bea8c3a65 search-5=ab56b2ff6a74 search-6=fc2bc6171ec8 search-7=e1d693c41942 multiple-1=23ff10669022 multiple-2=9b4e07fbc651 multiple-3=7e6633c9e425 multiple-4=cedcc42f355c multiple-5=57251b9f63b5 multiple-6=ae0ea7168d8c multiple-7=303095eabedc tags-1=714e08b597c4 tags-2=fabab5ed25ce tags-3=402a71a3f9cc tags-4=1c61983eee23 tags-5=eb56233d5493 tags-6=e2b53204fba1 tags-7=42d69d2b4b26 appearance-1=1c4d6ab8d98c appearance-2=21fb516cd6e4 appearance-3=249b0a6e1b9c appearance-4=28db33c8d981 appearance-5=e2d1b4cc0c1e appearance-6=0ddac3ece8f3 appearance-7=49e8cea6a350 groups-1=de1cb1dc7012 groups-2=312372a0fbbf groups-3=b0105736eaa9 groups-4=a78431e1522c groups-5=fea68040a0a4 groups-6=6079b10a5d75 groups-7=366a489aa083 custom-1=87ba72df26e8 custom-2=ad33b7a59e13 custom-3=06095d737021 custom-4=65b5e9875d0b custom-5=4c712b12965d custom-6=7fb6263b08a7 custom-7=0d56250b31a6 popup-1=ed38c5bea720 popup-2=ae7121ae200a popup-3=69738dc28909 popup-4=9a34566e57e8 popup-5=13dccec3a72b popup-6=62d3cd96eaa3 popup-7=8068da0a561c control-1=cc89b2dc7ee0 control-2=b20fd6465e73 control-3=32a6c1514532 control-4=5b944a47269c control-5=631f44043bdc control-6=28c13bbd9ece control-7=97dd22020412 labels-1=9764902f98f7 labels-2=e695bc29af89 labels-3=b7b7b2262045 labels-4=c80f658019d1 labels-5=837b44263723 labels-6=1948aa8e556b labels-7=bcba96d02359 semantic-1=0fd1b48142da semantic-2=cf25af3971b3 semantic-3=a7036b88ca6a semantic-4=ba0d81b7adb1 semantic-5=52743c805391 semantic-6=295b80d57e0f semantic-7=d5a71e69cfaf children-1=c9380c904f90 children-2=6c97b3615a0b children-3=fe03fd324e48 children-4=98c2ee1e32af children-5=f032716b08b4 children-6=09931412b41f children-7=fde145f8bf0b responsive-1=2f877a08fa99 responsive-2=b923c90aefbd responsive-3=50641364c516 responsive-4=56243bc1db9c responsive-5=175343975309 responsive-6=24c6f222a7f2 responsive-7=553eb6ffc3d4 basic-pick=27619d688f7c basic-disabled=6d995b8ab7ac search-type=d4e86c8055d7 search-none=4520ea6c485b search-remote=d1dd71d02f89 multiple-pick=07836573d24f multiple-back=fefc24b8564a multiple-limit=bcc6d53ba924 multiple-clear=c52dfa4ad1cd tags-type=3d964a22806d tags-long=5ad8c22bdaf8 groups-search=96032cccf8e7 custom-press=c9ce18962624 popup-places=3242f6a3b1b8 popup-scroll=082bb76b8170 popup-button=877081dd559c control-locked=ab17db8150be labels-press=4d0cabbb31b4 children-insert=c0dffb25e39b responsive-type=8d03dbf644b5 status-focus=610acc32efed v-value=6db6748ad3a4 v-value-live=3f255bc08370 v-mode=1a216445cc15 v-options=f7a2b0b10e51 v-options-odd=8ea9ea2b9dec v-names=7c58a611041a v-names-live=d67b1798a80d v-placeholder=cceb8c5751fa v-placeholder-live=88bc76329bfb v-disabled=5eeaa8fa363e v-disabled-tags=36e8f904a0dd v-loading=4ff5487302b2 v-loading-mix=bfbaec154b2e v-size=98b23d8248b8 v-size-tags=6f7de1403d0f v-size-letters=d133e7c38fd4 v-size-row=22e129c16bda v-variant=3a800c71e841 v-variant-mix=57590f6af5ee v-status=c5ea1042eaba v-status-focus=0774af441d90 v-prefix=2afadf683287 v-prefix-live=af8df355927d v-suffix=9c945c6501fb v-suffix-live=4381f617fbe6 v-clear=121e365b589a v-clear-open=4632dec28456 v-remove=37ed4d2ab2c8 v-remove-live=a208171f1d84 v-mark=d5c256922953 v-mark-live=411014810617 v-wait=c1325c3f79fa v-wait-live=fbb20d948f0c v-search=6d3fe6989605 v-search-off=f766cc2cff08 v-text=bb725508d88f v-text-live=f6ccfaf46495 v-filter=795421061784 v-filter-live=5b5c6b7b629d v-sort=6c6017b8c568 v-sort-odd=4c7ab066b1c6 v-prop=d9726324a66a v-prop-live=127b6c94f863 v-keep=7e2634d50c2e v-keep-long=25a6ea68ebde v-count=3147aba8eb21 v-count-live=cf854cd1a806 v-rest=a95bf13e1988 v-rest-live=c3893ed00447 v-length=35f7479b9dc6 v-length-live=add231651d14 v-max=951d9601d5a9 v-max-live=b116a0397cc1 v-tokens=4aecc17ceed4 v-tokens-only=64ec94967758 v-tag=2d98abe70a1e v-tag-press=dd8f88bf88d1 v-row=a750a4151e82 v-row-live=16ea0edc40e6 v-label=f7b96928aced v-label-live=e2b9951d144e v-none=ecfbf4b11f03 v-none-live=a291d8e8961a v-open=62a8d62304a2 v-open-disabled=70347e302ae7 v-place=47e87ec0102a v-place-edge=b08767978a6e v-match=8c81264c91d6 v-match-long=46bf49cfc448 v-height=74b56713e1bf v-height-live=febcd6a2dd99 v-container=4fa5d3fb71f1 v-container-box=843964826402 v-panel=44a54dbcef77 v-panel-none=c9b3d3a89889 v-first=3d43668122eb v-first-disabled=40638c079ae4 v-children=11c569e26686 v-children-many=8f8ec121e9e0 v-class=61525d4825ca v-class-tags=bf72d0dc2bc5 v-styles=b75d03018985 v-styles-live=12384b193a81 g-label=664113257469 g-label-number=32755ce2d1dd g-label-live=8746080717b6 g-class=2f4fb8d1bf2d g-class-live=13ff1818c572 g-children=d71a204eeba2 g-children-many=c2cc4b28a7bc o-value=409333eb4ebe o-value-empty=6e9ebe0def57 o-label=54efd25c11f8 o-label-number=fdfc87871e71 o-label-live=c9b112b6f2f2 o-disabled=2888038a794c o-disabled-all=fc229423423c o-class=d7fa78b2599c o-class-live=e8e67b3cb0c8 o-children=7ebe6f3da7e4 o-children-live=6d07f9fcc75f m-focus=79366f434bfc m-focus-search=b593901a850b m-focus-disabled=a2bf28fbbbb0 m-blur=242f343596f2 m-blur-rapid=a80c1894231c m-blur-other=15dea4b98c5d layout=ca6bfa10f94a search-early=29db9f79d227 popup-again=2f9636ac1453 multiple-highlight=60c467481d59 basic-forced-list=0ea641da726e appearance-forced-disabled=3b08e7e67f9f v-row-forced=8c2cb16d6090 v-options-late=29b313155a63 v-panel-back=437976ecad4b v-panel-none-search=a0df7a5e86f7 v-form-label=f28e2947bdad v-size-mix=6c2e990622e9 v-match-pick=1f40a55fc197 v-options-null=13242207881b v-max-null=dbaaa33b0b8b v-mode-case=f98ec70fb53b v-value-places=372237db0637 v-value-filters=99719d87be04 multiple-low=be3052e99509 multiple-turn=b52b86eb1672 v-value-auto=444d3a3e5a92 s-row=1073e2b2e52d v-status-item=588f6d3bebb5 -->
