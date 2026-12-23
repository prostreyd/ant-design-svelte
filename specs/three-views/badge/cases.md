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

<!-- three-views runs: basic-1=a2bec6dccf88 basic-2=d7854f7a3cdf basic-3=3af434e6d8b0 basic-4=26e4890fe9fd basic-5=a83133b05c9c basic-6=dfce145d85d8 standalone-1=b1640b22f1c5 standalone-2=b773828f8704 standalone-3=6a177921ce77 standalone-4=532c00d97bbf standalone-5=430ddb09cacd standalone-6=c631abee33e8 overflow-1=eae61b6523b3 overflow-2=d7efb88bdd51 overflow-3=6db801fec6e8 overflow-4=ab9b3e1a3372 overflow-5=7165c3c74653 overflow-6=d6802d097dda dot-1=a6f5d7ea6531 dot-2=e1ce5fb58755 dot-3=c1a9965412c3 dot-4=b5417f6a5220 dot-5=a08e66dd5e15 dot-6=fd6db2618627 dynamic-1=8bba8b9c1998 dynamic-2=af3439c4a691 dynamic-3=c8a3915c8d92 dynamic-4=f16ed45e4d92 dynamic-5=692e83f5e5ab dynamic-6=6c4ca9f116d8 dynamic-7=c4a5636fde37 link-1=8682029fece3 link-2=8b843c754b3c link-3=263dc563a1ab link-4=5bbc941d4476 link-5=488664018881 link-6=ba3b9b1e356d offset-1=f33a7cc314c4 offset-2=eb8ff58f36fb offset-3=8dcbba6d9668 offset-4=f6a9536f19bb offset-5=b23413ddb727 offset-6=d259dd94f504 size-1=87592dc6c317 size-2=dca39300e87e size-3=da4331f06c54 size-4=7877a261fe64 size-5=a3f1d38bf8fa size-6=033607b81a7b status-1=8b7c36cd29fb status-2=40def6db63ce status-3=778b44498a25 status-4=544c2f2a73a9 status-5=a2fad550da7a status-6=350cf4463afa colorful-1=8d7221dcbc23 colorful-2=66848b3861c6 colorful-3=dc91fe45a487 colorful-4=07735824673a colorful-5=8cbf5ec662e7 colorful-6=795c81147479 ribbon-1=0b1e40d596b1 ribbon-2=04aed3787066 ribbon-3=51645fdd126d ribbon-4=aad4d3b2c6d9 ribbon-5=6d9e84461186 ribbon-6=fb97f9b53c50 semantic-1=13ba02843f59 semantic-2=c2dcd7e2c786 semantic-3=576fcced7ac2 semantic-4=c8d0c313f365 semantic-5=3037b9b6dceb semantic-6=18ccf19fe989 p-count=45fd3a6d6de1 p-overflow-count=f5f709185ec0 p-show-zero=52898e2a9378 p-dot=617ba65ffedd p-status=71c74433e0bc p-text=e50300ad25b9 p-color=a12d7a1b6ced p-size=bc105b315ca9 p-offset=97dd7785a3b5 p-title=59b686421159 p-children=a9d7c44aff06 p-class-names=1c37d97f7484 p-styles=a97b64066015 r-text=fb0b8c97ca82 r-color=fe1a1311e651 r-placement=273941b0f35e r-children=2aeff466bf6a r-styles=37b55fb091cf v-live=de9acfbd5c06 v-ribbon-start=5df22ba7c32c v-ribbon-color=439e4d457bae v-ribbon-snippet=4b2951741189 v-ribbon-children=cb87aee99694 -->
