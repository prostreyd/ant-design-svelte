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
| search-early | edge [rapid] | `search`, `showSearch` (api) | A name typed before the scripts of the page have come (H2 F2 S2 R2) | "Ada" stays in the field, and the list opens with one person | ok | B1 |
| popup-again | typical | `popup`, `listHeight` (api) | Pick the last but four of forty options, then open the list three times (H2 F1 S2 R1) | the chosen option is in view and highlighted each time | ok | B1 |
| multiple-highlight | middle | `multiple`, `mode` (api), `value` (api) | The highlight on one of two chosen options, by the keys (H2 F1 S2 R1) | the highlighted one differs from the other chosen one, and both from the rest | ok | B1 |
| basic-forced-list | edge [forced-colors, keyboard-only] | `basic`, `value` (api) | Pick Tashkent, open the list again in forced colors, Up (H2 F3 S1 R1) | the text of the highlighted option is seen; the bar is on Tashkent alone | ok | B1 |
| appearance-forced-disabled | edge [forced-colors, disabled-mix] | `appearance`, `disabled` (api) | The disabled field in forced colors (H3 F3 S1 R1) | its border, text and arrow have the gray of the system | ok | C1 |
| v-row-forced | edge [forced-colors] | `optionRender` (api) | Texts that the app colors, in the highlighted option (H2 F3 S2 R1) | they have the color of the highlighted text and no background of their own | ok | C1 |
| v-options-late | edge [change-while-open, live-change, keyboard-only] | `options` (api) | The options come while the list is open, then Enter (H2 F2 S1 R1) | the first one is highlighted, then it is in the field | ok | A1 |
| v-panel-back | edge [escape-midway, tab-back] | `popupRender` (api) | An input under the list has the focus: Escape; then again, and an option is picked (H2 F2 S1 R1) | the list closes, the focus is in the field both times | ok | A1 |
| v-panel-none-search | edge [no-items, wrong-value] | `popupRender` (api) | It leaves the list out, and a text that nothing matches is typed (H1 F3 S2 R1) | the text of the app stays, no error | ok | B1 |
| v-form-label | typical | `value` (api) | Press the label of a form item, then a button inside such a label (H3 F1 S2 R1) | the focus is in the field, the list is closed; the button keeps the focus | ok | C1 |
| v-size-mix | edge [one-item] | `size` (api) | A tag beside a prefix and a suffix, in the three sizes and both modes (H3 F2 S2 R1) | each field has the height of its size | ok | D1 |
| v-match-pick | edge [long-item] | `popupMatchSelectWidth` (api) | The longest option is picked in a narrow field whose list is wider, with one value and with tags (H3 F2 S2 R1) | the list keeps its width | ok | D1 |
| v-options-null | edge [wrong-value, no-items] | `options` (api) | null for the options and for every prop that data fills later; null inside an option (H1 F2 S2 R1) | an empty list; then fields as without these props, the second option can be picked | ok | A1 |
| v-max-null | edge [wrong-value] | `maxCount` (api) | null as the limit (H2 F2 S2 R1) | no limit: two options are picked | ok | B1 |
| v-mode-case | edge [rapid, keyboard-only] | `mode` (api) | In tags: "beta" where the list has "Beta", then where it has both; Enter (H1 F2 S1 R1) | the tag "Beta"; then the tag "beta" | ok | A1 |
| v-value-places | edge [long-text] | `value` (api) | A long value and a long placeholder in places that grow with their content: beside a label and in a column of a grid (H2 F2 S2 R1) | the text is cut, the page does not scroll sideways | ok | B1 |
| v-value-filters | edge [one-item] | `value` (api) | A value of a usual length in a row with an Input (H2 F1 S2 R1) | the value is whole | ok | B1 |
| multiple-low | edge [many-items, keyboard-only] | `multiple`, `options` (api) | The list of languages on a screen 375 px high: Page Down, then Page Up (H2 F2 S2 R1) | the list is on the screen, not under 120 px; the last and the first option come into view | ok | B1 |
| multiple-turn | edge [change-while-open, many-items] | `multiple`, `options` (api) | The screen gets 375 px high while the list is open on its last option (H2 F2 S2 R2) | the list gets lower, the highlighted option stays in view | ok | B1 |
| v-value-auto | edge [long-item] | `value` (api) | Fields of `width: auto`: a short value, a middle one, tags of seven lengths (H3 F2 S2 R2) | each is as wide as its text, in one row | ok | D1 |

