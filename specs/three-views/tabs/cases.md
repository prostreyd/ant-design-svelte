# Three views: Tabs, scenarios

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
| basic-1 | typical | `basic`, `children` (api), `key` (pane), `label` (pane), `children` (pane) | Look at the example | three tabs, the first selected | ok |
| basic-2 | typical | `basic`, `children` (api), `key` (pane), `label` (pane), `children` (pane) | Press every tab | each one is selected with its panel, no tab changes its height | ok |
| basic-3 | middle | `basic` | Change the theme of the site while the example is shown | the texts, the lines and the cards take the colors of the other theme | ok |
| basic-4 | edge [rtl] | `basic` | The example in `dir="rtl"` | the first tab is on the right, the rest follows to the left | ok |
| basic-5 | edge [forced-colors] | `basic` | The example in forced colors | the selected tab is marked by a strip or an outline | ok |
| basic-6 | edge [zoom-200, large-font] | `basic` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| basic-7 | edge [keyboard-only] | `basic` | An arrow, End and Enter | the focus stays in the row, its ring is whole | ok |
| items-1 | typical | `items`, `items` (api), `activeKey` (api), `disabled` (pane) | Look at the example | the second tab is selected, the third disabled | ok |
| items-2 | typical | `items`, `items` (api), `activeKey` (api), `disabled` (pane) | Press every tab | each one is selected with its panel, no tab changes its height | ok |
| items-3 | middle | `items` | Change the theme of the site while the example is shown | the texts, the lines and the cards take the colors of the other theme | ok |
| items-4 | edge [rtl] | `items` | The example in `dir="rtl"` | the first tab is on the right, the rest follows to the left | ok |
| items-5 | edge [forced-colors] | `items` | The example in forced colors | the selected tab is marked by a strip or an outline | ok |
| items-6 | edge [zoom-200, large-font] | `items` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| items-7 | edge [keyboard-only] | `items` | An arrow, End and Enter | the focus stays in the row, its ring is whole | ok |
| icon-1 | typical | `icon`, `icon` (pane) | Look at the example | an icon before each label, hidden from a screen reader | ok |
| icon-2 | typical | `icon`, `icon` (pane) | Press every tab | each one is selected with its panel, no tab changes its height | ok |
| icon-3 | middle | `icon` | Change the theme of the site while the example is shown | the texts, the lines and the cards take the colors of the other theme | ok |
| icon-4 | edge [rtl] | `icon` | The example in `dir="rtl"` | the first tab is on the right, the rest follows to the left | ok |
| icon-5 | edge [forced-colors] | `icon` | The example in forced colors | the selected tab is marked by a strip or an outline | ok |
| icon-6 | edge [zoom-200, large-font] | `icon` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| icon-7 | edge [keyboard-only] | `icon` | An arrow, End and Enter | the focus stays in the row, its ring is whole | ok |
| size-1 | typical | `size`, `size` (api) | Look at the example | the bars are 38, 46 and 56 px high | ok |
| size-2 | typical | `size`, `size` (api) | Press every tab | each one is selected with its panel, no tab changes its height | ok |
| size-3 | middle | `size` | Change the theme of the site while the example is shown | the texts, the lines and the cards take the colors of the other theme | ok |
| size-4 | edge [rtl] | `size` | The example in `dir="rtl"` | the first tab is on the right, the rest follows to the left | ok |
| size-5 | edge [forced-colors] | `size` | The example in forced colors | the selected tab is marked by a strip or an outline | ok |
| size-6 | edge [zoom-200, large-font] | `size` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| size-7 | edge [keyboard-only] | `size` | An arrow, End and Enter | the focus stays in the row, its ring is whole | ok |
| card-1 | typical | `card`, `type` (api) | Look at the example | the bars are 32, 40 and 48 px high | ok |
| card-2 | typical | `card`, `type` (api) | Press every tab | each one is selected with its panel, no tab changes its height | ok |
| card-3 | middle | `card` | Change the theme of the site while the example is shown | the texts, the lines and the cards take the colors of the other theme | ok |
| card-4 | edge [rtl] | `card` | The example in `dir="rtl"` | the first tab is on the right, the rest follows to the left | ok |
| card-5 | edge [forced-colors] | `card` | The example in forced colors | the selected tab is marked by a strip or an outline | ok |
| card-6 | edge [zoom-200, large-font] | `card` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| card-7 | edge [keyboard-only] | `card` | An arrow, End and Enter | the focus stays in the row, its ring is whole | ok |
| editable-1 | typical | `editable`, `type` (api), `closable` (pane) | Look at the example | two crosses and the add button; Home has no cross | ok |
| editable-2 | typical | `editable`, `type` (api), `closable` (pane) | Press every tab | each one is selected with its panel, no tab changes its height | ok |
| editable-3 | middle | `editable` | Change the theme of the site while the example is shown | the texts, the lines and the cards take the colors of the other theme | ok |
| editable-4 | edge [rtl] | `editable` | The example in `dir="rtl"` | the first tab is on the right, the rest follows to the left | ok |
| editable-5 | edge [forced-colors] | `editable` | The example in forced colors | the selected tab is marked by a strip or an outline | ok |
| editable-6 | edge [zoom-200, large-font] | `editable` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| editable-7 | edge [keyboard-only] | `editable` | An arrow, End and Enter | the focus stays in the row, its ring is whole | ok |
| editable-8 | edge [rapid, many-items] | `editable` | Press "+" twenty times, then Delete until Home is left | every new tab is in view, "+" never leaves, the focus is kept | ok |
| many-1 | typical | `many`, `activeKey` (api) | Look at the example | chapter 9 is in view, "…" is there | ok |
| many-2 | typical | `many`, `activeKey` (api) | Press every tab | each one is selected with its panel, no tab changes its height | ok |
| many-3 | middle | `many` | Change the theme of the site while the example is shown | the texts, the lines and the cards take the colors of the other theme | ok |
| many-4 | edge [rtl] | `many` | The example in `dir="rtl"` | the first tab is on the right, the rest follows to the left | ok |
| many-5 | edge [forced-colors] | `many` | The example in forced colors | the selected tab is marked by a strip or an outline | ok |
| many-6 | edge [zoom-200, large-font] | `many` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| many-7 | edge [keyboard-only] | `many` | An arrow, End and Enter | the focus stays in the row, its ring is whole | ok |
| many-8 | edge [rapid, change-while-open] | `many` | Open "…", scroll the bar under it, choose the last one | the list follows the bar; the chosen tab is in view | ok |
| more-1 | typical | `more`, `more` (api) | Look at the example | "…" is there | ok |
| more-2 | typical | `more`, `more` (api) | Find a city that is hidden and choose it | the city is selected, its tab is in view | ok |
| more-3 | middle | `more` | Change the theme of the site while the example is shown | the texts, the lines and the cards take the colors of the other theme | ok |
| more-4 | edge [rtl] | `more` | The example in `dir="rtl"` | the first tab is on the right, the rest follows to the left | ok |
| more-5 | edge [forced-colors] | `more` | The example in forced colors | the selected tab is marked by a strip or an outline | ok |
| more-6 | edge [zoom-200, large-font] | `more` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| more-7 | edge [keyboard-only] | `more` | An arrow, End and Enter | the focus stays in the row, its ring is whole | ok |
| more-8 | edge [escape-midway, only-spaces] | `more` | Type spaces, then Escape | all the hidden cities, then the list is closed and the focus is on "…" | ok |
| placement-1 | typical | `placement`, `tabPlacement` (api) | Look at the example | a column before the panel | ok |
| placement-2 | typical | `placement`, `tabPlacement` (api) | Choose every side in both types | the bar goes to each side, nothing is cut | ok |
| placement-3 | middle | `placement` | Change the theme of the site while the example is shown | the texts, the lines and the cards take the colors of the other theme | ok |
| placement-4 | edge [rtl] | `placement` | The example in `dir="rtl"` | the first tab is on the right, the rest follows to the left | ok |
| placement-5 | edge [forced-colors] | `placement` | The example in forced colors | the selected tab is marked by a strip or an outline | ok |
| placement-6 | edge [zoom-200, large-font] | `placement` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| placement-7 | edge [keyboard-only] | `placement` | An arrow, End and Enter | the focus stays in the row, its ring is whole | ok |
| centered-1 | typical | `centered`, `centered` (api) | Look at the example | the same room at both ends | ok |
| centered-2 | typical | `centered`, `centered` (api) | Press every tab | each one is selected with its panel, no tab changes its height | ok |
| centered-3 | middle | `centered` | Change the theme of the site while the example is shown | the texts, the lines and the cards take the colors of the other theme | ok |
| centered-4 | edge [rtl] | `centered` | The example in `dir="rtl"` | the first tab is on the right, the rest follows to the left | ok |
| centered-5 | edge [forced-colors] | `centered` | The example in forced colors | the selected tab is marked by a strip or an outline | ok |
| centered-6 | edge [zoom-200, large-font] | `centered` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| centered-7 | edge [keyboard-only] | `centered` | An arrow, End and Enter | the focus stays in the row, its ring is whole | ok |
| indicator-1 | typical | `indicator`, `indicator` (api) | Look at the example | the strip is 20 px shorter than its tab | ok |
| indicator-2 | typical | `indicator`, `indicator` (api) | Choose each align | the strip goes to the start, the middle and the end | ok |
| indicator-3 | middle | `indicator` | Change the theme of the site while the example is shown | the texts, the lines and the cards take the colors of the other theme | ok |
| indicator-4 | edge [rtl] | `indicator` | The example in `dir="rtl"` | the first tab is on the right, the rest follows to the left | ok |
| indicator-5 | edge [forced-colors] | `indicator` | The example in forced colors | the selected tab is marked by a strip or an outline | ok |
| indicator-6 | edge [zoom-200, large-font] | `indicator` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| indicator-7 | edge [keyboard-only] | `indicator` | An arrow, End and Enter | the focus stays in the row, its ring is whole | ok |
| extra-1 | typical | `extra`, `tabBarExtraContent` (api) | Look at the example | a button at the end of both bars | ok |
| extra-2 | typical | `extra`, `tabBarExtraContent` (api) | Press every tab | each one is selected with its panel, no tab changes its height | ok |
| extra-3 | middle | `extra` | Change the theme of the site while the example is shown | the texts, the lines and the cards take the colors of the other theme | ok |
| extra-4 | edge [rtl] | `extra` | The example in `dir="rtl"` | the first tab is on the right, the rest follows to the left | ok |
| extra-5 | edge [forced-colors] | `extra` | The example in forced colors | the selected tab is marked by a strip or an outline | ok |
| extra-6 | edge [zoom-200, large-font] | `extra` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| extra-7 | edge [keyboard-only] | `extra` | An arrow, End and Enter | the focus stays in the row, its ring is whole | ok |
| bar-1 | typical | `bar`, `renderTabBar` (api), `tabBarStyle` (api), `tabBarGutter` (api) | Look at the example | no gray line in the second bar, 12 px between the tabs of the third | ok |
| bar-2 | typical | `bar`, `renderTabBar` (api), `tabBarStyle` (api), `tabBarGutter` (api) | Press every tab | each one is selected with its panel, no tab changes its height | ok |
| bar-3 | middle | `bar` | Change the theme of the site while the example is shown | the texts, the lines and the cards take the colors of the other theme | ok |
| bar-4 | edge [rtl] | `bar` | The example in `dir="rtl"` | the first tab is on the right, the rest follows to the left | ok |
| bar-5 | edge [forced-colors] | `bar` | The example in forced colors | the selected tab is marked by a strip or an outline | ok |
| bar-6 | edge [zoom-200, large-font] | `bar` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| bar-7 | edge [keyboard-only] | `bar` | An arrow, End and Enter | the focus stays in the row, its ring is whole | ok |
| panels-1 | typical | `panels`, `animated` (api), `destroyOnHidden` (api), `destroyOnHidden` (pane) | Look at the example | a field in both panels | ok |
| panels-2 | typical | `panels`, `animated` (api), `destroyOnHidden` (api), `destroyOnHidden` (pane) | Press every tab | each one is selected with its panel, no tab changes its height | ok |
| panels-3 | middle | `panels` | Change the theme of the site while the example is shown | the texts, the lines and the cards take the colors of the other theme | ok |
| panels-4 | edge [rtl] | `panels` | The example in `dir="rtl"` | the first tab is on the right, the rest follows to the left | ok |
| panels-5 | edge [forced-colors] | `panels` | The example in forced colors | the selected tab is marked by a strip or an outline | ok |
| panels-6 | edge [zoom-200, large-font] | `panels` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| panels-7 | edge [keyboard-only] | `panels` | An arrow, End and Enter | the focus stays in the row, its ring is whole | ok |
| guard-1 | typical | `guard`, `activeKey` (api) | Look at the example | the first step, no message | ok |
| guard-2 | typical | `guard`, `activeKey` (api) | Go to Payment before and after the switch | a message first, then the panel | ok |
| guard-3 | middle | `guard` | Change the theme of the site while the example is shown | the texts, the lines and the cards take the colors of the other theme | ok |
| guard-4 | edge [rtl] | `guard` | The example in `dir="rtl"` | the first tab is on the right, the rest follows to the left | ok |
| guard-5 | edge [forced-colors] | `guard` | The example in forced colors | the selected tab is marked by a strip or an outline | ok |
| guard-6 | edge [zoom-200, large-font] | `guard` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| guard-7 | edge [keyboard-only] | `guard` | An arrow, End and Enter | the focus stays in the row, its ring is whole | ok |
| guard-8 | edge [rapid, double-click] | `guard` | Press Payment fifteen times at once | the first step stays | ok |
| semantic-1 | typical | `semantic`, `classNames` (api), `styles` (api) | Look at the example | a thick strip, a dashed box, an italic text | ok |
| semantic-2 | typical | `semantic`, `classNames` (api), `styles` (api) | Press every tab | each one is selected with its panel, no tab changes its height | ok |
| semantic-3 | middle | `semantic` | Change the theme of the site while the example is shown | the texts, the lines and the cards take the colors of the other theme | ok |
| semantic-4 | edge [rtl] | `semantic` | The example in `dir="rtl"` | the first tab is on the right, the rest follows to the left | ok |
| semantic-5 | edge [forced-colors] | `semantic` | The example in forced colors | the selected tab is marked by a strip or an outline | ok |
| semantic-6 | edge [zoom-200, large-font] | `semantic` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| semantic-7 | edge [keyboard-only] | `semantic` | An arrow, End and Enter | the focus stays in the row, its ring is whole | ok |
| icons-1 | typical | `icons`, `hideAdd` (api), `addIcon` (api), `removeIcon` (api), `closeIcon` (pane) | Look at the example | two crosses with icons of their own, no cross on the third tab | ok |
| icons-2 | typical | `icons`, `hideAdd` (api), `addIcon` (api), `removeIcon` (api), `closeIcon` (pane) | Turn hideAdd on | no add button, nothing else changes | ok |
| icons-3 | middle | `icons` | Change the theme of the site while the example is shown | the texts, the lines and the cards take the colors of the other theme | ok |
| icons-4 | edge [rtl] | `icons` | The example in `dir="rtl"` | the first tab is on the right, the rest follows to the left | ok |
| icons-5 | edge [forced-colors] | `icons` | The example in forced colors | the selected tab is marked by a strip or an outline | ok |
| icons-6 | edge [zoom-200, large-font] | `icons` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or overlapping | ok |
| icons-7 | edge [keyboard-only] | `icons` | An arrow, End and Enter | the focus stays in the row, its ring is whole | ok |
| bar-8 | edge [touch-only] | `bar`, `renderTabBar` (api) | Scroll the box with a finger, then tap the other tab | the title goes away, the bar stops at the top of the box, the page does not move | ok |
| many-9 | edge [touch-only] | `many` | Swipe the bar back, then drag up over it | the bar follows the finger and selects nothing; the drag up moves the page | ok |
| p-items-odd | edge [no-items, one-item] | `items` (api) | No tabs, then one | an empty bar, then one selected tab | ok |
| p-items-live | edge [many-items, long-item, live-change] | `items` (api) | Forty tabs with a very long one, then three | "…" comes and goes, the long tab does not push the page | ok |
| p-children-live | edge [live-change, rapid] | `children` (api) | Panes that come and go in the middle | the order of the markup | ok |
| p-children-empty | edge [no-items] | `children` (api) | Children with no pane in them | an empty bar | ok |
| p-key-text | edge [empty, only-spaces, long-text, rtl] | `activeKey` (api) | Odd texts as keys | each one is selected, its panel is named by it | ok |
| p-key-wrong | edge [wrong-value, live-change] | `activeKey` (api) | A key that no tab has, then a right one | nothing is selected, then the tab | ok |
| p-type-wrong | edge [wrong-value] | `type` (api) | A type that does not exist | the line | ok |
| p-type-live | edge [live-change, rapid] | `type` (api) | line and editable-card, many times | the crosses and the strip change places | ok |
| p-size-wrong | edge [wrong-value] | `size` (api) | A size that does not exist | the middle one | ok |
| p-size-live | edge [live-change, rapid] | `size` (api) | small and large, many times | the height of the last one | ok |
| p-placement-wrong | edge [wrong-value] | `tabPlacement` (api) | left, a name of the old API | the top | ok |
| p-placement-many | edge [many-items, long-item] | `tabPlacement` (api) | A column of forty tabs in a height of 200 px, a long label in a column | "…" under the column; the long label wraps in half of the width | ok |
| p-centered-many | edge [many-items] | `centered` (api) | Forty centered tabs | the first one can be reached | ok |
| p-centered-live | edge [live-change, rapid] | `centered` (api) | On and off, many times | at the start at the end | ok |
| p-gutter | edge [zero, negative, huge] | `tabBarGutter` (api) | 0, -10 and 1000000 | no gap; an overlap; "…" and no scroll of the page | ok |
| p-gutter-live | edge [live-change] | `tabBarGutter` (api) | Between 0 and 400 | "…" comes when the tabs stop to fit | ok |
| p-bar-style | edge [empty, only-spaces, long-text, rtl] | `tabBarStyle` (api) | Texts that are no style | the bar as it is | ok |
| p-bar-style-live | edge [live-change] | `tabBarStyle` (api) | A string, then an object | nothing stays of the first | ok |
| p-extra-long | edge [empty, only-spaces, long-text, rtl] | `tabBarExtraContent` (api) | Texts at the ends of the bar | a long one leaves room for the tabs | ok |
| p-extra-live | edge [live-change] | `tabBarExtraContent` (api) | One side, then the other | the content moves | ok |
| p-animated-mid | edge [mid-animation, rapid] | `animated` (api) | Select one tab after another in the middle of the slide | the strip ends under the last one | ok |
| p-animated-odd | edge [wrong-value] | `animated` (api) | null and an empty object | as by default | ok |
| p-indicator-size | edge [zero, negative, huge] | `indicator` (api) | A size of 0, -5 and 1000000 | no strip; nothing pushes the bar | ok |
| p-indicator-live | edge [live-change, wrong-value] | `indicator` (api) | Another align, then a wrong one | the middle | ok |
| p-hide-add | edge [live-change, rapid] | `hideAdd` (api) | On and off, many times | no button at the end | ok |
| p-hide-add-empty | edge [no-items] | `hideAdd` (api) | No tabs and no button | an empty bar | ok |
| p-addIcon-text | edge [empty, only-spaces, long-text, rtl] | `addIcon` (api) | Texts as an icon | an empty one gives the default; the button keeps its name | ok |
| p-addIcon-live | edge [live-change] | `addIcon` (api) | An emoji, then none | the default icon is back | ok |
| p-removeIcon-text | edge [empty, only-spaces, long-text, rtl] | `removeIcon` (api) | Texts as an icon | an empty one gives the default; the button keeps its name | ok |
| p-removeIcon-live | edge [live-change] | `removeIcon` (api) | An emoji, then none | the default icon is back | ok |
| p-destroy-live | edge [live-change, rapid] | `destroyOnHidden` (api) | Turn it on when three panels are mounted | one is left | ok |
| p-destroy-one | edge [one-item] | `destroyOnHidden` (api) | One tab | its panel stays | ok |
| p-more-keys | edge [keyboard-only, escape-midway] | `more` (api) | Open "…" with an arrow, Escape | the focus is back on the button | ok |
| p-more-wrong | edge [wrong-value, long-item] | `more` (api) | A wrong trigger and very long labels in the list | it opens; the list stays inside the screen | ok |
| p-render-live | edge [live-change] | `renderTabBar` (api) | A wrapper that comes and goes | the tabs stay selected | ok |
| p-render-narrow | edge [many-items] | `renderTabBar` (api) | Forty tabs in a wrapper of 200 px | "…" inside of it | ok |
| p-class-live | edge [live-change, wrong-value] | `classNames` (api) | Classes, a part that does not exist, then none | nothing stays | ok |
| p-class-empty | edge [empty] | `classNames` (api) | Empty classes | as without them | ok |
| p-styles-color | edge [transparent, current-color] | `styles` (api) | A transparent strip, a border in the color of the text | both are drawn, no size changes | ok |
| p-styles-live | edge [live-change, wrong-value] | `styles` (api) | A height, then nonsense | the bar is back | ok |
| p-i-key | edge [empty, only-spaces, long-text, rtl] | `key` (pane) | Odd texts as keys of panes | every tab can be selected | ok |
| p-i-key-live | edge [live-change] | `key` (pane) | The key of the selected tab changes | a tab is still selected | ok |
| p-i-label | edge [empty, only-spaces, long-text, rtl] | `label` (pane) | Odd texts as labels | a tab keeps its height; a long one scrolls in the bar | ok |
| p-i-label-numbers | edge [zero, negative, huge] | `label` (pane) | Numbers as labels | they are shown as they are | ok |
| p-i-label-live | edge [live-change, zero] | `label` (pane) | A text, then the number 0 | the strip follows the length | ok |
| p-i-icon | edge [empty, only-spaces, long-text, rtl] | `icon` (pane) | Odd texts as icons | the label stays beside it | ok |
| p-i-icon-live | edge [live-change] | `icon` (pane) | An emoji that goes | no room is left for it | ok |
| p-i-children | edge [empty, long-text, no-spaces] | `children` (pane) | No content, and a word without spaces | no panel; the word does not push the page | ok |
| p-i-children-live | edge [live-change] | `children` (pane) | The content comes later | a panel comes | ok |
| p-i-disabled | edge [disabled-mix, keyboard-only] | `disabled` (pane) | Every tab disabled | nothing is selected, the keyboard does not break | ok |
| p-i-disabled-live | edge [live-change] | `disabled` (pane) | The selected tab becomes disabled | it stays selected while the page names it | ok |
| p-i-closable | edge [live-change, rapid] | `closable` (pane) | On and off, many times | the cross goes, the tab gets narrower | ok |
| p-i-closable-odd | edge [wrong-value] | `closable` (pane) | null and 0 | only false hides the cross | ok |
| p-i-close-icon | edge [empty, only-spaces, long-text, rtl] | `closeIcon` (pane) | Odd texts as the icon | an empty one gives the default | ok |
| p-i-close-icon-live | edge [live-change] | `closeIcon` (pane) | null, then an emoji | the cross comes | ok |
| p-i-force | edge [live-change] | `forceRender` (pane) | Turned on later | the hidden panel is mounted | ok |
| p-i-force-many | edge [many-items] | `forceRender` (pane) | Forty panels at once | one is shown | ok |
| p-i-destroy | edge [wrong-value, rapid] | `destroyOnHidden` (pane) | false on a tab of Tabs that destroy | only that one stays | ok |
| p-i-destroy-live | edge [live-change] | `destroyOnHidden` (pane) | Turned on for a hidden panel | it goes | ok |
| p-items-counter | edge [live-change, many-items] | `items` (api) | A label changes after the user scrolled the bar | the bar stays where it was | ok |
| p-more-tap | edge [touch-only, double-click] | `more` (api) | Tap "…", tap it again, and once more | the list opens, closes and opens | ok |
| p-more-remove | edge [touch-only, change-while-open] | `more` (api) | Close two tabs from the list | the list stays open and gets shorter, the bar follows | ok |
| p-active-motion | edge [mid-animation, many-items] | `activeKey` (api) | Choose a tab in the middle of the list with the movement on, then one of the next | each one is in view in the end | ok |
| p-placement-turn | edge [live-change, many-items] | `tabPlacement` (api) | The side changes while a tab in the middle is selected | it stays in view | ok |
| layout-page | edge [many-items, rtl] | `items` (api) | Tabs in a flex column and in a grid cell of a page, with no `min-width: 0`, in both directions | the page is as wide as the window, "…" is there | ok |
| layout-row | edge [many-items] | `items` (api), `centered` (api) | Tabs in a flex row beside a button, in a low column, in a card that hides its overflow, nested in a panel | they keep to their container; the inner bar is its own | ok |

