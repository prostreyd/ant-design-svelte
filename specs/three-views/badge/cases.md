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
| p-count | edge [empty, only-spaces, long-text, rtl, zero, negative, huge, wrong-value] | `count` (api) | "", spaces, 0, -5, 123456789, 1e21, 1.5, NaN, "007", a word, a word in Arabic, a long text | no mark for the first three; -5, 99+, 99+, 1.5, NaN, 007; each text as it is, on one line | B4 |
| p-overflow-count | edge [zero, negative, huge] | `overflowCount` (api) | 5 over 0 and over -1; 999999 and 1000001 over 1000000; 99 over 99 | 0+, -1+, 999999, 1000000+, 99 | ok |
| p-show-zero | edge [zero, live-change, rapid] | `showZero` (api) | 0 and "0", `showZero` turned off and on, 22 times in all; 0 alone without it | the marks go and come back, the boxes do not move; nothing alone | ok |
| p-dot | edge [live-change, rapid] | `dot` (api) | `dot` with a `count`, turned off and on, 22 times in all; `dot` with a 0 | the dot wins over the number, which comes back without it; a 0 hides the dot; each dot is 6 px | ok |
| p-status | edge [wrong-value, live-change, rapid] | `status` (api) | A wrong status; a status changed 23 times | a grey dot for the wrong one; the dots have the color of the last status | ok |
| p-text | edge [empty, only-spaces, long-text, no-spaces, rtl] | `text` (api) | "", spaces, a long text, 80 letters without a space, Arabic in `dir="rtl"` | the dot alone for the first two; the long ones wrap in the box, the dot on the first line | ok |
| p-color | edge [wrong-value, transparent, current-color] | `color` (api) | "nope", "", spaces, "transparent", "currentColor", a variable, "gold", "#fff", "#000" | the default look for the first five; every number readable on its fill | B5, B9 |
| p-size | edge [wrong-value, live-change] | `size` (api) | A wrong size; medium turned into small | 20 px for the wrong one; 14 px after the turn, the box does not move | ok |
| p-offset | edge [zero, negative, wrong-value] | `offset` (api) | none, [0, 0], [-10, 10], ['-50%', '50%'], ['x', 'y'] | on the corner, on it, 10 px in, on the middle, on the corner | ok |
| p-title | edge [empty, only-spaces, long-text, rtl] | `title` (api) | none, "", spaces, null, false, a long one, Arabic; a dot with spaces | the number is heard unless the title has words, and only words or no title at all give a tooltip; the dot says nothing | B10 |
| p-children | edge [disabled-mix, many-items] | `children` (api) | A badge in a badge, a disabled button, a word in a text of two lines, a hundred boxes | each mark on its own corner | B6 |
| p-class-names | edge [wrong-value, live-change] | `classNames` (api) | Classes of both parts and of one that does not exist, then none; an empty object | each class on its part, the third nowhere, all gone after the turn | ok |
| p-styles | edge [wrong-value, live-change] | `styles` (api) | A fill and a padding of one's own over `color`, then none; a wrong value | the own ones win and go away; the wrong one changes nothing, the number stays readable | ok |
| r-text | edge [empty, only-spaces, long-text, no-spaces, rtl, emoji] | `text` (ribbon) | "", spaces, a tab, none; a long text, 80 letters without a space, Arabic in `dir="rtl"`, emoji | no ribbon for the first four; the others on one line, not wider than the card, 8 px past its end | B8 |
| r-color | edge [wrong-value, transparent, current-color] | `color` (ribbon) | "nope", "", "transparent", "currentColor", a variable, "gold", "#ffe58f", "#000" | the default look for the first four; every text readable on its fill | B5, B9 |
| r-placement | edge [wrong-value, rtl, live-change, rapid] | `placement` (ribbon) | A wrong side, two ribbons on both sides, a side turned 21 times, the start in `dir="rtl"` | the end for the wrong one; each 8 px past its side; the cards do not move | ok |
| r-children | edge [disabled-mix, no-items, many-items] | `children` (ribbon) | A card of 60 px, no card, a disabled button, thirty cards | never wider than the card, 8 px past it; readable with no card | ok |
| r-styles | edge [wrong-value, live-change] | `styles` (ribbon) | Styles of the three parts over `color`, then none; a wrong `top` | the own ones win and go away; the wrong one changes nothing | ok |
| v-live | edge [live-change, rapid] | `count` (api), `size` (api), `color` (api), `offset` (api), `status` (api), `text` (api), `text` (ribbon), `color` (ribbon), `placement` (ribbon) | Every property changed at once, thirty times, every 60 ms | the last values are drawn, no error | ok |
| v-ribbon-start | middle | `ribbon`, `placement` (ribbon), `text` (ribbon) | A long text with `placement="start"`, in both directions | 8 px past the side of the start, not wider than the card, an ellipsis | ok |
| v-ribbon-color | middle | `ribbon`, `semantic`, `color` (ribbon), `styles` (ribbon) | A preset with a text color of `styles.content`, a CSS color with a `top` of `styles.indicator` | the own text and place win | ok |
| v-ribbon-snippet | middle | `ribbon`, `text` (ribbon) | `text` is a snippet: an icon with a short text, and with one too long | the icon on the line of the text; the long one ends with an ellipsis | ok |
| v-ribbon-children | middle | `ribbon`, `children` (ribbon) | Over a picture, over a card that is a link, over a card with a button | readable on the picture; 8 px past each card | ok |

