# Three views: Skeleton, scenarios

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
| basic-1 | typical | `basic`, `title` (api), `paragraph` (api) | Look at the skeleton | a title and three lines | ok |
| basic-2 | typical | `basic`, `title` (api), `paragraph` (api) | Measure the widths | 38 % for the title, 61 % for the last line | ok |
| basic-3 | middle | `basic` | Change the theme of the site while the example is shown | the shapes and the texts take the colors of the other theme | ok |
| basic-4 | edge [rtl] | `basic` | The example in `dir="rtl"` | the avatar goes to the right, the lines start on the right | ok |
| basic-5 | edge [forced-colors] | `basic` | The example in forced colors | every shape has an outline | ok |
| basic-6 | edge [zoom-200, large-font] | `basic` | Zoom of 200 % (half of the width, not under 320 px) | one column, nothing is cut or overlapping | ok |
| avatar-1 | typical | `avatar`, `avatar` (api), `paragraph` (api) | Look at the three skeletons | the avatar stands at the start of the text | ok |
| avatar-2 | typical | `avatar`, `avatar` (api), `paragraph` (api) | Measure the avatars | large, 64 px, large; the last two are squares | ok |
| avatar-3 | middle | `avatar` | Change the theme of the site while the example is shown | the shapes and the texts take the colors of the other theme | ok |
| avatar-4 | edge [rtl] | `avatar` | The example in `dir="rtl"` | the avatar goes to the right, the lines start on the right | ok |
| avatar-5 | edge [forced-colors] | `avatar` | The example in forced colors | every shape has an outline | ok |
| avatar-6 | edge [zoom-200, large-font] | `avatar` | Zoom of 200 % (half of the width, not under 320 px) | one column, nothing is cut or overlapping | ok |
| active-1 | typical | `active`, `active` (api) | Stop the light in the middle of its way | a light in the middle of every shape, inside its corners | ok |
| active-2 | typical | `active`, `active` (api) | Reduced motion | no light, the plain fill | ok |
| active-3 | middle | `active` | Change the theme of the site while the example is shown | the shapes and the texts take the colors of the other theme | ok |
| active-4 | edge [rtl] | `active` | The example in `dir="rtl"` | the avatar goes to the right, the lines start on the right | ok |
| active-5 | edge [forced-colors] | `active` | The example in forced colors | every shape has an outline | ok |
| active-6 | edge [zoom-200, large-font] | `active` | Zoom of 200 % (half of the width, not under 320 px) | one column, nothing is cut or overlapping | ok |
| lines-1 | typical | `lines`, `title` (api), `paragraph` (api), `round` (api) | Look at the three skeletons | the widths and the round ends | ok |
| lines-2 | typical | `lines`, `title` (api), `paragraph` (api), `round` (api) | Measure the widths | 120 px for the title, 160 px for the last line, three round shapes | ok |
| lines-3 | middle | `lines` | Change the theme of the site while the example is shown | the shapes and the texts take the colors of the other theme | ok |
| lines-4 | edge [rtl] | `lines` | The example in `dir="rtl"` | the avatar goes to the right, the lines start on the right | ok |
| lines-5 | edge [forced-colors] | `lines` | The example in forced colors | every shape has an outline | ok |
| lines-6 | edge [zoom-200, large-font] | `lines` | Zoom of 200 % (half of the width, not under 320 px) | one column, nothing is cut or overlapping | ok |
| shapes-1 | typical | `shapes`, `active` (button), `size` (button), `block` (button), `active` (avatar), `size` (avatar), `active` (input), `size` (input), `block` (input) | Turn on block and active, choose large | three large shapes with a light, two of them as wide as the example | ok |
| shapes-2 | typical | `shapes`, `active` (button), `size` (button), `block` (button), `active` (avatar), `size` (avatar), `active` (input), `size` (input), `block` (input), `shape` (button), `shape` (avatar) | Choose every shape | a square and a circle are as wide as high, the avatar is a square | ok |
| shapes-3 | middle | `shapes` | Change the theme of the site while the example is shown | the shapes and the texts take the colors of the other theme | ok |
| shapes-4 | edge [rtl] | `shapes` | The example in `dir="rtl"` | the avatar goes to the right, the lines start on the right | ok |
| shapes-5 | edge [keyboard-only] | `shapes` | Turn block on with Space, change the size with an arrow | the shapes follow, the focus ring is whole | ok |
| shapes-6 | edge [forced-colors] | `shapes` | The example in forced colors | every shape has an outline | ok |
| shapes-7 | edge [zoom-200, large-font] | `shapes` | Zoom of 200 % (half of the width, not under 320 px) | one column, nothing is cut or overlapping | ok |
| node-1 | typical | `node`, `active` (image), `active` (node), `children` (node) | Look at the three boxes | a drawing, an empty box, an icon in the middle | ok |
| node-2 | typical | `node`, `active` (image), `active` (node), `children` (node) | Measure them | 96×96, 160×64, 96×96 | ok |
| node-3 | middle | `node` | Change the theme of the site while the example is shown | the shapes and the texts take the colors of the other theme | ok |
| node-4 | edge [rtl] | `node` | The example in `dir="rtl"` | the avatar goes to the right, the lines start on the right | ok |
| node-5 | edge [forced-colors] | `node` | The example in forced colors | every shape has an outline | ok |
| node-6 | edge [zoom-200, large-font] | `node` | Zoom of 200 % (half of the width, not under 320 px) | one column, nothing is cut or overlapping | ok |
| loading-1 | typical | `loading`, `loading` (api), `children` (api) | Press Load again | the skeleton comes, the button stays in its place | ok |
| loading-2 | typical | `loading`, `loading` (api), `children` (api) | Press Load again and wait | the region is busy, then the text is back | ok |
| loading-3 | middle | `loading` | Change the theme of the site while the example is shown | the shapes and the texts take the colors of the other theme | ok |
| loading-4 | edge [rapid, double-click] | `loading` | Press Load again fifteen times at once | one skeleton, then the text | ok |
| loading-5 | edge [keyboard-only] | `loading` | Press Load again with Enter | the skeleton comes | ok |
| loading-6 | edge [zoom-200, large-font] | `loading` | Zoom of 200 % (half of the width, not under 320 px) | one column, nothing is cut or overlapping | ok |
| list-1 | typical | `list`, `loading` (api), `avatar` (api) | Look at the list | three skeletons with an avatar | ok |
| list-2 | typical | `list`, `loading` (api), `avatar` (api) | Turn loading off | three people, no item changes its height | ok |
| list-3 | middle | `list` | Change the theme of the site while the example is shown | the shapes and the texts take the colors of the other theme | ok |
| list-4 | edge [rtl] | `list` | The example in `dir="rtl"` | the avatar goes to the right, the lines start on the right | ok |
| list-5 | edge [rapid] | `list` | Turn loading 21 times at once | the loaded list, whole | ok |
| list-6 | edge [forced-colors] | `list` | The example in forced colors | every shape has an outline | ok |
| list-7 | edge [zoom-200, large-font] | `list` | Zoom of 200 % (half of the width, not under 320 px) | one column, nothing is cut or overlapping | ok |
| semantic-1 | typical | `semantic`, `classNames` (api), `styles` (api) | Look at the two skeletons | a border around the first, own colors in the second | ok |
| semantic-2 | typical | `semantic`, `classNames` (api), `styles` (api) | Read the styles of the title | the own color and 20 px | ok |
| semantic-3 | middle | `semantic` | Change the theme of the site while the example is shown | the shapes and the texts take the colors of the other theme | ok |
| semantic-4 | edge [rtl] | `semantic` | The example in `dir="rtl"` | the avatar goes to the right, the lines start on the right | ok |
| semantic-5 | edge [forced-colors] | `semantic` | The example in forced colors | every shape has an outline | ok |
| semantic-6 | edge [zoom-200, large-font] | `semantic` | Zoom of 200 % (half of the width, not under 320 px) | one column, nothing is cut or overlapping | ok |
| p-loading-live | edge [live-change, rapid] | `loading` (api) | Turn it 21 times at once | the content, and no skeleton | ok |
| p-loading-odd | edge [wrong-value] | `loading` (api) | `undefined`, `null`, and `false` with no content | the skeleton, the content, nothing | ok |
| p-avatar-live | edge [zero, live-change] | `avatar` (api) | 0 px, then a square of 120 px | no avatar is seen, then the square; nothing past the side | ok |
| p-avatar-wrong | edge [negative, wrong-value] | `avatar` (api) | A negative size, an unknown shape, `{}`, `null` | three default avatars, no avatar | ok |
| p-title-width | edge [huge, zero] | `title` (api) | A width of 1000000 px and of 0 | as wide as its place; nothing | ok |
| p-title-live | edge [rtl, live-change] | `title` (api) | Take the title away, in RTL | two lines stay, as without a title | ok |
| p-paragraph-many | edge [many-items, huge, negative] | `paragraph` (api) | 30 lines, with a huge, a wrong and a negative width | 30 lines inside the box | ok |
| p-paragraph-wrong | edge [negative, wrong-value, zero] | `paragraph` (api) | -1, 2.5 and 0 lines, an empty array of widths | the default lines for the wrong ones, a title alone, three default lines | ok |
| p-round-live | edge [live-change] | `round` (api) | Turn it off | the ends change, the sizes and the square avatar stay | ok |
| p-round-rtl | edge [rtl] | `round` (api) | A box of 60 px in RTL, a line of 4 px | nothing past the side | ok |
| p-children-empty | edge [empty] | `children` (api) | Loaded, with an empty text or no children | nothing is drawn, the next element is in place | ok |
| p-children-long | edge [no-spaces, long-text, live-change] | `children` (api) | A long word comes in place of the skeleton | it is the same as without the component | ok |
| p-class-live | edge [live-change, empty] | `classNames` (api) | Classes of parts, one empty, taken away | they come and go | ok |
| p-class-wrong | edge [wrong-value] | `classNames` (api) | A part that does not exist, and one that is not drawn | nothing breaks | ok |
| p-styles-colors | edge [transparent, current-color] | `styles` (api) | An avatar with no fill and a border, a title in the text color | as written, the sizes stay | ok |
| p-styles-live | edge [live-change, empty, wrong-value] | `styles` (api) | A width, an empty height, then a width that is not CSS | 40 px, then a title inside the box | ok |
| p-active-live | edge [live-change, rapid] | `active` (api) | Turn it 21 times at once | no light at the end, the same size | ok |
| p-active-odd | edge [rtl, wrong-value] | `active` (api) | A string in RTL, `undefined`, `null` | the light runs to the left for the first, none for the others | ok |
| b-active-live | edge [live-change, rapid] | `active` (button) | Turn it 21 times at once | no light at the end, the same size | ok |
| b-active-odd | edge [rtl, wrong-value] | `active` (button) | A string in RTL, `undefined`, `null` | the light runs to the left for the first, none for the others | ok |
| a-active-live | edge [live-change, rapid] | `active` (avatar) | Turn it 21 times at once | no light at the end, the same size | ok |
| a-active-odd | edge [rtl, wrong-value] | `active` (avatar) | A string in RTL, `undefined`, `null` | the light runs to the left for the first, none for the others | ok |
| i-active-live | edge [live-change, rapid] | `active` (input) | Turn it 21 times at once | no light at the end, the same size | ok |
| i-active-odd | edge [rtl, wrong-value] | `active` (input) | A string in RTL, `undefined`, `null` | the light runs to the left for the first, none for the others | ok |
| m-active-live | edge [live-change, rapid] | `active` (image) | Turn it 21 times at once | no light at the end, the same size | ok |
| m-active-odd | edge [rtl, wrong-value] | `active` (image) | A string in RTL, `undefined`, `null` | the light runs to the left for the first, none for the others | ok |
| n-active-live | edge [live-change, rapid] | `active` (node) | Turn it 21 times at once | no light at the end, the same size | ok |
| n-active-odd | edge [rtl, wrong-value] | `active` (node) | A string in RTL, `undefined`, `null` | the light runs to the left for the first, none for the others | ok |
| b-size-live | edge [live-change] | `size` (button) | Every size one after another, the aliases too | the heights of the controls | ok |
| b-size-wrong | edge [wrong-value] | `size` (button) | An unknown size, `undefined` | medium, twice | ok |
| b-block-live | edge [live-change] | `block` (button) | Turn it off | the whole width, then the own one | ok |
| b-block-rtl | edge [rtl, large-font] | `block` (button) | A large one in a box of 120 px in RTL | 120 px | ok |
| i-size-live | edge [live-change] | `size` (input) | Every size one after another, the aliases too | the heights of the controls | ok |
| i-size-wrong | edge [wrong-value] | `size` (input) | An unknown size, `undefined` | medium, twice | ok |
| i-block-live | edge [live-change] | `block` (input) | Turn it off | the whole width, then the own one | ok |
| i-block-rtl | edge [rtl, large-font] | `block` (input) | A large one in a box of 120 px in RTL | 120 px | ok |
| b-shape-live | edge [live-change] | `shape` (button) | Every shape one after another, large | a circle and a square as wide as high | ok |
| b-shape-wrong | edge [wrong-value, rtl] | `shape` (button) | An unknown shape, `undefined`, a round one in RTL | the default twice, round ends | ok |
| a-size-numbers | edge [zero, negative, huge] | `size` (avatar) | 0, -8, 1000000 and 12.5 px | nothing, medium, as wide as its place, 12.5 px | ok |
| a-size-live | edge [live-change] | `size` (avatar) | Every size one after another, the aliases too | the heights of the controls | ok |
| a-shape-live | edge [live-change] | `shape` (avatar) | A circle, then a square | the corners change, the size stays | ok |
| a-shape-wrong | edge [wrong-value] | `shape` (avatar) | An unknown shape, `undefined` | a circle, twice | ok |
| n-children-empty | edge [empty, only-spaces] | `children` (node) | An empty text, nothing, spaces | three empty boxes of 96 px | ok |
| n-children-live | edge [live-change, rtl] | `children` (node) | Another content, Arabic | the box keeps its size | ok |
| p-avatar-crowded | edge [long-item] | `avatar` (api) | Beside a text that does not shrink; an avatar of 900 px | a circle of 64 px; nothing past the side, the text under the large one has no room | ok |
| b-block-crowded | edge [many-items] | `block` (button) | A block between an avatar and a button; in a column that is too low | it takes the room that is left; every shape keeps its height | ok |
| b-size-words | edge [large-font] | `size` (button) | In a line of text, beside the same line with a real Button; in a text of 24 px too | the words stand at the same height in both lines | ok |
| a-size-crowded | edge [long-text, long-item] | `size` (avatar) | In a row with a long text, with a Skeleton, in a column that is too low | whole circles | ok |
| i-size-crowded | edge [long-text] | `size` (input) | In a row with a long text | 120×24 px | ok |
| n-children-large | edge [long-text, long-item] | `children` (node) | A long text and a box of 300 px | both are cut by the box of 96 px | ok |

