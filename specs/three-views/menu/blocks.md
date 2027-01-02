# Three views: Menu

Every block of the page, looked at and used in a browser at every width: a phone (320 and 390 px), a tablet (768
and 1024 px) and a desktop (1100 and 1440 px); at 320, 390, 1100 and 1440 px in the light and the dark theme. In
each block every control is pressed and every list, menu, tip and window opened (touch on the phone and the tablet,
mouse and keyboard on the desktop), and nothing is cut, overlapping, past the screen or unreadable. A cell is `ok`
or the number of a fault found there, described under "## Found" with the test that holds the fix. Real phones and
tablets are not checked this way. The rows and the stamp at the end are kept by `scripts/three-views.mjs`.

| Block | Title | Pressed | 320 | 390 | 768 | 1024 | 1100 | 1440 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `horizontal` | Top navigation | every row pressed once and twice, by the mouse, a finger, the arrows and Enter; the submenus opened and closed by Escape | ok | ok | ok | ok | ok | ok |
| `inline` | Inline menu | every row pressed once and twice, by the mouse, a finger, the arrows and Enter; the submenus opened and closed by Escape; the pointer on the selected row and on its title | ok | ok | ok | ok | ok | ok |
| `collapsed` | Collapsed inline menu | every row pressed once and twice, by the mouse, a finger, the arrows and Enter; the submenus opened and closed by Escape; folded and unfolded, the tips by hover and focus | ok | ok | ok | ok | ok | ok |
| `vertical` | Vertical menu | every row pressed once and twice, by the mouse, a finger, the arrows and Enter; the submenus opened and closed by Escape | ok | ok | ok | ok | ok | ok |
| `theme` | Themes | every row pressed once and twice, by the mouse, a finger, the arrows and Enter; the submenus opened and closed by Escape | ok | ok | ok | ok | ok | ok |
| `selection` | Selection | every row pressed once and twice, by the mouse, a finger, the arrows and Enter; the submenus opened and closed by Escape | ok | ok | ok | ok | ok | ok |
| `control` | Controlled open keys | every row pressed once and twice, by the mouse, a finger, the arrows and Enter; the submenus opened and closed by Escape; opened from outside | ok | ok | ok | ok | ok | ok |
| `items` | Kinds of items | every row pressed once and twice, by the mouse, a finger, the arrows and Enter; the submenus opened and closed by Escape | ok | ok | ok | ok | ok | ok |
| `content` | Icons, labels and indicators | every row pressed once and twice, by the mouse, a finger, the arrows and Enter; the submenus opened and closed by Escape | ok | ok | ok | ok | ok | ok |
| `switch` | Switch the type | every row pressed once and twice, by the mouse, a finger, the arrows and Enter; the submenus opened and closed by Escape; the mode and the theme changed | ok | ok | ok | ok | ok | ok |
| `force` | Render submenus in advance | every row pressed once and twice, by the mouse, a finger, the arrows and Enter; the submenus opened and closed by Escape | ok | ok | ok | ok | ok | ok |
| `semantic` | Classes, styles and popupRender | every row pressed once and twice, by the mouse, a finger, the arrows and Enter; the submenus opened and closed by Escape | ok | ok | ok | ok | ok | ok |
| `keyboard` | Keyboard | every row pressed once and twice, by the mouse, a finger, the arrows and Enter; the submenus opened and closed by Escape | ok | ok | ok | ok | ok | ok |
| `markup` | Items written as markup | every row pressed once and twice, by the mouse, a finger, the arrows and Enter; the submenus opened and closed by Escape | ok | ok | ok | ok | ok | ok |
| `#api` | API |  | ok | ok | ok | ok | ok | ok |
| `#tokens` | Design tokens |  | ok | ok | ok | ok | ok | ok |

## Found

- **B1** (outside the examples, every width): a long text in `extra`, `icon` or `expandIcon` pushed the label to nothing and went out of the menu, to 1018 px in a
  menu of 260. Each part has a share of the row, a text in it ends with an ellipsis, the label keeps room. Test: `e2e/menu.spec.ts` ("a long text in any part
  of a row is cut and the label keeps room", red before the fix).
  Also tried: a word of 80 letters, Hebrew, an emoji, spaces, the same in a dark and in a collapsed menu, a group title of one long word.
- **B2** (outside the examples, every width): a long label, `extra`, group or `overflowedIndicator` of a bar was cut by its end without an ellipsis. Test: `e2e/menu.spec.ts`
  ("a long entry or indicator of a bar is cut inside the bar", red before the fix).
  Also tried: a bar in a flex row beside a button, two hundred entries.
- **B3** (outside the examples, 320 and 390): a popup with long rows was wider than the screen and widened the page. Test: `e2e/menu.spec.ts` ("a popup with long rows stays
  on the screen and does not widen the page", red before the fix).
  Also tried: four popups one in another, a `popupRender` with a long text.
- **B4** (outside the examples, every width): a popup with more rows than fit went under the end of the screen, beside its title and under "…". It scrolls in the room there is. Test:
  `e2e/menu.spec.ts` ("a popup with more rows than the screen holds scrolls inside it", red before the fix).
  Also tried: sixty rows on a phone, two hundred in "…".
- **B5** (outside the examples, every width): a large `inlineIndent` or many levels left no room for the label; a negative number and NaN broke the rows. Test: `e2e/menu.spec.ts`
  ("a huge inlineIndent leaves the labels in the menu") and `tests/Menu.test.ts` ("inlineIndent: a negative number and NaN", "the indent of a deep level has a limit"); red before the fix.
  Also tried: eight levels, a change while open.
- **B6** (outside the examples, every width): the arrow keys opened a disabled submenu after a press of the mouse on it. Test: `tests/MenuKeyboard.test.ts` ("the arrow does not open a disabled
  submenu", red before the fix).
  Also tried: Enter, Space, disabled while the popup is open.
- **B7** (outside the examples, every width): a `title` of spaces drew an empty tip, an `overflowLabel` of spaces left "…" without a name. Test: `tests/MenuCollapsed.test.ts` ("a title of spaces
  draws no empty tip") and `tests/Menu.test.ts` ("overflowLabel: an empty text"); red before the fix.
  Also tried: a title changed while the tip is shown.
- **B8** (every example with a selected item, 1100 and 1440, both themes): the selected item lost its color and its fill under the pointer and looked like one that is not
  selected. Test: `e2e/menu.spec.ts` ("the selected item keeps its colors under the pointer and while pressed", red before the fix).
  Also tried: pressed, the title of its submenu (the same fault in the text color), a bar, the dark menu, a danger item (right before the fix).
- **B-room** (outside the examples, from 400 px): a submenu with no room on either side of its title was past the screen; a bar in a flex row shrank to "…" and stayed so. Test:
  `e2e/room.spec.ts`, red before the fix.
- **Left as it is** (outside the examples): a `popupOffset` larger than the screen moves the popup off it, as asked; a picture larger than the row is not made smaller.

<!-- three-views stamp: date=2027-01-02 component=ae87fa860d72 sections=9fd3695fbd4f horizontal=e234a2424bff inline=8784cd0a31de collapsed=570ccca36da2 vertical=4e91a58e3398 theme=6b0b12adc797 selection=36d6a0beb82b control=3f903daaa53a items=2632b2cd4ae6 content=a161eca41f75 switch=8e36713d51dc force=d364b6e1b358 semantic=e763ffc8afb1 keyboard=d73926e2c4fc markup=75637a82f9e0 #api=9fd3695fbd4f #tokens=9fd3695fbd4f -->