<!-- three-views runs: basic-1=e039c88f0265 basic-2=f179a36dedc2 basic-3=d62a8d0a7188 basic-4=3fad4ae77e2e basic-5=76b4519e909e basic-6=67ed196b1366 basic-7=f0279a9ee491 search-1=ee684b08abf3 search-2=5039132610c4 search-3=4feae2de9717 search-4=79503fbb6c24 search-5=8fd8ce78b388 search-6=c9642275bc56 search-7=b07e85a641e4 multiple-1=1a683a97bf43 multiple-2=0806276c5d81 multiple-3=d83bb750b34e multiple-4=f894ea78de2f multiple-5=0bcf129cd529 multiple-6=8f4f6e51e44b multiple-7=8bca233a3397 tags-1=d0f2e18cc21f tags-2=078def8e6f46 tags-3=7b4b2372c236 tags-4=532701e2ba97 tags-5=b0e549b61624 tags-6=be9af4f0a0a3 tags-7=3848fd24662d appearance-1=8e98d0a8b689 appearance-2=3f5280219272 appearance-3=376484b77885 appearance-4=1ae4d8db8bb7 appearance-5=7c50d9cb095c appearance-6=bbc46c9a79a8 appearance-7=680657bb40e9 groups-1=80ca84d2267c groups-2=5c741156d363 groups-3=dd5373265440 groups-4=68f13ec889b7 groups-5=fd729b77fe28 groups-6=205855afeec5 groups-7=30300b16676f custom-1=b0cc6a152411 custom-2=2ee825d3fba7 custom-3=118ba361d88d custom-4=abbc3875cf24 custom-5=2b967fa6e73b custom-6=9fc41a25e97b custom-7=a34d50551c51 popup-1=d64f7024bba7 popup-2=77f2bede906a popup-3=75f8a7f181fc popup-4=b5a3786f775e popup-5=a80d059c8143 popup-6=7d1c06d98483 popup-7=3523dda90a45 control-1=ab7f44250a4f control-2=49a05e1afa8e control-3=611873781719 control-4=62f7c75fff65 control-5=0743c259711a control-6=6916fc6c5ec7 control-7=3dcd99c1f2a4 labels-1=ba1bc64e6c4d labels-2=2d39ebb99387 labels-3=4698b7a0c32f labels-4=eb20fde5e2b5 labels-5=01c64dc1bd1c labels-6=85b190d50a14 labels-7=90378f550d25 semantic-1=80d81ae160f8 semantic-2=ed39fe51666c semantic-3=b11ad448ffde semantic-4=3c01dba431f0 semantic-5=bba10a02b688 semantic-6=d193655f9044 semantic-7=816045d97109 children-1=c941dac013e8 children-2=c80c03903d17 children-3=803dea957e1c children-4=c583ea451036 children-5=c0f4c9b0e067 children-6=38e8008f6422 children-7=c53f25e575e5 responsive-1=5f085e001c21 responsive-2=a3ecff121056 responsive-3=123ce3c6159c responsive-4=ea0aa275e23f responsive-5=903cd6059539 responsive-6=ea2c6c32bbf3 responsive-7=b3ebe33e7ef7 basic-pick=5b042f4bfa99 basic-disabled=65adb5cbb3c3 search-type=4957e06ed480 search-none=0fd840098097 search-remote=7dedf00744d7 multiple-pick=ab5f7bf19205 multiple-back=2faaf3a86e35 multiple-limit=89b8ddc1e9ad multiple-clear=da4376cf8dd1 tags-type=3483d9da14b6 tags-long=d14cef9741c1 groups-search=4c5b84e073f6 custom-press=b42831572f18 popup-places=a7a509d984fd popup-scroll=8d8410761f47 popup-button=2703fedeed7d control-locked=9496f5d31d22 labels-press=b34aa1b88bd1 children-insert=3e2bc3146300 responsive-type=c548ed27a060 status-focus=c80b0a9ace77 v-value=2d74d1186338 v-value-live=cf33581551be v-mode=f41470c2e42b v-options=50a759886ea3 v-options-odd=5a65654ddb56 v-names=c4d87291bcfd v-names-live=f128c23a8ccc v-placeholder=230db84dff79 v-placeholder-live=b02753e11c90 v-disabled=889e928a953c v-disabled-tags=1add1c6f29bc v-loading=c1959d506cdb v-loading-mix=051cf7675e6e v-size=95d5e1ba2062 v-size-tags=9cce25dca949 v-size-letters=2443a128e2c1 v-size-row=3af0696aba09 v-variant=dc401f17bf28 v-variant-mix=4af73e54c785 v-status=d716bfb28f3c v-status-focus=ff4293376fd1 v-prefix=a7dae645642b v-prefix-live=7c8a52b2288a v-suffix=d79cd26ce644 v-suffix-live=390e657e4f31 v-clear=290d25909eeb v-clear-open=79e17d6e88c8 v-remove=d2bbc9d477e2 v-remove-live=38011cc6f700 v-mark=c1d24fdb1b77 v-mark-live=ad9886ee3f6b v-wait=5bf3e0bec0bd v-wait-live=4bb2d47f67ac v-search=172de4e293e7 v-search-off=916a57a0d763 v-text=2bd9fc8e02e7 v-text-live=80bed8f18c78 v-filter=041492992893 v-filter-live=a1cfc8ae62c2 v-sort=4eeaa7f6b454 v-sort-odd=fd4e2fd50eec v-prop=1dd08e55a055 v-prop-live=2548d087c1f4 v-keep=d0ab91813fd4 v-keep-long=809286737703 v-count=82c5842b3e0b v-count-live=cfaefac508b8 v-rest=9d6488137767 v-rest-live=86c629d5b419 v-length=b34fe4c0098d v-length-live=e95340ed6e0b v-max=a6091c5b77e9 v-max-live=5cfbec4626f6 v-tokens=7d1204f30c26 v-tokens-only=f95b7d0e1385 v-tag=8d32278ee2d7 v-tag-press=096725220e2c v-row=282cafb5cbcd v-row-live=fe9416d0ea12 v-label=bc7b6e66548f v-label-live=b693e363d506 v-none=e53d08fe002d v-none-live=5ba46866cd16 v-open=ba7dcc846175 v-open-disabled=309c9aaecc5d v-place=a8e43326b8e1 v-place-edge=2862cb2a0645 v-match=7a56265d07b8 v-match-long=8b57761936d9 v-height=026221c98bb7 v-height-live=b9fd970664d2 v-container=0b5975ca2088 v-container-box=f0f299f8aefc v-panel=46b810759789 v-panel-none=2c8661b671c2 v-first=d39159a05152 v-first-disabled=4bd7d6a43275 v-children=171a3b62ef0f v-children-many=990fd562ed93 v-class=03b294d4b9f3 v-class-tags=9ccb169415ce v-styles=73357efb8728 v-styles-live=dc467739ced8 g-label=eb89052981bf g-label-number=db842d49ca90 g-label-live=7d6aa9cae4a5 g-class=6a224083eb0d g-class-live=a61586deb665 g-children=0486903c4094 g-children-many=8c27b99f9323 o-value=4d248a7d4840 o-value-empty=1e05d7b40fb9 o-label=6687d8fbdcb6 o-label-number=6cfc43b30289 o-label-live=96cdc2bc8ccd o-disabled=08d67b76d5b3 o-disabled-all=dd0abbdfc177 o-class=24c40fc896ac o-class-live=e66a8ed7b032 o-children=eb562e9dd3ed o-children-live=fdf37e7dbd71 m-focus=7c8e3a23db73 m-focus-search=14828c599180 m-focus-disabled=ba117dfc477e m-blur=d502c099025d m-blur-rapid=d4894ba2a5b4 m-blur-other=d36526c2ec72 layout=9a335d6abd02 search-early=6ff6ef6f2ba3 popup-again=afd4a4904c5e multiple-highlight=4d924c6228a0 basic-forced-list=bded90c4512a appearance-forced-disabled=3fb7da349284 v-row-forced=bc787b11ecca v-options-late=65998bd896b2 v-panel-back=28f818ee2656 v-panel-none-search=27b4b42bb66d v-form-label=6d2271b62c3d v-size-mix=dd1e663a891f v-match-pick=f50b87509ca2 v-options-null=bf4aeedd1cad v-max-null=c4c76517666c v-mode-case=4754fd5a6cc5 v-value-places=a0e64b6628e2 v-value-filters=fc74f8905ce0 multiple-low=4c578e789ec3 multiple-turn=ac5974f556eb v-value-auto=00b73221f9a6 -->
