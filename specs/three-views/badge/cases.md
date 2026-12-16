# Three views: Badge, scenarios

The scenarios of the check by eye: `typical` (the usual use), `middle` (a use in between) and `edge` (an attempt to
break it), first the usual, then the middle, then the edge. An edge scenario names its attacks, as
`edge [long-text, paste]`; the attacks are those of `scripts/three-views.mjs` (ATTACKS). At least: an example has
2 typical, 1 middle and 3 edge scenarios with 3 different attacks; a property or a method that shows something has
1 typical and 2 edge scenarios with 2 different attacks. `Covers` names what a scenario checks: `basic` (an
example), `value` (api) (a property of a table), `focus` (method); one scenario may cover several. The steps are in
`steps.mjs`; `npm run three-views:cases` runs them in the ten views and makes a sheet of pictures per scenario.
`Result` is `ok` or the number of a fault described under "Found" of `blocks.md`; no fault found is a fine result.

| Id | Level | Covers | Case | Expected | Result |
| --- | --- | --- | --- | --- | --- |
| basic-1 | typical | `basic`, `count` (api), `showZero` (api), `children` (api) | Look at the four marks | 5, nothing, 0, a clock on the corner of the box | ok |
| basic-2 | typical | `basic`, `count` (api), `showZero` (api), `children` (api) | Read the tooltips and the spoken texts | 5 and 0 are read once, the clock and the hidden zero say nothing | ok |
| basic-3 | middle | `basic` | Change the theme of the site while the example is shown | the fills, the rings and the texts take the colors of the other theme | ok |
| basic-4 | edge [rtl] | `basic`, `count` (api), `showZero` (api), `children` (api) | The example in `dir="rtl"` | the marks go to the left corner, the ribbons and the texts turn over, nothing is cut | ok |
| basic-5 | edge [forced-colors] | `basic`, `count` (api), `showZero` (api), `children` (api) | The example in forced colors | every mark keeps a border or a filled dot, and its text is readable | ok |
| basic-6 | edge [zoom-200, large-font] | `basic`, `count` (api), `showZero` (api), `children` (api) | Zoom of 200 % (half of the width, not under 320 px) | one column, nothing is cut or overlapping | ok |
| standalone-1 | typical | `standalone`, `count` (api), `color` (api), `showZero` (api) | Look at the numbers in the line and after the switch | the numbers are centered on the line of text | ok |
| standalone-2 | typical | `standalone`, `count` (api), `color` (api), `showZero` (api) | Press the switch | the first number becomes 0, the other two go | ok |
| standalone-3 | middle | `standalone` | Change the theme of the site while the example is shown | the fills, the rings and the texts take the colors of the other theme | ok |
| standalone-4 | edge [rtl] | `standalone`, `count` (api), `color` (api), `showZero` (api) | The example in `dir="rtl"` | the marks go to the left corner, the ribbons and the texts turn over, nothing is cut | B3 |
| standalone-5 | edge [forced-colors] | `standalone`, `count` (api), `color` (api), `showZero` (api) | The example in forced colors | every mark keeps a border or a filled dot, and its text is readable | ok |
| standalone-6 | edge [zoom-200, large-font] | `standalone`, `count` (api), `color` (api), `showZero` (api) | Zoom of 200 % (half of the width, not under 320 px) | one column, nothing is cut or overlapping | ok |
| overflow-1 | typical | `overflow`, `overflowCount` (api), `count` (api) | Look at the four numbers | 99, 99+, 10+, 999+ | ok |
| overflow-2 | typical | `overflow`, `overflowCount` (api), `count` (api) | Read the tooltips and the spoken texts | 99, 100, 99 and 1000: the whole numbers | ok |
| overflow-3 | middle | `overflow` | Change the theme of the site while the example is shown | the fills, the rings and the texts take the colors of the other theme | ok |
| overflow-4 | edge [rtl] | `overflow`, `overflowCount` (api), `count` (api) | The example in `dir="rtl"` | the marks go to the left corner, the ribbons and the texts turn over, nothing is cut | B3 |
| overflow-5 | edge [forced-colors] | `overflow`, `overflowCount` (api), `count` (api) | The example in forced colors | every mark keeps a border or a filled dot, and its text is readable | ok |
| overflow-6 | edge [zoom-200, large-font] | `overflow`, `overflowCount` (api), `count` (api) | Zoom of 200 % (half of the width, not under 320 px) | one column, nothing is cut or overlapping | ok |
| dot-1 | typical | `dot`, `dot` (api), `title` (api), `children` (api) | Look at the dots on an icon, a text and a box | a dot of 6 px on each corner | ok |
| dot-2 | typical | `dot`, `dot` (api), `title` (api), `children` (api) | Read the tooltips and the spoken texts | the dot on the icon is read by its title, the other two say nothing | ok |
| dot-3 | middle | `dot` | Change the theme of the site while the example is shown | the fills, the rings and the texts take the colors of the other theme | ok |
| dot-4 | edge [rtl] | `dot`, `dot` (api), `title` (api), `children` (api) | The example in `dir="rtl"` | the marks go to the left corner, the ribbons and the texts turn over, nothing is cut | ok |
| dot-5 | edge [forced-colors] | `dot`, `dot` (api), `title` (api), `children` (api) | The example in forced colors | every mark keeps a border or a filled dot, and its text is readable | ok |
| dot-6 | edge [zoom-200, large-font] | `dot`, `dot` (api), `title` (api), `children` (api) | Zoom of 200 % (half of the width, not under 320 px) | one column, nothing is cut or overlapping | ok |
| dynamic-1 | typical | `dynamic`, `count` (api), `dot` (api) | Press More twice | 7, the box and the buttons stay | ok |
| dynamic-2 | typical | `dynamic`, `count` (api), `dot` (api) | Press Less until zero | the mark goes, the box and the buttons stay | ok |
| dynamic-3 | middle | `dynamic` | Press Random, then turn the dot off and on | a number under 100; it does not change with the dot | ok |
| dynamic-4 | edge [rapid, double-click] | `dynamic`, `count` (api), `dot` (api) | Press More fifteen times as fast as a script can | 20, one digit in each place | ok |
| dynamic-5 | edge [keyboard-only] | `dynamic` | Press More and the switch with Enter and Space | 6, no dot, the focus ring is whole | ok |
| dynamic-6 | edge [mid-animation, live-change] | `dynamic`, `count` (api), `dot` (api) | With motion on: to zero, and More while the mark still shrinks | 1, whole and not faded, when the motion ends | ok |
| dynamic-7 | edge [forced-colors] | `dynamic`, `count` (api), `dot` (api) | The example in forced colors | every mark keeps a border or a filled dot, and its text is readable | ok |
| link-1 | typical | `link`, `title` (api), `count` (api), `children` (api) | Read the names of the links | "Inbox 5 unread messages", "Archive 5"; no tooltip on the second, the number in the one of the button | ok |
| link-2 | typical | `link`, `title` (api), `count` (api), `children` (api) | Press Read all | the mark goes, the button stays in its place | ok |
| link-3 | middle | `link` | Walk the links and the button with Tab | the focus ring goes around the whole link; the mark of the link itself lies over one corner of it | ok |
| link-4 | edge [keyboard-only] | `link` | Press Read all with Space | the mark goes, the focus stays on the button | ok |
| link-5 | edge [forced-colors] | `link`, `title` (api), `count` (api), `children` (api) | The example in forced colors | every mark keeps a border or a filled dot, and its text is readable | ok |
| link-6 | edge [zoom-200, large-font] | `link`, `title` (api), `count` (api), `children` (api) | Zoom of 200 % (half of the width, not under 320 px) | one column, nothing is cut or overlapping | ok |
| offset-1 | typical | `offset`, `offset` (api) | Look at the three marks | to the right and down, in the middle, to the left | ok |
| offset-2 | typical | `offset`, `offset` (api) | Measure the middle one | its center is the center of the box | ok |
| offset-3 | middle | `offset` | Change the theme of the site while the example is shown | the fills, the rings and the texts take the colors of the other theme | ok |
| offset-4 | edge [rtl] | `offset`, `offset` (api) | The example in `dir="rtl"` | the marks go to the left corner, the ribbons and the texts turn over, nothing is cut | ok |
| offset-5 | edge [forced-colors] | `offset`, `offset` (api) | The example in forced colors | every mark keeps a border or a filled dot, and its text is readable | ok |
| offset-6 | edge [zoom-200, large-font] | `offset`, `offset` (api) | Zoom of 200 % (half of the width, not under 320 px) | one column, nothing is cut or overlapping | ok |
| size-1 | typical | `size`, `size` (api) | Look at both rows | 20 px and 14 px high, the digits in the middle | ok |
| size-2 | typical | `size`, `size` (api) | Measure the marks | the heights are 20 and 14, the boxes 40 by 40 | ok |
| size-3 | middle | `size` | Change the theme of the site while the example is shown | the fills, the rings and the texts take the colors of the other theme | ok |
| size-4 | edge [rtl] | `size`, `size` (api) | The example in `dir="rtl"` | the marks go to the left corner, the ribbons and the texts turn over, nothing is cut | B3 |
| size-5 | edge [forced-colors] | `size`, `size` (api) | The example in forced colors | every mark keeps a border or a filled dot, and its text is readable | B7 |
| size-6 | edge [zoom-200, large-font] | `size`, `size` (api) | Zoom of 200 % (half of the width, not under 320 px) | one column, nothing is cut or overlapping | ok |
| status-1 | typical | `status`, `status` (api), `text` (api), `title` (api) | Look at the dots with a text, without one and on a box | five colors, the dot on the middle of its line | ok |
| status-2 | typical | `status`, `status` (api), `text` (api), `title` (api) | Read the dots without a text | each one that stands alone is read by its title, the ones on a box say nothing | ok |
| status-3 | middle | `status` | Change the theme of the site while the example is shown | the fills, the rings and the texts take the colors of the other theme | ok |
| status-4 | edge [rtl] | `status`, `status` (api), `text` (api), `title` (api) | The example in `dir="rtl"` | the marks go to the left corner, the ribbons and the texts turn over, nothing is cut | ok |
| status-5 | edge [forced-colors] | `status`, `status` (api), `text` (api), `title` (api) | The example in forced colors | every mark keeps a border or a filled dot, and its text is readable | ok |
| status-6 | edge [zoom-200, large-font] | `status`, `status` (api), `text` (api), `title` (api) | Zoom of 200 % (half of the width, not under 320 px) | one column, nothing is cut or overlapping | ok |
| colorful-1 | typical | `colorful`, `color` (api), `text` (api), `styles` (api) | Look at the presets and the CSS colors | black text on the light fills, white on the dark ones | ok |
| colorful-2 | typical | `colorful`, `color` (api), `text` (api), `styles` (api) | Measure the contrast of every number | white is never under 3:1, black everywhere else | ok |
| colorful-3 | middle | `colorful` | Change the theme of the site while the example is shown | the fills, the rings and the texts take the colors of the other theme | ok |
| colorful-4 | edge [rtl] | `colorful`, `color` (api), `text` (api), `styles` (api) | The example in `dir="rtl"` | the marks go to the left corner, the ribbons and the texts turn over, nothing is cut | B3 |
| colorful-5 | edge [forced-colors] | `colorful`, `color` (api), `text` (api), `styles` (api) | The example in forced colors | every mark keeps a border or a filled dot, and its text is readable | ok |
| colorful-6 | edge [zoom-200, large-font] | `colorful`, `color` (api), `text` (api), `styles` (api) | Zoom of 200 % (half of the width, not under 320 px) | one column, nothing is cut or overlapping | ok |
| ribbon-1 | typical | `ribbon`, `text` (ribbon), `color` (ribbon), `placement` (ribbon), `children` (ribbon) | Look at the five ribbons | 8 px past the card, with a fold; the long one ends with an ellipsis | ok |
| ribbon-2 | typical | `ribbon`, `text` (ribbon), `color` (ribbon), `placement` (ribbon), `children` (ribbon) | Measure the ribbons against their cards | none is wider than its card | ok |
| ribbon-3 | middle | `ribbon` | Change the theme of the site while the example is shown | the fills, the rings and the texts take the colors of the other theme | ok |
| ribbon-4 | edge [rtl] | `ribbon`, `text` (ribbon), `color` (ribbon), `placement` (ribbon), `children` (ribbon) | The example in `dir="rtl"` | the marks go to the left corner, the ribbons and the texts turn over, nothing is cut | ok |
| ribbon-5 | edge [forced-colors] | `ribbon`, `text` (ribbon), `color` (ribbon), `placement` (ribbon), `children` (ribbon) | The example in forced colors | every mark keeps a border or a filled dot, and its text is readable | ok |
| ribbon-6 | edge [zoom-200, large-font] | `ribbon`, `text` (ribbon), `color` (ribbon), `placement` (ribbon), `children` (ribbon) | Zoom of 200 % (half of the width, not under 320 px) | one column, nothing is cut or overlapping | ok |
| semantic-1 | typical | `semantic`, `classNames` (api), `styles` (api), `styles` (ribbon), `color` (ribbon) | Look at the changed parts | a square mark; a light ribbon with a blue bold text | ok |
| semantic-2 | typical | `semantic`, `classNames` (api), `styles` (api), `styles` (ribbon), `color` (ribbon) | Read the classes and the styles of the parts | the class and the styles are on the part they name | ok |
| semantic-3 | middle | `semantic` | Change the theme of the site while the example is shown | the fills, the rings and the texts take the colors of the other theme | ok |
| semantic-4 | edge [rtl] | `semantic`, `classNames` (api), `styles` (api), `styles` (ribbon), `color` (ribbon) | The example in `dir="rtl"` | the marks go to the left corner, the ribbons and the texts turn over, nothing is cut | ok |
| semantic-5 | edge [forced-colors] | `semantic`, `classNames` (api), `styles` (api), `styles` (ribbon), `color` (ribbon) | The example in forced colors | every mark keeps a border or a filled dot, and its text is readable | ok |
| semantic-6 | edge [zoom-200, large-font] | `semantic`, `classNames` (api), `styles` (api), `styles` (ribbon), `color` (ribbon) | Zoom of 200 % (half of the width, not under 320 px) | one column, nothing is cut or overlapping | ok |
| v-count | edge [negative, huge, wrong-value] | `basic`, `count` (api), `overflowCount` (api) | `count` is -5, 1e21, 1.5, NaN, "007", " "; `overflowCount` is 0 and -1 | -5, 99+, 1.5, NaN, 007, nothing for the space; no error; nothing breaks out of the mark | B4 |
| v-text | edge [long-text, no-spaces, emoji] | `status`, `text` (api), `count` (api) | A long text of a status, one of 80 letters without a space, emoji; a long word as `count` | the text wraps in the box, the dot stays on the first line; the word is one line | ok |
| v-empty | edge [empty, only-spaces] | `dot`, `text` (api), `title` (api), `text` (ribbon), `count` (api) | Empty strings in `count`, `text` and `title`, spaces in `text`, a ribbon with no text and one of spaces | no empty mark and no empty ribbon, no error | B8 |
| v-live | edge [live-change, rapid] | `size`, `size` (api), `status` (api), `offset` (api), `placement` (ribbon), `color` (api), `color` (ribbon) | Change every property in turn, every 100 ms, for three seconds | the last values are drawn, no error | ok |
| v-color | edge [wrong-value] | `colorful`, `color` (api), `color` (ribbon) | `color` is "nope", "", "transparent", "currentColor", "var(--ads-color-primary)" | the default look for all but the variable, the digit readable on it, no error | B5, B9 |
| v-ribbon | edge [long-text, emoji, rtl] | `ribbon`, `text` (ribbon), `children` (ribbon), `placement` (ribbon) | A ribbon with emoji, with Arabic, on a card of 60 px, with no card, on both sides at once | never wider than the card; on a card of no height it stays readable | ok |
| v-nested | edge [many-items, disabled-mix] | `basic`, `children` (api), `classNames` (api) | A badge in a badge, on a disabled button, in an inline text of two lines, 200 badges | each mark on its own corner | B6 |
| v-ribbon-start | middle | `ribbon`, `placement` (ribbon), `text` (ribbon) | A long text with `placement="start"`, in both directions | 8 px past the side of the start, not wider than the card, an ellipsis | ok |
| v-ribbon-color | middle | `ribbon`, `semantic`, `color` (ribbon), `styles` (ribbon) | A preset with a text color of `styles.content`, a CSS color with a `top` of `styles.indicator`, `transparent` | the own text and place win; `transparent` is the default look | ok |
| v-ribbon-snippet | middle | `ribbon`, `text` (ribbon) | `text` is a snippet: an icon with a short text, and with one too long | the icon on the line of the text; the long one ends with an ellipsis | ok |
| v-ribbon-side | middle | `ribbon`, `placement` (ribbon), `text` (ribbon) | A button turns the side and the text, once and twenty times more | the ribbon changes its side; the card and the button do not move | ok |
| v-ribbon-children | middle | `ribbon`, `children` (ribbon) | Over a picture, over a card that is a link, over a card with a button | readable on the picture; 8 px past each card | ok |