<!-- three-views runs: basic-1=d9e0dd7de084 basic-2=009d7e4207b6 basic-3=a073a3d9f6ee basic-4=293ca7d5c833 basic-5=44c825cab798 basic-6=54238028203b avatar-1=49dd731ee1a0 avatar-2=e92d02342870 avatar-3=9fbd18981c2a avatar-4=4adec99fa76b avatar-5=e90375bb4da0 avatar-6=a6edffb5cec7 active-1=82cf1a93e2dc active-2=2fef826f5015 active-3=7ad5f5b1bea7 active-4=6c7f298e51c0 active-5=93875ad14d9c active-6=d47269646678 lines-1=52f763885c7c lines-2=b63eeaa145fa lines-3=9c60353f9f19 lines-4=df614378c302 lines-5=69819e1e2dfc lines-6=09a4352db85f shapes-1=957dcca34e22 shapes-2=30c273de73ae shapes-3=ffb9bc1c6c9d shapes-4=12b5524dc533 shapes-5=af44eed7f43f shapes-6=2dca6c24a25d shapes-7=793ac86b26ac node-1=495b9dab85af node-2=21f381813614 node-3=adfe43513818 node-4=21c06a53690a node-5=c1f6951e1840 node-6=275497256199 loading-1=b323c70f27db loading-2=03e409126512 loading-3=87c8285432df loading-4=b3fd72f26aec loading-5=4a4ede1eaed8 loading-6=33854aed751a list-1=f7c13846f421 list-2=168b33c7741a list-3=53e7e0e571c7 list-4=59779d9c7929 list-5=f9e3f6939d89 list-6=b8b60ac2cc06 list-7=f05c0266b83a semantic-1=a5767ef7e7e2 semantic-2=1a6ae54ee9cf semantic-3=a636217c516b semantic-4=723216d0c48c semantic-5=28286c5f9f9e semantic-6=6450161928f9 p-loading-live=f91d3f34b530 p-loading-odd=be7a706b1822 p-avatar-live=1b33eb61ec01 p-avatar-wrong=754cf49d15be p-title-width=4fe1ed5e2a21 p-title-live=b66020f77cbb p-paragraph-many=0c207d92cd3a p-paragraph-wrong=e6d349dc07f6 p-round-live=9f86113d5d7f p-round-rtl=701f4f03e471 p-children-empty=fba596e41e0b p-children-long=cfa2d9757b1f p-class-live=e2cf5216272c p-class-wrong=257b7055da74 p-styles-colors=c2b8cc835c18 p-styles-live=e32bd2e074e3 p-active-live=c5aeda510eca p-active-odd=878969051c78 b-active-live=97eaeab06a6c b-active-odd=966ee83b6729 a-active-live=8a9f2685d475 a-active-odd=794bc99fa70e i-active-live=47ce05e1484c i-active-odd=5bb91da8f6ff m-active-live=f0b755253892 m-active-odd=2fe27f133fc8 n-active-live=119ff9a26d55 n-active-odd=97aa9e30f425 b-size-live=3bf98b252365 b-size-wrong=c2f7a360e3d9 b-block-live=cf9b7f8de0da b-block-rtl=b68668bdf147 i-size-live=47888f8ebadf i-size-wrong=73c44259c10d i-block-live=76a9c4305eff i-block-rtl=68cfd84b9424 b-shape-live=a6b6b5990a37 b-shape-wrong=578a933e67cb a-size-numbers=90350186df82 a-size-live=ae8253543cd9 a-shape-live=b371ccbe521c a-shape-wrong=02ed93afc174 n-children-empty=b9aafeaafa13 n-children-live=8aee48269dd2 p-avatar-crowded=82b1b24e4c29 b-block-crowded=4f70157a15ea b-size-words=4246ae127d37 a-size-crowded=45431be54788 i-size-crowded=c5ea8f96d036 n-children-large=dde1786ae69c -->
