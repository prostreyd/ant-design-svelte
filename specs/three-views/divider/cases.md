# Three views: Divider, scenarios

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
| horizontal-1 | typical | `horizontal`, `dashed` (api) | Look at the two paragraphs and their lines | nothing past the frame of the example | ok |
| horizontal-2 | typical | `horizontal`, `dashed` (api) | Measure the lines | each line goes across its frame; the second is dashed | ok |
| horizontal-3 | middle | `horizontal` | Change the theme of the site while the example is shown | the lines take the color of the other theme | ok |
| horizontal-4 | edge [rtl] | `horizontal` | The example in `dir="rtl"` | a title at the start stands on the right, nothing is cut | ok |
| horizontal-5 | edge [forced-colors] | `horizontal` | The example in forced colors | every line is drawn in the text color | ok |
| horizontal-6 | edge [zoom-200, large-font] | `horizontal` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or past the frame | ok |
| title-1 | typical | `title`, `titlePlacement` (api), `children` (api) | Look at the three titled lines | nothing past the frame of the example | ok |
| title-2 | typical | `title`, `titlePlacement` (api), `children` (api) | Measure the lines | start: a short piece before the title; center: equal pieces; end: a short piece after it | ok |
| title-3 | middle | `title` | Change the theme of the site while the example is shown | the lines take the color of the other theme | ok |
| title-4 | edge [rtl] | `title` | The example in `dir="rtl"` | a title at the start stands on the right, nothing is cut | ok |
| title-5 | edge [forced-colors] | `title` | The example in forced colors | every line is drawn in the text color | ok |
| title-6 | edge [zoom-200, large-font] | `title` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or past the frame | ok |
| plain-1 | typical | `plain`, `plain` (api) | Look at the heading title and the two plain ones | nothing past the frame of the example | ok |
| plain-2 | typical | `plain`, `plain` (api) | Measure the lines | the first title is larger and heavier than the plain ones | ok |
| plain-3 | middle | `plain` | Change the theme of the site while the example is shown | the lines take the color of the other theme | ok |
| plain-4 | edge [rtl] | `plain` | The example in `dir="rtl"` | a title at the start stands on the right, nothing is cut | ok |
| plain-5 | edge [forced-colors] | `plain` | The example in forced colors | every line is drawn in the text color | ok |
| plain-6 | edge [zoom-200, large-font] | `plain` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or past the frame | ok |
| size-1 | typical | `size`, `size` (api) | Look at the three frames | nothing past the frame of the example | ok |
| size-2 | typical | `size`, `size` (api) | Measure the lines | 8, 16 and 24 px above and below the line | ok |
| size-3 | middle | `size` | Change the theme of the site while the example is shown | the lines take the color of the other theme | ok |
| size-4 | edge [rtl] | `size` | The example in `dir="rtl"` | a title at the start stands on the right, nothing is cut | ok |
| size-5 | edge [forced-colors] | `size` | The example in forced colors | every line is drawn in the text color | ok |
| size-6 | edge [zoom-200, large-font] | `size` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or past the frame | ok |
| vertical-1 | typical | `vertical`, `vertical` (api), `orientation` (api) | Look at the links and the sentence | nothing past the frame of the example | ok |
| vertical-2 | typical | `vertical`, `vertical` (api), `orientation` (api) | Measure the lines | a short line between the items, inside the paragraph, 0.9 em high | ok |
| vertical-3 | middle | `vertical` | Change the theme of the site while the example is shown | the lines take the color of the other theme | ok |
| vertical-4 | edge [rtl] | `vertical` | The example in `dir="rtl"` | a title at the start stands on the right, nothing is cut | ok |
| vertical-5 | edge [forced-colors] | `vertical` | The example in forced colors | every line is drawn in the text color | ok |
| vertical-6 | edge [zoom-200, large-font] | `vertical` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or past the frame | ok |
| variant-1 | typical | `variant`, `variant` (api) | Look at the three titled lines and the vertical one | nothing past the frame of the example | ok |
| variant-2 | typical | `variant`, `variant` (api) | Measure the lines | solid, dashed and dotted pieces; the vertical one dotted | ok |
| variant-3 | middle | `variant` | Change the theme of the site while the example is shown | the lines take the color of the other theme | ok |
| variant-4 | edge [rtl] | `variant` | The example in `dir="rtl"` | a title at the start stands on the right, nothing is cut | ok |
| variant-5 | edge [forced-colors] | `variant` | The example in forced colors | every line is drawn in the text color | ok |
| variant-6 | edge [zoom-200, large-font] | `variant` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or past the frame | ok |
| heading-1 | typical | `heading`, `children` (api), `titlePlacement` (api) | Look at the title with a heading and a link | nothing past the frame of the example | ok |
| heading-2 | typical | `heading`, `children` (api), `titlePlacement` (api) | Measure the lines | the heading and the link keep their roles; no separator around them | ok |
| heading-3 | middle | `heading` | Change the theme of the site while the example is shown | the lines take the color of the other theme | ok |
| heading-4 | edge [rtl] | `heading` | The example in `dir="rtl"` | a title at the start stands on the right, nothing is cut | ok |
| heading-5 | edge [forced-colors] | `heading` | The example in forced colors | every line is drawn in the text color | ok |
| heading-6 | edge [zoom-200, large-font] | `heading` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or past the frame | ok |
| semantic-1 | typical | `semantic`, `classNames` (api), `styles` (api) | Look at the coloured line and the line with the title at the start | nothing past the frame of the example | ok |
| semantic-2 | typical | `semantic`, `classNames` (api), `styles` (api) | Measure the lines | equal pieces and an uppercase title; Notes with an 8 px piece before it | ok |
| semantic-3 | middle | `semantic` | Change the theme of the site while the example is shown | the lines take the color of the other theme | ok |
| semantic-4 | edge [rtl] | `semantic` | The example in `dir="rtl"` | a title at the start stands on the right, nothing is cut | ok |
| semantic-5 | edge [forced-colors] | `semantic` | The example in forced colors | every line is drawn in the text color | ok |
| semantic-6 | edge [zoom-200, large-font] | `semantic` | Zoom of 200 % (half of the width, not under 320 px) | nothing is cut or past the frame | ok |
| p-orientation-rtl | edge [rtl] | `orientation` (api) | A vertical line between two words and a horizontal one, in a right-to-left block | the vertical line stands between the words, the horizontal one across the block, nothing past the frame | ok |
| p-orientation-live | edge [live-change] | `orientation` (api) | Switch `orientation` with a button, then back | a short vertical span, then a line across the block again; nothing past the frame | ok |
| p-vertical-rtl | edge [rtl] | `vertical` (api) | Vertical lines in a sentence and in a row of actions (a flex row), right to left | each line between its neighbors and in the middle of the row, nothing past the frame | ok |
| p-vertical-forced | edge [forced-colors] | `vertical` (api) | Vertical lines in forced colors | every line is drawn in the text color | ok |
| p-titlePlacement-rtl | edge [rtl] | `titlePlacement` (api) | Arabic titles at the start and at the end, right to left | the start title on the right, the end title on the left | ok |
| p-titlePlacement-live | edge [live-change] | `titlePlacement` (api) | Switch the title between `start` and `end` with a button | the short piece of line moves to the other side, the title follows | ok |
| p-plain-rtl | edge [rtl] | `plain` (api) | A plain Arabic title at the start, right to left | the title on the right, in the body size | ok |
| p-plain-long | edge [long-text] | `plain` (api) | A plain title of two long sentences on a phone | the title wraps in the body size, each piece of line keeps 8 px | ok |
| p-dashed-rtl | edge [rtl] | `dashed` (api) | A dashed titled line at the start, right to left | dashed pieces, the title on the right | ok |
| p-dashed-forced | edge [forced-colors] | `dashed` (api) | Dashed lines in forced colors | every line is drawn in the text color | ok |
| p-variant-rtl | edge [rtl] | `variant` (api) | A dotted titled line at the start, right to left | dotted pieces, the title on the right | ok |
| p-variant-forced | edge [forced-colors] | `variant` (api) | Dotted lines, horizontal and vertical, in forced colors | every line is drawn in the text color | ok |
| p-size-rtl | edge [rtl] | `size` (api) | A small titled line at the start, right to left | 8 px above and below, the title on the right | ok |
| p-size-live | edge [live-change] | `size` (api) | Step `size` through small, medium and large with a button | 8, 16 and 24 px above and below; the paragraph under the line moves down with it | ok |
| p-classNames-rtl | edge [rtl] | `classNames` (api) | A class on the title of a line at the start, right to left | the title on the right, the class on it | ok |
| p-classNames-forced | edge [forced-colors] | `classNames` (api) | A class on the pieces of line, in forced colors | every line is drawn in the text color | ok |
| p-styles-rtl | edge [rtl] | `styles` (api) | A style on the title of a line at the start, right to left | the title on the right, the style on it | ok |
| p-styles-forced | edge [forced-colors] | `styles` (api) | A thicker style on the pieces of line, in forced colors | every line is drawn in the text color | ok |
| p-children-long | edge [long-text] | `children` (api) | A title of two long sentences and one of a single long word | the title wraps or breaks, each piece of line keeps 8 px, nothing past the frame | ok |
| p-children-rtl | edge [rtl] | `children` (api) | A Hebrew title at the start in a right-to-left block | the title stands on the right | ok |
| p-children-empty | edge [empty] | `children` (api) | A title that is an empty string | no gap in the line: the two pieces meet across the block | ok |

