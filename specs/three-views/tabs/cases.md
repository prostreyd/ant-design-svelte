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

<!-- three-views runs: basic-1=0792c84fbe14 basic-2=7ff9f142a8e6 basic-3=5bdf04552486 basic-4=77cf0518494d basic-5=c6736b70020a basic-6=5aa003791695 basic-7=570d049fa41f items-1=3d822e4b6552 items-2=9cfab422c029 items-3=f046f86c2e2c items-4=a7413062a369 items-5=924fdcb8b7ae items-6=e21213a51b0a items-7=f5c4c95d8b6f icon-1=cbfce4489520 icon-2=07bf0147656b icon-3=8495984ca0e7 icon-4=10af908ff627 icon-5=46b7bc7de3f0 icon-6=066dab740027 icon-7=e776e8018908 size-1=3fefaf60a19f size-2=8f360f0fbe82 size-3=fe7ca39008ea size-4=2307fe0935e7 size-5=ca19bb740223 size-6=2d6f00a8641b size-7=30b0ebce5077 card-1=9a32628752bd card-2=84639e1ff764 card-3=5f163d7fb3bd card-4=dc3ca0351bfa card-5=047c22bd0357 card-6=7cedc2e6d15f card-7=9a4479429071 editable-1=0f767444521a editable-2=9ca6dca23c8a editable-3=c78a70d49486 editable-4=095c1b94257b editable-5=f5c6fe0fcac9 editable-6=3e8d037dd1b4 editable-7=144a9c781f8a editable-8=8edb2b8e2f14 many-1=544979a00334 many-2=1809e6db39ef many-3=2ba5fa472a73 many-4=efc18aa7ff8e many-5=a9c748e3139a many-6=bb410c120164 many-7=f7c8df47eab9 many-8=9207f0fc7c71 more-1=088dd9c9fa4a more-2=ff533eef981d more-3=a9b5fae379e3 more-4=2a4cd800b8af more-5=1a8c76051996 more-6=77c0bfb584ee more-7=79de3ca2a497 more-8=f78fc708dbec placement-1=4f447e674ace placement-2=749fdd60601d placement-3=06ed1305a23a placement-4=ec3dbeab4bc9 placement-5=9bf648c556d0 placement-6=a65446dcf797 placement-7=87f50d840600 centered-1=3f250740e5da centered-2=abfb7ac500c3 centered-3=c3ac8a16dc1b centered-4=d53cbcf5f632 centered-5=65d3f24014cc centered-6=45b7b82ebbe3 centered-7=e48573b54326 indicator-1=67e4a8e91fc3 indicator-2=099944c11eab indicator-3=ab6a73feae7a indicator-4=de3544bd25e4 indicator-5=49ef3e613b86 indicator-6=9addda49e161 indicator-7=0ac4f08ac5f7 extra-1=b468d68eb30a extra-2=c0ed2e47028d extra-3=2c57577b6344 extra-4=b631019d8c66 extra-5=4a35a1776758 extra-6=f483b44b017f extra-7=e87e05a19848 bar-1=2c4d7b4c9e02 bar-2=573fd054ea7c bar-3=b9c4d03b55e0 bar-4=be4e959f1604 bar-5=a4914824ca84 bar-6=10111d8cf5de bar-7=907cf6b71c6c panels-1=233c15695924 panels-2=3a5cc5a2bf8f panels-3=4dbfe27dfa78 panels-4=c98636aa4e61 panels-5=b3de9a383888 panels-6=f09927a72acc panels-7=3d1ebb652280 guard-1=1a90c8032fcc guard-2=adafea9aafbf guard-3=28bebc110b84 guard-4=20598f4a14e2 guard-5=a1ea785e75dd guard-6=ea605fd8c1a9 guard-7=39452f831906 guard-8=5176ab0d47ab semantic-1=ca9e17f30d28 semantic-2=877b2cd4b508 semantic-3=01e67ebf952a semantic-4=e060300a2617 semantic-5=053a2dba787a semantic-6=4ed50dc84374 semantic-7=1f5261f8b98e icons-1=619dbd97ce05 icons-2=feffa462fc7a icons-3=26f852ae2e88 icons-4=20af27b30fd0 icons-5=b49cb1b2a13d icons-6=36272e8572fd icons-7=8a44642dd2cc bar-8=b794c278d88e many-9=f324d7b2daf7 p-items-odd=827ef05bbf96 p-items-live=bb99efa8a990 p-children-live=783b3c94d34a p-children-empty=7a3e08c0a017 p-key-text=4a65bcc21055 p-key-wrong=5192f4fb3769 p-type-wrong=be569d83e8e4 p-type-live=ecab30ada524 p-size-wrong=5b29cd4a6adc p-size-live=d4a911c0dda7 p-placement-wrong=3d244b54b531 p-placement-many=a2af58ff4eca p-centered-many=56fc7535d8b3 p-centered-live=58e99de648a1 p-gutter=80249aaaf680 p-gutter-live=2d5bb1bc8d94 p-bar-style=5fe5d09e5f72 p-bar-style-live=d0f376445263 p-extra-long=9e4fa780dcf8 p-extra-live=ac6466c89e7e p-animated-mid=5cf77cf41fe7 p-animated-odd=5ddf0c323619 p-indicator-size=374959e7c4e1 p-indicator-live=b40961a288c4 p-hide-add=67e2a25422f2 p-hide-add-empty=ba66075a20c4 p-addIcon-text=6a7b0a32a3f1 p-addIcon-live=9792c34ac95d p-removeIcon-text=d97f7e221221 p-removeIcon-live=6ec12206b5f3 p-destroy-live=b7fa9f0c4722 p-destroy-one=12868437dece p-more-keys=2e105c5e11d0 p-more-wrong=49f843e56832 p-render-live=87b9053c032f p-render-narrow=cd14e808a3a4 p-class-live=fdf3955cb07f p-class-empty=92d832f57c70 p-styles-color=85e3d53bec87 p-styles-live=076cd215132c p-i-key=bc949b94c34c p-i-key-live=33d80b694c31 p-i-label=2f5c9143e92d p-i-label-numbers=3f525995a6d0 p-i-label-live=ab3fc065e972 p-i-icon=cf14114a487b p-i-icon-live=60e515972da1 p-i-children=25e40841e120 p-i-children-live=6ab71a726958 p-i-disabled=d882bc36f09d p-i-disabled-live=ac1e98e66f6b p-i-closable=2146c17eeb01 p-i-closable-odd=5240ba64ced1 p-i-close-icon=bf81d623c1b6 p-i-close-icon-live=9b9cad3d85eb p-i-force=659a3c1b9206 p-i-force-many=4dbaf58fe71d p-i-destroy=55cfa9c27a5d p-i-destroy-live=1b8c68842865 p-items-counter=bc49ba7ae9b9 p-more-tap=4f9bd9fe23fb p-more-remove=b48d243e335d p-active-motion=977c6f4704b3 p-placement-turn=f9c44018fceb layout-page=94a221f64d4d layout-row=2894828e5ed8 -->
