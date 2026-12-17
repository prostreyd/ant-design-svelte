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

<!-- three-views runs: basic-1=1fa3e21a1ad2 basic-2=53594d354662 basic-3=801bba39e256 basic-4=f7cc904ea118 basic-5=89ebf6a6abd6 basic-6=fe927c4d9b5a basic-7=636223ad192d items-1=0bdad5b402ff items-2=9d231545b0e1 items-3=e24b81cfc860 items-4=5b94dd81a6bb items-5=517150a430cb items-6=183c93865653 items-7=a7678af6a25d icon-1=ec83db6e71a6 icon-2=8d9115d162fa icon-3=760711544235 icon-4=66767a4ad4ac icon-5=02e971e1bb4c icon-6=892e8883dd77 icon-7=ba456073e520 size-1=d535d7548e37 size-2=3062b349ae9e size-3=e12cca50142b size-4=bcb9d7db7475 size-5=6c7540606cff size-6=127a426c2680 size-7=02b64f7c03c2 card-1=2ce8a0dc2c4d card-2=26dee6e3d3d3 card-3=a93d78665cd8 card-4=0b4b338c5c73 card-5=0a2ee0b9d0db card-6=08075bded292 card-7=2b4fc4bb5c3b editable-1=3697902d445e editable-2=336e33883f63 editable-3=06c5aa6b9cb1 editable-4=50169c1ed094 editable-5=6afb445b1c94 editable-6=4af36fdca805 editable-7=793a5168b28e editable-8=6071a944baca many-1=c690f8176a7a many-2=6e6329adaf74 many-3=5d5d49a69201 many-4=9e344e6e7cd2 many-5=984f8d0207c8 many-6=eec17f523a62 many-7=d5f8583d3c87 many-8=412a5b7f8aea more-1=a2f2c699a02f more-2=bc722bd4d6d3 more-3=b0e85967c163 more-4=149b1518c982 more-5=042ca1466e50 more-6=e81128ebcd7e more-7=0f010325d429 more-8=925a2a77ab73 placement-1=c946dc1dfad4 placement-2=9e303a190edb placement-3=8ec191a1c2e4 placement-4=a8f6c3419f60 placement-5=f51af6d27ba3 placement-6=d60b70b1b970 placement-7=3374aeb02594 centered-1=e162005049db centered-2=2e8261ee5f3a centered-3=2c3e02cf9540 centered-4=d2f52334e8a7 centered-5=58f971fae2a9 centered-6=a13c1b45ba7d centered-7=a5b2f38ffca3 indicator-1=0221eec4c223 indicator-2=209d5427bac4 indicator-3=7c20f05ee79b indicator-4=71fae5774d0a indicator-5=0b781482998d indicator-6=f160c39bd953 indicator-7=f126067d9055 extra-1=e8f1f767af99 extra-2=5100045a2baa extra-3=4ab249743127 extra-4=7f4c6ff0a09f extra-5=d172404e0e96 extra-6=51d3e7e40e73 extra-7=192035bbb8ac bar-1=32ab847afff7 bar-2=c6684b2ba86c bar-3=1a06eec6bd5c bar-4=ffc3eaf99de2 bar-5=01620d204e95 bar-6=2b181e7a5653 bar-7=69de8d9a0f03 panels-1=54bbff5ae11f panels-2=3785805f932f panels-3=855f99afe8b8 panels-4=6463dd0e6193 panels-5=7a227994638c panels-6=87d61f903215 panels-7=9b4ce879ef46 guard-1=5812f85fff28 guard-2=80fd74e0363d guard-3=e772422c2847 guard-4=f076188b9e37 guard-5=36928f6defc6 guard-6=52cb79fe21ef guard-7=9844a7e98f6a guard-8=db509c0e8719 semantic-1=10fd577f47d1 semantic-2=ee6a1f225af8 semantic-3=a54f99cd26b0 semantic-4=f8a8a2db2a4a semantic-5=e3fa4807e955 semantic-6=a5ab1d226f7e semantic-7=6feace64b2e8 icons-1=3d3da33622ce icons-2=7e32dc711613 icons-3=ce036cbe7b84 icons-4=b229d5976d3f icons-5=4e12daac83d6 icons-6=77688f3ffefb icons-7=8d85f82b282e bar-8=fd1d41ad5914 many-9=b2c27a29cc2a p-items-odd=2ec79c8ce78a p-items-live=29fc9f9feeb8 p-children-live=cef72f19f350 p-children-empty=11fb5d03f12b p-key-text=6683d44852de p-key-wrong=43b505373f5d p-type-wrong=b89b52251d8d p-type-live=e5cecff0afad p-size-wrong=2e34c687b0ba p-size-live=80890d5d5fec p-placement-wrong=c0339f234248 p-placement-many=e09d7380f767 p-centered-many=580acbeab343 p-centered-live=75310f5b4991 p-gutter=e336dc883098 p-gutter-live=903aeddfb2de p-bar-style=8776feb2b131 p-bar-style-live=21bad4d439ad p-extra-long=ea23bebae222 p-extra-live=51e7ae1d898a p-animated-mid=b0827724dbbe p-animated-odd=a64a811527d3 p-indicator-size=b6e7c0d2fa9a p-indicator-live=2d6c729a5880 p-hide-add=2ace2f1c73f9 p-hide-add-empty=004b534e5ad4 p-addIcon-text=238aaf351884 p-addIcon-live=30dae5cdcfd0 p-removeIcon-text=0a7c7b421bec p-removeIcon-live=9078a764978f p-destroy-live=aeb010300017 p-destroy-one=9595ee2bf00a p-more-keys=5a7fb7ee31dd p-more-wrong=29d6ccc49290 p-render-live=f6afea56f6a8 p-render-narrow=25ea67a2b710 p-class-live=d33766d969e4 p-class-empty=6aa2b6f84a90 p-styles-color=cad98c5e9c76 p-styles-live=9ad48d5dcd62 p-i-key=e2de9a04d25b p-i-key-live=f3d5c8189c5a p-i-label=2c156775f0d5 p-i-label-numbers=27b524e45f38 p-i-label-live=15ae9ae6a184 p-i-icon=629767ff8ee5 p-i-icon-live=12301ea3b973 p-i-children=6c3aa39ad562 p-i-children-live=a958c76eada8 p-i-disabled=2939295e9e33 p-i-disabled-live=66dcb293447d p-i-closable=83f0bb60dd9a p-i-closable-odd=dc0595476a49 p-i-close-icon=91dcff5090a9 p-i-close-icon-live=5dff412711ac p-i-force=d4175beef364 p-i-force-many=4e46bba4c655 p-i-destroy=92517c7b637e p-i-destroy-live=bce5742f5747 p-items-counter=ade8dd860046 p-more-tap=0c233aa2140e p-more-remove=67408bafb9cc p-active-motion=164c9fdfa05d p-placement-turn=a715db88c4e4 layout-page=b7aeba1ca88c layout-row=8405a255ef49 -->
