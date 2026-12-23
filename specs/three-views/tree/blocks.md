# Three views: Tree

Every block of the page, looked at and used in a browser at every width: a phone (320 and 390 px), a tablet (768
and 1024 px) and a desktop (1100 and 1440 px); at 320, 390, 1100 and 1440 px in the light and the dark theme. In
each block every control is pressed and every list, menu, tip and window opened (touch on the phone and the tablet,
mouse and keyboard on the desktop), and nothing is cut, overlapping, past the screen or unreadable. A cell is `ok`
or the number of a fault found there, described under "## Found" with the test that holds the fix. Real phones and
tablets are not checked this way. The rows and the stamp at the end are kept by `scripts/three-views.mjs`.

| Block | Title | Pressed | 320 | 390 | 768 | 1024 | 1100 | 1440 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `basic` | Basic | nodes opened, chosen and checked by the mouse, a finger, Enter, Space and the arrows | ok | ok | ok | ok | ok | ok |
| `controlled` | Controlled | nodes opened, chosen and checked by the mouse, a finger, Enter, Space and the arrows | ok | ok | ok | ok | ok | ok |
| `checkable` | Checkable | nodes opened, chosen and checked by the mouse, a finger, Enter, Space and the arrows | ok | ok | ok | ok | ok | ok |
| `disabled` | Disabled | nodes opened, chosen and checked by the mouse, a finger, Enter, Space and the arrows | ok | ok | ok | ok | ok | ok |
| `icons` | Icons | nodes opened, chosen and checked by the mouse, a finger, Enter, Space and the arrows | ok | ok | ok | ok | ok | ok |
| `lines` | Lines | nodes opened, chosen and checked by the mouse, a finger, Enter, Space and the arrows | ok | ok | ok | ok | ok | ok |
| `block` | Block nodes | nodes opened, chosen and checked by the mouse, a finger, Enter, Space and the arrows | ok | ok | ok | ok | ok | ok |
| `title` | Custom titles | nodes opened, chosen and checked by the mouse, a finger, Enter, Space and the arrows | ok | ok | ok | ok | ok | ok |
| `search` | Searchable | a name typed, a wrong one, the text cleared | ok | ok | ok | ok | ok | ok |
| `async` | Load on demand | every node opened, a second time too | ok | ok | ok | ok | ok | ok |
| `virtual` | Virtual scrolling | scrolled to the end by the wheel and by End | ok | ok | ok | ok | ok | ok |
| `drag` | Dragging | nodes dragged by the mouse and moved by the keys | ok | ok | ok | ok | ok | ok |
| `markup` | Nodes as markup | nodes opened, chosen and checked by the mouse, a finger, Enter, Space and the arrows | ok | ok | ok | ok | ok | ok |
| `directory` | Directory | nodes opened, chosen and checked by the mouse, a finger, Enter, Space and the arrows | B2 | B2 | B2 | B2 | B2 | B2 |
| `semantic` | Classes and styles | nodes opened, chosen and checked by the mouse, a finger, Enter, Space and the arrows | ok | ok | ok | ok | ok | ok |
| `#api` | API |  | ok | ok | ok | ok | ok | ok |
| `#keyboard` | Keyboard |  | ok | ok | ok | ok | ok | ok |
| `#tokens` | Design tokens |  | ok | ok | ok | ok | ok | ok |

## Found

- **B1** (outside the examples, every width): a sentence as the `icon` of the tree or of a node pushed the title out of the row. It takes at most 40 % and is cut at its end, the title
  keeps room. Test: `e2e/tree.spec.ts` ("a long text in the place of an icon is cut and the title keeps room", red before the fix).
  Also tried: a picture of 100 px, an empty text, a text as the arrow and in place of the loading mark.
- **B2** (`directory`, every width): in forced colors the node with the focus looked like the others: the fill that says it is taken away there. It has an outline. Test:
  `e2e/forced-colors.spec.ts` ("the node with focus has an outline, in a directory too", red before the fix).
  Also tried: the plain tree, the boxes, a disabled node, the way back by Shift+Tab.
- **Left as it is** (outside the examples, 320 and 390): a tree of more than about 12 levels is wider than a phone.

<!-- three-views stamp: date=2026-12-23 component=0ff4381d8ddf sections=58dcfab96c59 basic=54ea3ba011f3 controlled=11802e16ac08 checkable=4f91f00826cc disabled=79ecf4d67326 icons=b40398920080 lines=af9e0b06f2db block=05816b2b6124 title=3ae1529ccb40 search=a3a2a49fc6f3 async=51f6087a67b4 virtual=4af45b6263c4 drag=abf0810e2da9 markup=67a5450111de directory=859920aec2be semantic=298486bf4435 #api=58dcfab96c59 #keyboard=58dcfab96c59 #tokens=58dcfab96c59 -->
