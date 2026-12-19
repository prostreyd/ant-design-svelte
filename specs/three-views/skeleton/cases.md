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

<!-- three-views runs: basic-1=d88c33b41ff5 basic-2=8c6536b7c088 basic-3=bc2e5a873624 basic-4=e8b57ed5f4b1 basic-5=132ba045c7fa basic-6=e77e7b33294d avatar-1=ec73ef81d43f avatar-2=67fad61efcf0 avatar-3=e8fe00f2096d avatar-4=0cbdb1a28966 avatar-5=d38b353b1995 avatar-6=843f2b54e5d6 active-1=64eb2482f5ed active-2=4ca4a7505292 active-3=a0a49734918d active-4=a8e6d67fe873 active-5=3ae59be16784 active-6=6cbde3ca819b lines-1=b317573a0fb8 lines-2=65dfb9aa286a lines-3=df03f0f55a36 lines-4=c14cb9a4003d lines-5=9761676a3e1d lines-6=7efe74f19257 shapes-1=8676dc31943a shapes-2=11a161b3df17 shapes-3=ce7612dee75f shapes-4=fe2d6782ca1e shapes-5=d9b24041c8f8 shapes-6=8c6d5a52296b shapes-7=ffbcb8c58714 node-1=b392fe4df9d7 node-2=df479c23386a node-3=b681bd0d7349 node-4=b417778283ca node-5=52598404d146 node-6=62b8007c4189 loading-1=f3b247514240 loading-2=450791d39cc7 loading-3=b1166544fca9 loading-4=148ecae9ccca loading-5=3fc8f48ac832 loading-6=694dce40252a list-1=04eba7e13455 list-2=9b20f3a59993 list-3=cd7d9e96bed7 list-4=7616322e8f89 list-5=1ce5c16fe526 list-6=7f02e4c8f9a5 list-7=dad5ab00f58f semantic-1=4dd54cde9aad semantic-2=517785a97409 semantic-3=4ff91090a51a semantic-4=a3cc5d18dcc9 semantic-5=71e0fa3184b5 semantic-6=6e25f116b2dd p-loading-live=4b4b7c5eca82 p-loading-odd=3a51b2e0b15e p-avatar-live=c725ce1415f9 p-avatar-wrong=de6200cf0cf1 p-title-width=0c30532a73f1 p-title-live=e40e0a2e2f55 p-paragraph-many=11d2b2f75cbb p-paragraph-wrong=e7b39d83af1e p-round-live=a3bf40324caf p-round-rtl=07064f41b783 p-children-empty=79557996ed42 p-children-long=d62f8d07aea5 p-class-live=cd9f9e582a40 p-class-wrong=6c7e57ab5a16 p-styles-colors=632b64728f50 p-styles-live=41ef1456c4b6 p-active-live=0f8cd3cb2f7c p-active-odd=0595dd7aacaa b-active-live=c193eb5d6566 b-active-odd=5132d49c0cb5 a-active-live=238d6ea6e799 a-active-odd=d1b516656b14 i-active-live=386046407a19 i-active-odd=7c15d813a820 m-active-live=d2506543b13f m-active-odd=1fe7dad873a1 n-active-live=14ea57c6d2b4 n-active-odd=740e2c205182 b-size-live=1e08befcfdaf b-size-wrong=79a1234daa1a b-block-live=7a293729d36e b-block-rtl=6dd8f9e953e4 i-size-live=a3432880750f i-size-wrong=6e9c781be6a7 i-block-live=c68869faa58c i-block-rtl=dfdb959a01ff b-shape-live=de39d008d1e2 b-shape-wrong=05ac83cd4c9c a-size-numbers=f3e01cb6e36e a-size-live=ea495ba7e6a2 a-shape-live=c553ab574fe6 a-shape-wrong=a79ca9682dfd n-children-empty=c360a0645655 n-children-live=1a533b4833d5 p-avatar-crowded=7d93da655e17 b-block-crowded=304f1f3da955 b-size-words=5ebed75fa2e4 a-size-crowded=7d68f28ea2f7 i-size-crowded=44cfcadd269c n-children-large=592392310c49 -->
