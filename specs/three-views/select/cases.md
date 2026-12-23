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

| Id | Level | Covers | Case | Expected | Result |
| --- | --- | --- | --- | --- | --- |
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

<!-- three-views runs: basic-1=3a18b9741a9d basic-2=c565b138fe86 basic-3=4a4ca2bf4552 basic-4=096d1235683a basic-5=1c5b2fa82e39 basic-6=fe5e2eec6931 basic-7=f9045c772ece search-1=60d3c99e0fe4 search-2=506d75544ae4 search-3=ac4aecebde14 search-4=0027b78305c2 search-5=ad0978aae61a search-6=0e094a7a55f7 search-7=d43529e7632c multiple-1=2176e7ee9438 multiple-2=829074a8d0ef multiple-3=88b0190e304c multiple-4=2855293dc4aa multiple-5=577c01b6329e multiple-6=50577d458e6f multiple-7=69771682086d tags-1=4aa5a32167f0 tags-2=ff25940c1d88 tags-3=2f382e748647 tags-4=32b5948014d6 tags-5=1791d432d021 tags-6=041357961d68 tags-7=9f4d7755336c appearance-1=7b6f0a75abd0 appearance-2=9de99f326a1a appearance-3=c33be367e01c appearance-4=feeabeeed56c appearance-5=8e482542c0c1 appearance-6=26a6ec26db3d appearance-7=c6c57f9f888a groups-1=46784af6a020 groups-2=31d307be7da9 groups-3=461301400af1 groups-4=ce091b953e91 groups-5=1e56f4f922e7 groups-6=89a1a6400840 groups-7=fae36b68a14f custom-1=dd387724da73 custom-2=efadb3656710 custom-3=0315ec6648d8 custom-4=f49f905bd5fc custom-5=58dc32117655 custom-6=4638c4a24074 custom-7=c0ea98463c8d popup-1=a6457ea920b5 popup-2=d17ddd42d8f6 popup-3=b05b9b7c05e2 popup-4=044e803e20ce popup-5=7eab4150fb33 popup-6=19f76bef309e popup-7=c7d502d00ff1 control-1=141e00425aca control-2=30770a8e7d0c control-3=d0f503624dbf control-4=c91edfae5fe4 control-5=2006b2581d8a control-6=fe5c7f6ed9a1 control-7=2f8fbc536c71 labels-1=03bf3cdc4e05 labels-2=e595f3e74a2c labels-3=b5a7c9377b98 labels-4=22f333653ab6 labels-5=2ba2e9d0584b labels-6=47d80d8ff7fa labels-7=c8ba72683284 semantic-1=b7f5302d3ca1 semantic-2=7374acdf596f semantic-3=eddc25882910 semantic-4=1f6e0563003f semantic-5=4cef4391cf37 semantic-6=a6b62e4d39c3 semantic-7=8d164b35eebf children-1=7849bb37eda6 children-2=93cac1439205 children-3=6e181c1a00ac children-4=a2e678eef3f7 children-5=4448725a5ec9 children-6=745d795ec9bf children-7=46166a377c49 responsive-1=22fbbba551a5 responsive-2=9b936c26c3e3 responsive-3=6ad1ddaceaa1 responsive-4=b74ed4aa0e81 responsive-5=0de04a3fa04c responsive-6=fab9188ec411 responsive-7=d7bb1deef54a basic-pick=65ff73afc878 basic-disabled=bb5df7970acf search-type=ef706caf1ef9 search-none=ebd69a5866e1 search-remote=f8edda875240 multiple-pick=b60acbd3bf73 multiple-back=58b66623330f multiple-limit=0bde17f27012 multiple-clear=c8fc1bc17477 tags-type=083dd1669782 tags-long=dc4768c0ce9c groups-search=167d453da430 custom-press=932d6842d764 popup-places=08bfad793960 popup-scroll=ef80ba77703f popup-button=efa280836c83 control-locked=42d3f5c5c7b8 labels-press=6d5ae5577850 children-insert=e54198ef7399 responsive-type=5833a6a0b7e3 status-focus=d77ea7406b08 v-value=aaf6362741b4 v-value-live=d5cef77f48a8 v-mode=172a0e88183e v-options=4a4d5c6492b8 v-options-odd=426563290560 v-names=c1b3eb5319dd v-names-live=95edcd501523 v-placeholder=adb3fdf9c9b1 v-placeholder-live=1abc1fed416a v-disabled=478eb7d9372c v-disabled-tags=89eda62eb027 v-loading=adb7b4ea35a3 v-loading-mix=9fc4b8c43efb v-size=10877fca0c3d v-size-tags=d1ac138173b8 v-size-letters=d17653c679e9 v-size-row=1f54f207586e v-variant=70fafec48753 v-variant-mix=bb4a0fa7628d v-status=dd0f4fb8d0fe v-status-focus=f09e4df8a709 v-prefix=08242d3bfed3 v-prefix-live=e0ff467df0a6 v-suffix=6dc6f087a458 v-suffix-live=462554b2d014 v-clear=1e041bf572c8 v-clear-open=0ac2d69d84dc v-remove=cd2624b6f6dc v-remove-live=5a7dfd2e3798 v-mark=928688c5d387 v-mark-live=6d7ebcdb1a24 v-wait=d57381cbde9e v-wait-live=898fe4aea753 v-search=52e56613a43f v-search-off=d1beddcf7781 v-text=bd0dc58c7666 v-text-live=a008997a990c v-filter=b08ca9396176 v-filter-live=914b9d6c29af v-sort=b9eb624d0c88 v-sort-odd=93be736302e7 v-prop=4ad2ee4793ac v-prop-live=3b7fd25f450b v-keep=e9a40f7ee287 v-keep-long=83a31491f24e v-count=14d9a131bcce v-count-live=e2b0cab30bd9 v-rest=5a08e6755e77 v-rest-live=1426667f4bd9 v-length=dc45233f5bef v-length-live=a943f7ed187f v-max=77f7d635d0ca v-max-live=e823d31f445b v-tokens=b9f381af2d21 v-tokens-only=920fd9cfe2b9 v-tag=b8d361737492 v-tag-press=c25e180ee86e v-row=80dc7fc58702 v-row-live=50446cc34a11 v-label=fd40a9c2246a v-label-live=97f83824bdb8 v-none=74b5fd866e9e v-none-live=c57656f25073 v-open=8f4787e83728 v-open-disabled=143410338832 v-place=586aac1f460a v-place-edge=d879280027b9 v-match=db4933497022 v-match-long=fd929c7aa5ac v-height=52d706723953 v-height-live=fbe4f351c4a3 v-container=2460c6405b92 v-container-box=a2648e7a0311 v-panel=779c83d11b12 v-panel-none=f0754bd7246d v-first=164a7b554b57 v-first-disabled=e13d6ffb8a5e v-children=746e4159f73a v-children-many=8680339b80ca v-class=1419cb7e1dca v-class-tags=ed03bce75e9e v-styles=e9280d0aeccb v-styles-live=5032d5c718be g-label=55188c3c048b g-label-number=7fea010c8617 g-label-live=12ce7bfe77f4 g-class=c36502b9b75b g-class-live=bd1f3fed10a0 g-children=4e63b6e21296 g-children-many=5df04926cd67 o-value=f40b0c0e4038 o-value-empty=9146c73b7da8 o-label=3496a581ea20 o-label-number=8ecab46fd89f o-label-live=a7535ce8d1e9 o-disabled=f4b474e2076d o-disabled-all=b328d1533338 o-class=d40aa442529c o-class-live=a7e65aa0bec4 o-children=144128dd6456 o-children-live=e6bee77387b5 m-focus=c11a83c984d8 m-focus-search=870878645440 m-focus-disabled=4a52ce0cc7d6 m-blur=c13bda19504d m-blur-rapid=be255442efc8 m-blur-other=55d1dabfa7a7 layout=e2b25f214585 -->
