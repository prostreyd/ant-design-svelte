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

<!-- three-views runs: basic-1=630875ba2087 basic-2=7bda24517c8f basic-3=31154f56a300 basic-4=aab76f08a560 basic-5=f48705075d43 basic-6=8425b8b33ae0 basic-7=3046120e22b8 items-1=3170b7255b8c items-2=fe836e39a627 items-3=07cf40e6fb1f items-4=5d1f06826126 items-5=c79c6751e5e0 items-6=12a5942066ef items-7=4b9362efb2bc icon-1=06a8802491a5 icon-2=e6a7a4261ae9 icon-3=2e471ad4193b icon-4=22d2c1ff151f icon-5=dcd11b68658e icon-6=8e63eff9c42b icon-7=133b8687603f size-1=2133fa1602f8 size-2=efa01b1d53f6 size-3=96bc9cb9bd14 size-4=52b0dde2b932 size-5=1362277ba4f9 size-6=5e1c75a8f762 size-7=779b33d9846b card-1=dbc29f4f9df6 card-2=feb205bb2ac6 card-3=9c02e6979fb0 card-4=a632a27d41c6 card-5=76da40b732b4 card-6=fce444753849 card-7=a4aa562f151d editable-1=fba6144ce502 editable-2=b463ba86e973 editable-3=0dbbdafc720d editable-4=0f2572b3ae05 editable-5=4833b42b660f editable-6=32c49f9b6188 editable-7=b67af88bfdb1 editable-8=1ff49cb1ace0 many-1=faad68596eaa many-2=c16961992c54 many-3=883167e85236 many-4=53e525a716fb many-5=5291bd2ed9fc many-6=3a6282bb7d48 many-7=5b0de8079b3a many-8=fb0ccdf4b585 more-1=7562bfe0d0ec more-2=1e3599bd361c more-3=875d6e9c4dfa more-4=328b119c512a more-5=c4c6b1e439c6 more-6=77732434ccb0 more-7=756aa1e48eaf more-8=045bf0a7ed56 placement-1=87d32916414a placement-2=d97ef8d1d725 placement-3=757b6875fa63 placement-4=f470f9342486 placement-5=4b47405391ba placement-6=5abb226f314b placement-7=f14bd25c2158 centered-1=59d98383f576 centered-2=cf8aa7b9f1cd centered-3=bbd2a4bba9cf centered-4=3263240716f3 centered-5=14674b53058e centered-6=908c1dc9ee16 centered-7=b096cdb5383d indicator-1=9164952fc3c4 indicator-2=4ae8f09dcd1d indicator-3=914698be0f36 indicator-4=469c77ce919f indicator-5=bad887593a80 indicator-6=bc8f66f37795 indicator-7=d0ab78398e82 extra-1=9213ff5904f4 extra-2=8e373c4b04c0 extra-3=2c93370f427f extra-4=49ba38cf849c extra-5=e3a27c8b30b1 extra-6=3e582eca8567 extra-7=b654ea158a5c bar-1=9798be701119 bar-2=c455ace98214 bar-3=b1d8f6e6984e bar-4=817124d30c0a bar-5=815f5fdb9372 bar-6=a9ea366c5c11 bar-7=87538aabca99 panels-1=01e46e039ad3 panels-2=7d0e4b0433ab panels-3=44b9653e3b2d panels-4=d2af93b43854 panels-5=5767db8ff735 panels-6=26ef65e193f8 panels-7=fc9a6e053c5d guard-1=62c5b9d6ad9d guard-2=23e63ddb9917 guard-3=d5fb3dd0227f guard-4=dd4af6821d2d guard-5=4f64328223fc guard-6=2df763923bed guard-7=bcf214be1cc1 guard-8=f814a842adf6 semantic-1=654c86e5aaf4 semantic-2=26621f5e9ffb semantic-3=2624e7072d3b semantic-4=789411e8d3f5 semantic-5=189bb0593865 semantic-6=50a58ca673fd semantic-7=21f8f4a5439b icons-1=ab588647f54b icons-2=d7b880ff2f5d icons-3=3deed38a75fa icons-4=233216eac990 icons-5=5178039c4048 icons-6=59b7bfa770b3 icons-7=e939d95f1894 bar-8=f020d2baa3f8 many-9=40a4c7ba1370 p-items-odd=044358862d19 p-items-live=67d562c526cc p-children-live=c147b3745f88 p-children-empty=52f43694c2c0 p-key-text=9bfae3736426 p-key-wrong=1a66d764172a p-type-wrong=92cab576f849 p-type-live=5b86131007cf p-size-wrong=eb93ddce29ce p-size-live=e9d4bbb3ce74 p-placement-wrong=c40cde5b3b2f p-placement-many=93cee39cc19e p-centered-many=a1c228ac3045 p-centered-live=9d3bf72a5edf p-gutter=f89fafa2a2a1 p-gutter-live=f1c3fa665b51 p-bar-style=d935cbb9b925 p-bar-style-live=2ea926f819d8 p-extra-long=f0ed397b699b p-extra-live=82d4c4504bfc p-animated-mid=e2a770186d64 p-animated-odd=e11d6105081c p-indicator-size=33269a00a800 p-indicator-live=7d558b1a99fe p-hide-add=78e13d9be052 p-hide-add-empty=a73b322203af p-addIcon-text=a167bde6ee53 p-addIcon-live=e64b0b77247f p-removeIcon-text=9ac57646cdaa p-removeIcon-live=4d602888fa89 p-destroy-live=c60c72f19dd5 p-destroy-one=4f97f07c6343 p-more-keys=4e9c20d87782 p-more-wrong=e3100e36a935 p-render-live=f402eab31214 p-render-narrow=bb78842c382c p-class-live=f2cb1804fbe2 p-class-empty=104b300ea7de p-styles-color=b87c1fabac78 p-styles-live=3262973ba017 p-i-key=145c01c112e7 p-i-key-live=72c6811e2724 p-i-label=d76a7d737870 p-i-label-numbers=f02a0e0104ea p-i-label-live=1f4d333401e9 p-i-icon=105ca0fd7525 p-i-icon-live=89fcf817ccff p-i-children=05154650fe71 p-i-children-live=eb0173abc700 p-i-disabled=bae34b529795 p-i-disabled-live=f5f17b330738 p-i-closable=06491f0a0e53 p-i-closable-odd=2f505c4ef754 p-i-close-icon=3e097fb58972 p-i-close-icon-live=d13fca0043cc p-i-force=84f736fcefff p-i-force-many=f7a256235e71 p-i-destroy=d4eee7a3b82a p-i-destroy-live=272eec0e6199 p-items-counter=3977ba4852c3 p-more-tap=150f1b98253a p-more-remove=0487450b0c0e p-active-motion=37539def3fb1 p-placement-turn=f1fa8bdfe54d layout-page=c0111b5dadce layout-row=4f61f088209b -->