<!-- three-views runs: basic-1=3e9975d69619 basic-2=03877398482d basic-3=e4af682ce557 basic-4=131d4b56223a basic-5=184a40cfb94a basic-6=3a1ee3b4e026 standalone-1=1f8638acaac0 standalone-2=a6a83c6c999f standalone-3=3f1c0a207358 standalone-4=c5b703a8f0d8 standalone-5=5c197e194dcd standalone-6=19a68caa4371 overflow-1=7b1b59ea422c overflow-2=3f0388f80769 overflow-3=1ea18423a4e8 overflow-4=dc0e62a4edde overflow-5=36fb0fece0ce overflow-6=83d447a7b118 dot-1=c5c8b6e88a2f dot-2=0bb476d729c5 dot-3=55c1fb4343d5 dot-4=14a971ddefb2 dot-5=0c18873934cf dot-6=e6f242174993 dynamic-1=b1ee4268a228 dynamic-2=75eb39351df1 dynamic-3=a86ba0d8f3ad dynamic-4=4f5fe68560db dynamic-5=818b47a681d6 dynamic-6=5dbcbadb51e0 dynamic-7=96b0213c602b link-1=ea5e37c2ad05 link-2=28b714c202c3 link-3=0b7cac7b8e17 link-4=c79ad6d724cd link-5=07f9786d92fd link-6=90788c877eff offset-1=7d0bdf0c1edf offset-2=498953b8347e offset-3=8a130bd69de1 offset-4=3a86ce0a2370 offset-5=300ab59f1198 offset-6=f9a062f97c94 size-1=496907465b18 size-2=050b4aeb9061 size-3=c8c8f678bd6a size-4=bc6d7d1effc1 size-5=d5e0c8a84c6a size-6=87ce299e2b6c status-1=b9902e05518a status-2=8daf39d7c068 status-3=939e1cf33ce7 status-4=e08b14c4e9d7 status-5=7c3cfcdb6fa6 status-6=95ff46a7b445 colorful-1=1139adf8338d colorful-2=6e4b3c03748e colorful-3=e6bf38307b14 colorful-4=0b61a9137b0d colorful-5=7d4e40e8c3c1 colorful-6=c10ef155d2f6 ribbon-1=46dd9bdc2338 ribbon-2=363cf3a93930 ribbon-3=2c554c2e2f8f ribbon-4=3e33ac55add0 ribbon-5=f68ae52f41b7 ribbon-6=00bfa28eee54 semantic-1=3c944a4936c4 semantic-2=bf361c041f51 semantic-3=caade2401fe9 semantic-4=e47ca637a853 semantic-5=868ca8ce6e03 semantic-6=db50c81553a7 p-count=73c0579e0c7f p-overflow-count=e50fb0eb522a p-show-zero=220c0de3056d p-dot=714c54aada83 p-status=68a221be9dcd p-text=00022ff24d53 p-color=a98ccbabd963 p-size=f620eeaa7ee3 p-offset=cf968f8a19e8 p-title=631cfaff79c7 p-children=d3036ddb40c1 p-class-names=73f86625783f p-styles=e06b673d193a r-text=f076d570a3e2 r-color=4cd2f339e031 r-placement=fa3cc4751cab r-children=d16a27152bd1 r-styles=eea949dc8a09 v-live=239f59eff765 v-ribbon-start=a1461ebae3ab v-ribbon-color=39bb905c082b v-ribbon-snippet=251389a989d0 v-ribbon-children=6206322a6849 -->