<!-- three-views runs: basic-1=c2375254c921 basic-2=fea2a0d1525e basic-3=804f11e7b22a basic-4=2c7a5ceef325 basic-5=f14930928a5b basic-6=49b9caa5e655 basic-7=dd260a25f66e items-1=ae7f9e5cb001 items-2=688638b8a2c5 items-3=4468950f8f84 items-4=a6033d0a2cf2 items-5=67607d461dc0 items-6=b0183acb9a0f items-7=b12eed64cd78 icon-1=7b31fa6f5b6a icon-2=c2ce5b5fbd19 icon-3=4fa3c75467c1 icon-4=6e744696e9e5 icon-5=e20708d42903 icon-6=b111cda9cf5c icon-7=f7256cede52b size-1=33161c0b7a76 size-2=2c2630112520 size-3=b043b540e9de size-4=6f5ef3d7de17 size-5=d9e69ff3645b size-6=b3dd218317a1 size-7=bef984693c86 card-1=038aab701360 card-2=ead453cef3e3 card-3=b9174a3dca65 card-4=ec7422806878 card-5=ed53973fe3af card-6=f867bafe8e45 card-7=fda5e734b26a editable-1=1f1213e0718f editable-2=2c6475d6c351 editable-3=1cd36789af7e editable-4=bb4365362c74 editable-5=7fabb43e2502 editable-6=fa6062710c90 editable-7=191f370229aa editable-8=2d731f3fd1fc many-1=588485b98d7e many-2=c4fecfcf1217 many-3=94f28cc8c6cd many-4=0101e9f790cc many-5=cdd5cb516910 many-6=5f2842ea05a9 many-7=778e62160386 many-8=ea53511805fd more-1=9b20ce8fc08b more-2=c7cee2af4c07 more-3=21510d1be2c9 more-4=b0bb81de9168 more-5=ab5c94935663 more-6=57887e29de68 more-7=4d1de994591d more-8=000ffeda47d0 placement-1=09f00ba58389 placement-2=090fb740bb17 placement-3=ace059555ae3 placement-4=8f4f7beab91b placement-5=f9bdf84346e2 placement-6=29dea5bcd2ed placement-7=9923feadbd2e centered-1=8b761182ccfc centered-2=9acfe013211d centered-3=cc940ffd889b centered-4=69d0175b5b69 centered-5=6942d3dc7fbe centered-6=ce544fc452f5 centered-7=6a24b8890a85 indicator-1=21616e8b580e indicator-2=5a6e7f93c573 indicator-3=58f5c975856d indicator-4=9bf8b216fe0f indicator-5=cceda041cd3f indicator-6=4f1f7e0e349f indicator-7=9aa1264cc54a extra-1=9c6e5925b790 extra-2=73663c504619 extra-3=c651437c0ac8 extra-4=f6e0ed4267dd extra-5=d9c25c864000 extra-6=f91b5f62f1fe extra-7=17910becd23d bar-1=5fea29f24a16 bar-2=ab8a56348cd9 bar-3=ec11918468aa bar-4=5370b1fabf2d bar-5=c333a6965faf bar-6=2a13a44317ec bar-7=3abfd3e60ac1 panels-1=51396b418555 panels-2=4eeb51fcd71a panels-3=602bcaea3474 panels-4=04d1524f598a panels-5=539a83e35cb4 panels-6=c19cf78370e4 panels-7=2c0709d2b1ea guard-1=aaa97865e91a guard-2=6cf7b3bce203 guard-3=556495c73d3b guard-4=f72ecb1c4856 guard-5=488ffd97bb7b guard-6=296b68df1134 guard-7=8e4c6e9457af guard-8=7972ef74436f semantic-1=05faa57449fd semantic-2=625f1104b6ca semantic-3=65b01b869604 semantic-4=4e3aca8c2e04 semantic-5=97bcca931254 semantic-6=51666dc9dc18 semantic-7=656f1a26cef9 icons-1=dd764515cf62 icons-2=6ca09faa3050 icons-3=8a36ea9a76dd icons-4=3931e247b6c0 icons-5=0ad7d7a56979 icons-6=649d6f8a9128 icons-7=5d4fa4854c64 bar-8=33964ab8edae many-9=36e815f5e55d p-items-odd=1bc48f1733c1 p-items-live=9f006e76f540 p-children-live=947d66428b5e p-children-empty=7f0bfc48a245 p-key-text=f8b1d45ef8d8 p-key-wrong=0784b88d2516 p-type-wrong=5c747f061b17 p-type-live=de3105e3e77e p-size-wrong=9fc40e1d99b7 p-size-live=85d71ef3870b p-placement-wrong=3cf29690638c p-placement-many=c26bb5bbfbe4 p-centered-many=0ceddfa748aa p-centered-live=b9632334ec67 p-gutter=d6b48434fed9 p-gutter-live=6bb388896de6 p-bar-style=625c11daab7a p-bar-style-live=080ad2fe4aa3 p-extra-long=11e9e50b277d p-extra-live=d33c068cf5b1 p-animated-mid=9bfac4c94ac7 p-animated-odd=7fdb0a51641c p-indicator-size=d4e1e968793e p-indicator-live=cafc201660d6 p-hide-add=7693279f1878 p-hide-add-empty=310268906355 p-addIcon-text=becbf754a7e9 p-addIcon-live=f6a4e87236ad p-removeIcon-text=fcb6065f9655 p-removeIcon-live=2bc878027058 p-destroy-live=5f7c2266b70e p-destroy-one=31cd1239abf4 p-more-keys=71b40f8a1d6c p-more-wrong=b9ddf7f399f1 p-render-live=07e54d90eb50 p-render-narrow=0cc80249ada9 p-class-live=81d53976fb3d p-class-empty=acb35dfa0ae9 p-styles-color=c81abae631e5 p-styles-live=52f732e73ff9 p-i-key=6c53fb7a7502 p-i-key-live=770892f05890 p-i-label=c8883a7ba698 p-i-label-numbers=560ca7c1f354 p-i-label-live=d0c415f2edbc p-i-icon=a170e7ecf28a p-i-icon-live=13e42887647c p-i-children=1426af57716c p-i-children-live=849373eeda71 p-i-disabled=f53646f85fe7 p-i-disabled-live=71dca2f51902 p-i-closable=9eadff36583f p-i-closable-odd=090689008ef6 p-i-close-icon=6f24c7a6e125 p-i-close-icon-live=70de679e8bd0 p-i-force=a8504846bb09 p-i-force-many=fb7108563cf8 p-i-destroy=fb4d27e5f1e0 p-i-destroy-live=e2f1477108c5 p-items-counter=4615ca60318e p-more-tap=b45c822eab48 p-more-remove=0a0eec5bd28e p-active-motion=0da07a387517 p-placement-turn=642fe3c92b5d layout-page=ba31b6ec5128 layout-row=44582b235793 -->