<!-- three-views runs: horizontal-1=d5af1809b979 horizontal-2=82c189739f32 horizontal-3=b8fce8e71e3e horizontal-4=c78612814dd3 horizontal-5=888d59235b2f horizontal-6=df796279ff36 title-1=3faef806100f title-2=fcecbaa79002 title-3=0e68821218a3 title-4=978dfacb041d title-5=da00e460ef87 title-6=087dca5a8e21 plain-1=9e2c45553d9b plain-2=e67886cd3215 plain-3=0ed7c3541611 plain-4=e5a2030a4cd7 plain-5=193fa6b1e48e plain-6=b4102375c011 size-1=3b36a32d10b7 size-2=12aa5b59db6e size-3=32604de8cb97 size-4=28203b787733 size-5=a63b3057782c size-6=8d38d223a772 vertical-1=4cbbfd0a4b47 vertical-2=c1589bc59362 vertical-3=4aab6bf0de35 vertical-4=9d0c7e568b1b vertical-5=81cd1f8931f9 vertical-6=78026c7ce23a variant-1=99868103a507 variant-2=915733cc6f7a variant-3=2735556c905b variant-4=a123676a427c variant-5=b33c2c8ab364 variant-6=1b2788341ad0 heading-1=9a9624ff053b heading-2=1dff26c35011 heading-3=9576a3c69170 heading-4=732acfe18c07 heading-5=7dbd22c3efad heading-6=380b18c9f45d semantic-1=2b4b4d7ba75b semantic-2=57904cfa7e4b semantic-3=e08662c08f1e semantic-4=e55effe64f33 semantic-5=5f5064b2fac9 semantic-6=accad16faec2 p-orientation-rtl=9347dd99e094 p-orientation-live=330366d34ab4 p-vertical-rtl=aea874898746 p-vertical-forced=60371e79b08f p-titlePlacement-rtl=a856a7126017 p-titlePlacement-live=d00ebe10fc1c p-plain-rtl=84e09985021b p-plain-long=bef8a5b770c4 p-dashed-rtl=4055a9fdb0c5 p-dashed-forced=b54b373881d1 p-variant-rtl=7ab88c2f4152 p-variant-forced=2e1a95ce2565 p-size-rtl=04adb8421fd0 p-size-live=eb8fc9e04913 p-classNames-rtl=3bfc5c6510f6 p-classNames-forced=64943083f13f p-styles-rtl=0f533b428ac5 p-styles-forced=0219e95340fc p-children-long=808b86da1c76 p-children-rtl=f752f6e81bc2 p-children-empty=aeede2ba7a46 -->
