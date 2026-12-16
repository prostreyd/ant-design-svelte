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

<!-- three-views runs: basic-1=296c2ecd0735 basic-2=f9416bf6b3b8 basic-3=77ffbe28312c basic-4=4d751ced4c82 basic-5=2d9afa7f0a41 basic-6=cc9178d29f53 standalone-1=602b80fda3db standalone-2=a027c5dc8fe2 standalone-3=0acc1eae5b1f standalone-4=4a0323d936fe standalone-5=0d9c9315c8af standalone-6=2092b2daaef1 overflow-1=45b9f9b306e8 overflow-2=ce7479636469 overflow-3=bf5290dc1c51 overflow-4=f2c42260f7e9 overflow-5=6e1e1b68b2b2 overflow-6=75581f1350f8 dot-1=1eb26420e4e3 dot-2=fc762cdc5c46 dot-3=933ac95c5357 dot-4=cfbc1c039616 dot-5=a9eb79041e14 dot-6=cab522338c69 dynamic-1=b3ee210193c1 dynamic-2=fc725673098f dynamic-3=074d5e84cee3 dynamic-4=43fde62c85c9 dynamic-5=d24695104bdf dynamic-6=35c542a47142 dynamic-7=1d01fae4253d link-1=103cead28858 link-2=d972f242fa5d link-3=1bd8ca191d12 link-4=6411961dd0a4 link-5=1b0f587379f0 link-6=5194db55c1ac offset-1=7ddb5318bdff offset-2=e2dc4fefa4fe offset-3=25a802078542 offset-4=67c16fc5bec7 offset-5=8ee8c4935bc2 offset-6=c9e6906e39a5 size-1=4097f1d9091e size-2=c31bca120dbb size-3=897fb831f93f size-4=be880587fbfc size-5=8960ed2f4696 size-6=5277319cc16b status-1=11f1b542b05d status-2=9feff0340ff1 status-3=641eec45ab73 status-4=42a0b416a9d5 status-5=e7016bbd7472 status-6=b5ade8eb0069 colorful-1=815e104a1b52 colorful-2=549c308fd290 colorful-3=f51b8ea3f35d colorful-4=af44f5e56330 colorful-5=2dbb9dec8cea colorful-6=507715e46f59 ribbon-1=2774a48bc8bc ribbon-2=51303bbcde4e ribbon-3=e49f8ccacc64 ribbon-4=fa26492b49e0 ribbon-5=b23a7924e149 ribbon-6=ed4f548c165b semantic-1=093895719ed6 semantic-2=79a30cbaeb30 semantic-3=4e1a83283e02 semantic-4=5b6be543ea63 semantic-5=5d5fc6b2d2d3 semantic-6=3c5f1e6fd278 p-count=738d1066430c p-overflow-count=e88e533f281e p-show-zero=edc1ef4efb96 p-dot=6525e42266b6 p-status=922aed0e25db p-text=da17d2210b31 p-color=a159dbb768a4 p-size=7d5b437b23ce p-offset=dcc7b4013cec p-title=091349e50105 p-children=89f5cc45ed00 p-class-names=a65ccf8f7ef3 p-styles=569e83bb827e r-text=6f3b92ef9432 r-color=1336c43c263a r-placement=f993e48ca245 r-children=6e58f5beaf11 r-styles=27ffbe23e994 v-live=9a4e88f93deb v-ribbon-start=8bf4b3b61f5c v-ribbon-color=fd968285b460 v-ribbon-snippet=3f2f5ef25301 v-ribbon-children=e803a9e661a3 -->
