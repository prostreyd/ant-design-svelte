# Three views: Modal

Every block of the page, looked at and used in a browser at every width: a phone (320 and 390 px), a tablet (768
and 1024 px) and a desktop (1100 and 1440 px); at 320, 390, 1100 and 1440 px in the light and the dark theme. In
each block every control is pressed and every list, menu, tip and window opened (touch on the phone and the tablet,
mouse and keyboard on the desktop), and nothing is cut, overlapping, past the screen or unreadable. A cell is `ok`
or the number of a fault found there, described under "## Found" with the test that holds the fix. Real phones and
tablets are not checked this way. The rows and the stamp at the end are kept by `scripts/three-views.mjs`.

| Block | Title | Pressed | 320 | 390 | 768 | 1024 | 1100 | 1440 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `basic` | Basic | every dialog opened by the mouse, a finger and Enter, tabbed through both ways, closed by OK, Cancel, Escape and the mask | ok | ok | ok | ok | ok | ok |
| `async` | Asynchronous close | every dialog opened by the mouse, a finger and Enter, tabbed through both ways, closed by OK, Cancel, Escape and the mask | ok | ok | ok | ok | ok | ok |
| `footer` | Footer | every dialog opened by the mouse, a finger and Enter, tabbed through both ways, closed by OK, Cancel, Escape and the mask | ok | ok | ok | ok | ok | ok |
| `buttons` | Texts and props of the buttons | every dialog opened by the mouse, a finger and Enter, tabbed through both ways, closed by OK, Cancel, Escape and the mask | ok | ok | ok | ok | ok | ok |
| `mask` | Mask and keyboard | every dialog opened by the mouse, a finger and Enter, tabbed through both ways, closed by OK, Cancel, Escape and the mask | ok | ok | ok | ok | ok | ok |
| `position` | Position and width | every dialog opened by the mouse, a finger and Enter, tabbed through both ways, closed by OK, Cancel, Escape and the mask | ok | ok | ok | ok | ok | ok |
| `title` | Title and close button | every dialog opened by the mouse, a finger and Enter, tabbed through both ways, closed by OK, Cancel, Escape and the mask | B5 | ok | ok | ok | ok | ok |
| `long` | Long content and the scroll | every dialog opened by the mouse, a finger and Enter, tabbed through both ways, closed by OK, Cancel, Escape and the mask; scrolled to its end | ok | ok | ok | ok | ok | ok |
| `nested` | Nested Modals | every dialog opened by the mouse, a finger and Enter, tabbed through both ways, closed by OK, Cancel, Escape and the mask; the inner one first | ok | ok | ok | ok | ok | ok |
| `destroy` | Keeping and destroying the content | every dialog opened by the mouse, a finger and Enter, tabbed through both ways, closed by OK, Cancel, Escape and the mask | ok | ok | ok | ok | ok | ok |
| `container` | Container | every dialog opened by the mouse, a finger and Enter, tabbed through both ways, closed by OK, Cancel, Escape and the mask | ok | ok | ok | ok | ok | ok |
| `styling` | Classes and styles | every dialog opened by the mouse, a finger and Enter, tabbed through both ways, closed by OK, Cancel, Escape and the mask | ok | ok | ok | ok | ok | ok |
| `focusable` | Focus and the scroll lock | every dialog opened by the mouse, a finger and Enter, tabbed through both ways, closed by OK, Cancel, Escape and the mask | ok | ok | ok | ok | ok | ok |
| `render` | Custom render | every dialog opened by the mouse, a finger and Enter, tabbed through both ways, closed by OK, Cancel, Escape and the mask | ok | ok | ok | ok | ok | ok |
| `select` | A Select inside | every dialog opened by the mouse, a finger and Enter, tabbed through both ways, closed by OK, Cancel, Escape and the mask; the list opened inside | ok | ok | ok | ok | ok | ok |
| `static` | Static dialogs | every dialog opened by the mouse, a finger and Enter, tabbed through both ways, closed by OK, Cancel, Escape and the mask; the five kinds | ok | ok | ok | ok | ok | ok |
| `await` | The answer | every dialog opened by the mouse, a finger and Enter, tabbed through both ways, closed by OK, Cancel, Escape and the mask | ok | ok | ok | ok | ok | ok |
| `promise` | OK and Cancel that wait | every dialog opened by the mouse, a finger and Enter, tabbed through both ways, closed by OK, Cancel, Escape and the mask | ok | ok | ok | ok | ok | ok |
| `update` | update, destroy and destroyAll | every dialog opened by the mouse, a finger and Enter, tabbed through both ways, closed by OK, Cancel, Escape and the mask | ok | ok | ok | ok | ok | ok |
| `host` | ModalHost | every dialog opened by the mouse, a finger and Enter, tabbed through both ways, closed by OK, Cancel, Escape and the mask | ok | ok | ok | ok | ok | ok |
| `#api` | API |  | ok | ok | ok | ok | ok | ok |
| `#tokens` | Design tokens |  | ok | ok | ok | ok | ok | ok |

## Found

- **B1** (outside the examples, every width): long `okText` and `cancelText` went out of the card. The buttons go to the next line, and one longer than the line is cut inside. Test:
  `e2e/modal.spec.ts` ("every part stays in the card, nothing runs under the close button", six cases; red before the fix).
  Also tried: a word of 90 letters, a footer of text, a right-to-left page.
- **B2** (outside the examples, every width): a long title ran under the close button, in a dialog and in a static one, and so did a text with no title. The line ends before the
  button. Test: `e2e/modal.spec.ts`, the same six cases.
  Also tried: a title that grows while the dialog is open.
- **B3** (outside the examples, every width): a long text as the `icon` of a static dialog left no room for its text. It takes a third of the line and ends with an ellipsis. Test:
  `e2e/modal.spec.ts`, the same cases (`static`).
  Also tried: spaces, Hebrew, a word, `false`.
- **B4** (outside the examples, every width): `width={0}` drew a card of 48 px, a negative one and NaN a card as wide as the screen. They throw while developing and mean the default in
  production. Test: `tests/Modal.test.ts` ("a width of 0, a negative one and NaN", red before the fix).
  Also tried: 100000, a text that is no length, a change while open.
- **B5** (`title` at 320 px, and outside the examples at every width): the first line of a `Modal` without a title, or a field as the first thing in it, ran 18 to 28 px under the close button. The line
  ends before the button and its focus outline; a block as wide as the card starts under it. Test: `e2e/modal.spec.ts` ("R6: with no title nothing runs under the close button …"),
  four cases; red before the fix.
  Also tried: a word of 90 letters, Hebrew, a right-to-left page, a short text (it does not move), a static dialog with no title (it had its own room), `closable={false}`.

<!-- three-views stamp: date=2026-12-24 component=c30e53e4770c sections=501e7d28c20c basic=f7ff73cbc060 async=4c3d29f9bf3e footer=de017226fc2e buttons=62c0cac3fffd mask=c7c9cd8ebe05 position=0a872365ccc4 title=a6cf3bc600a4 long=972e50f91acf nested=a8e816bc0557 destroy=ef8b90eef321 container=b817557b9305 styling=e0d502f42e98 focusable=f459d2444da4 render=a90ed8ab4a54 select=00a1f2c9c850 static=882b590935c3 await=b71af58e5089 promise=cb2b3c54d792 update=6c262a39a38b host=2759978ba64a #api=501e7d28c20c #tokens=501e7d28c20c -->
