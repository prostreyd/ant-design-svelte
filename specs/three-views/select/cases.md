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

<!-- three-views runs: basic-1=b1e6314bd9a7 basic-2=58d9e3d2f931 basic-3=1b217fef1d9f basic-4=a42a3afe0277 basic-5=35dde3fe17b8 basic-6=c09ad0f6b021 basic-7=26161465a862 search-1=a3c247b17b5f search-2=7440770e59f8 search-3=1097c5f67d06 search-4=fa5830915679 search-5=e141a778e4be search-6=ce093b7cf7a9 search-7=26ece927cb24 multiple-1=e00031db3bf8 multiple-2=5171a20cac47 multiple-3=3a8b25eb81ad multiple-4=46a92cd78a34 multiple-5=15b70eeff0f2 multiple-6=be430c0471f3 multiple-7=0f89ec39e912 tags-1=31c9897a1bde tags-2=040f0602ff4e tags-3=aba5014c90a3 tags-4=6a328c0f08f0 tags-5=fe78b4efe9a8 tags-6=62854d5300e4 tags-7=91853af0ddc7 appearance-1=5121cba5daea appearance-2=aaf544d63c1a appearance-3=d1ed7c76818e appearance-4=5993a9f80a67 appearance-5=5a66cd32620a appearance-6=d871251d3dc1 appearance-7=968ec773a72e groups-1=4e745decb23e groups-2=83be9ef4ef88 groups-3=13fd116a916e groups-4=16081234c6a1 groups-5=8d8751053bc7 groups-6=47a0a24ad61d groups-7=0205445b0103 custom-1=461470372b48 custom-2=f30115182da9 custom-3=0bc54a60a919 custom-4=e8149c6d2b5e custom-5=b321b776fc3b custom-6=c8378905005d custom-7=047f137d347a popup-1=4385c8329e7f popup-2=3aeb1780ba9f popup-3=831ff5210fb2 popup-4=244002fe7980 popup-5=ef38b76b47a5 popup-6=68a45e91beee popup-7=27dbbb3f9c08 control-1=ca2870979239 control-2=8b3b1a58d82a control-3=3ecb7fca6fd3 control-4=c07a8930dbbb control-5=00933fb89fbe control-6=c23d866a7a58 control-7=0758f4ae68cf labels-1=7ca310c3ae05 labels-2=013e50941b6c labels-3=01dcd673df09 labels-4=8cfce7268772 labels-5=bc774cfc30cb labels-6=bad893272028 labels-7=de4eff19b52f semantic-1=61861306d8c2 semantic-2=8ca5d8ee6638 semantic-3=483c5aa1d608 semantic-4=76495901df58 semantic-5=f28acb5086a6 semantic-6=1e990e4d5b93 semantic-7=7d61f64450fb children-1=135fe47b1b00 children-2=ea98b12813b0 children-3=c6c0a87eb4b9 children-4=730dfa806aec children-5=3f0d9a341e55 children-6=633bc344cc1d children-7=7848a90105b6 responsive-1=7dc2a1afc763 responsive-2=c72ad632b156 responsive-3=cd381fabdf3c responsive-4=1638b4e12b24 responsive-5=7ddfa6743ddc responsive-6=937ef5d6fb2c responsive-7=2227e2dcccf8 basic-pick=e8b10b7c1a15 basic-disabled=3693ec8d87b6 search-type=b89aa8190843 search-none=9dfda71900bb search-remote=d45b2ce61d5a multiple-pick=50fba751cf77 multiple-back=acfac163fc69 multiple-limit=23521a349dbb multiple-clear=bd154d865808 tags-type=0b51da5cd8c3 tags-long=bef3f516d21e groups-search=6a6e28d02140 custom-press=08d532e82849 popup-places=400d73f7f304 popup-scroll=c1bbd5c55282 popup-button=9b3ea80d6835 control-locked=365bf59e79ab labels-press=ab16636e9a87 children-insert=e8eea049c85c responsive-type=1fd2dfa526f1 status-focus=f4ddbb35a026 v-value=6499bcef177a v-value-live=13a5c82afe6a v-mode=b26c1aed8952 v-options=ced9d2bbd4c8 v-options-odd=3fbf5f4a7800 v-names=bdfe419f264d v-names-live=159522788a8a v-placeholder=cf935144ed00 v-placeholder-live=21814f3bb6bd v-disabled=912661c6a9a3 v-disabled-tags=5963c6144bf0 v-loading=c6e2d3a76a51 v-loading-mix=ccdf00676b51 v-size=6044de6e17d8 v-size-tags=f26f4ddd4c94 v-size-letters=7d8c823c1994 v-size-row=dbd44f48b1e5 v-variant=642ebe8417ff v-variant-mix=d01cc4931152 v-status=dfd466204ddc v-status-focus=6d143fbd07c3 v-prefix=7a239a8fdfdf v-prefix-live=6ddbdad51d33 v-suffix=0022fa8b637b v-suffix-live=db393eb313d4 v-clear=7c5c6ae2fe14 v-clear-open=3ee06da88262 v-remove=dcb08b62525c v-remove-live=428cac84a51a v-mark=a39156004dfc v-mark-live=44e0ced5fa1b v-wait=19cb1e6e29d1 v-wait-live=a4773b4b81ab v-search=6f18da8290e9 v-search-off=23b71ba4dcb0 v-text=ee361282dc2b v-text-live=e6ea567363ae v-filter=4024d180b3a8 v-filter-live=3f8008c54cc6 v-sort=7ff17242bea3 v-sort-odd=8d0cd13eb371 v-prop=10741c38b790 v-prop-live=3c4281f94dc8 v-keep=7838ae001bc9 v-keep-long=c433369675d3 v-count=ed678d0760d4 v-count-live=24dc27287965 v-rest=455b94567489 v-rest-live=9c322a31e4b7 v-length=a9a0e3b0ba15 v-length-live=de081e8defcb v-max=36b8c2db3ad6 v-max-live=eb4898c650aa v-tokens=6b8cbf7b15ae v-tokens-only=999ee94a347c v-tag=bc0f03858ea6 v-tag-press=c3bff0e4467a v-row=9bf5fb72efa4 v-row-live=440eda573677 v-label=dc76811e63ca v-label-live=d5d11aa3b63f v-none=b9c55c37a28f v-none-live=54b7161f37a6 v-open=411b3b184803 v-open-disabled=f57704d019ed v-place=25d8b138c438 v-place-edge=02ac09bea719 v-match=08b6b1a1df0a v-match-long=69ab9c3c573f v-height=66c71b34a0f4 v-height-live=09030203368e v-container=66693f55008d v-container-box=b8dccd4c2416 v-panel=4197be4b60e7 v-panel-none=4ff8573cc362 v-first=0ef6c00a841e v-first-disabled=8bf071e6c233 v-children=0511521cc507 v-children-many=286cefc216da v-class=508103cec00c v-class-tags=e5b424c5a4e6 v-styles=8f1ca10895b4 v-styles-live=5793aa8dd84c g-label=9da780e90ec1 g-label-number=7bf063993708 g-label-live=9cecf79cbef2 g-class=69c70d1aeac2 g-class-live=5a3b6e1dbb59 g-children=72fb59b0c758 g-children-many=7faa3cf5abbd o-value=325410786ecc o-value-empty=97382bcb23d5 o-label=a51b3b1366e7 o-label-number=9fc2b316e15f o-label-live=09dc8b95c280 o-disabled=bd3a5592a176 o-disabled-all=469e6deebee7 o-class=6598d3b7f651 o-class-live=1cb4a034d152 o-children=ae6d93ed777d o-children-live=e53375a9727b m-focus=952675d55f69 m-focus-search=7c26159f881b m-focus-disabled=0dcb3d6c8030 m-blur=7470e763f7bc m-blur-rapid=c529174d4403 m-blur-other=4b866015cb37 layout=ac57de60d765 search-early=9436719dde4f popup-again=29c4c53235eb multiple-highlight=5d0cbe9e679d basic-forced-list=ab9191b4ed45 appearance-forced-disabled=1a53f1527f38 v-row-forced=8a252dce8488 v-options-late=3fa73627deeb v-panel-back=36760b52219c v-panel-none-search=82f2e904fe79 v-form-label=2943a630051f v-size-mix=6390d7ab75eb v-match-pick=33cd16dadf0c v-options-null=481cd484a15d v-max-null=72780279c50b v-mode-case=379c62ed6e07 v-value-places=7add1961731b v-value-filters=26c6541b76f4 multiple-low=307e2f61f074 multiple-turn=d7c95e591533 v-value-auto=3d9ea5dc0abb s-row=436547890aaf -->
