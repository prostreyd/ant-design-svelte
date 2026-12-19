# Three views: Skeleton

Every block of the page, looked at and used in a browser at every width: a phone (320 and 390 px), a tablet (768
and 1024 px) and a desktop (1100 and 1440 px); at 320, 390, 1100 and 1440 px in the light and the dark theme. In
each block every control is pressed and every list, menu, tip and window opened (touch on the phone and the tablet,
mouse and keyboard on the desktop), and nothing is cut, overlapping, past the screen or unreadable. A cell is `ok`
or the number of a fault found there, described under "## Found" with the test that holds the fix. Real phones and
tablets are not checked this way. The rows and the stamp at the end are kept by `scripts/three-views.mjs`.

| Block | Title | Pressed | 320 | 390 | 768 | 1024 | 1100 | 1440 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `basic` | Basic | nothing to press | ok | ok | ok | ok | ok | ok |
| `avatar` | With an avatar | nothing to press | B2 | B2 | ok | ok | ok | ok |
| `active` | Active | nothing to press | ok | ok | ok | ok | ok | ok |
| `lines` | Title and lines | nothing to press | ok | ok | ok | ok | ok | ok |
| `shapes` | Button, avatar and input | both switches, every size and shape; keys | B8 | B8 | B8 | B8 | B8 | B8 |
| `node` | Image and any shape | nothing to press | ok | ok | ok | ok | ok | ok |
| `loading` | Loaded content | Load again by click and by Enter; fifteen quick presses; the focus after it | B1, B9 | B1, B9 | B1, B9 | B1, B9 | B1, B9 | B1, B9 |
| `list` | List | the switch, off and on; 21 quick presses | B1 | B1 | B1 | B1 | B1 | B1 |
| `semantic` | Classes and styles | nothing to press | ok | ok | ok | ok | ok | ok |
| `#api` | API |  | ok | ok | ok | ok | ok | ok |
| `#parts` | Semantic parts |  | ok | ok | ok | ok | ok | ok |
| `#tokens` | Design tokens |  | ok | ok | ok | ok | ok | ok |

## Found

Every fault below is fixed, and the check was repeated on the fixed page. B1 and B2 were found in the first check, the rest in
a second one that put the shapes into layouts of a page, opened the code of the examples and read the page in Russian and
Chinese:

- **B1** (all widths): the loaded text was higher than its skeleton, so the button and the rest of the list moved.
  Test: `docs/e2e/site.spec.ts` ("nothing moves when the content comes").
  Also tried: both examples that load, at 320, 390, 768 and 1440 px; the shapes next to the real Button and Input.
- **B2** (320, 390): the text promised an avatar of 40 px, and it is 36 px on a screen narrower than 400 px.
  No test: the size follows the control heights of the library, the sentence no longer names a number.
  Also tried: the other texts of the examples.
- **B3** (all widths): in a crowded flex row a shape was squeezed, a circle into an oval, and in a low column into nothing.
  Test: `e2e/skeleton.spec.ts` ("a shape keeps its size in a crowded row and column").
  Also tried: all five shapes, the avatar of `Skeleton`, a `block` in a row and in a column.
- **B4** (all widths): in a line of text the words stood 5 px higher beside a `SkeletonButton` than beside a Button.
  Test: `e2e/skeleton.spec.ts` ("a shape in a line of text leaves the words where the real control has them").
  Also tried: the three sizes, `SkeletonInput` beside an Input, a text of 24 px, a shape 8 px high.
- **B5** (all widths): a long text or a large picture in a `SkeletonNode` lay over what is around it.
  Test: `e2e/skeleton.spec.ts` ("what a SkeletonNode holds stays inside it").
  Also tried: the drawing of `SkeletonImage` in a box of 24 px and of 30 px in height.
- **B6** (320): beside an avatar wider than the screen the lines, without any width, made the page scroll sideways by 16 px.
  Test: `e2e/skeleton.spec.ts` ("an avatar larger than the screen does not push anything past its box").
  Also tried: the same at 1440 px. An avatar wider than its container is an oval still: the lowest browsers have no way to
  keep it round.
- **B7** (all widths): the comment in the code of the example of the shapes said that nothing moves, and it did (B8).
  No test: a comment; the test of B8 holds what it says now.
  Also tried: the comments of the other examples.
- **B8** (all widths): another size moved the settings from under the pointer.
  Test: `docs/e2e/site.spec.ts` ("another size or shape does not move the settings").
  Also tried: every size and shape.
- **B9** (all widths): the button of the example was disabled while it loads and lost the focus of the keyboard.
  Test: `docs/e2e/site.spec.ts` ("the focus stays on the button").
  Also tried: the switch of the list, which keeps it.

- **Rechecked 2026-12-19** after the ConfigProvider branch (the component reads the settings of a provider; with no
  provider it draws what it drew): the pictures of every block in the ten views are identical, pixel for pixel, to
  those of `origin/main`, and every scenario of cases.md ran again on the new code.

<!-- three-views stamp: date=2026-12-19 component=559f83970384 sections=df28815ea01a basic=6c7f0dcbd9d0 avatar=f776be1b7838 active=e53388566908 lines=f453494dcdf5 shapes=431ae2ce842a node=4f23200f6cea loading=376040da899a list=035b2c159945 semantic=a4ce925bfc12 #api=df28815ea01a #parts=df28815ea01a #tokens=df28815ea01a -->
