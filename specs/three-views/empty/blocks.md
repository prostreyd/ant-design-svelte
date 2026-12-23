# Three views: Empty

Every block of the page, looked at and used in a browser at every width: a phone (320 and 390 px), a tablet (768
and 1024 px) and a desktop (1100 and 1440 px); at 320, 390, 1100 and 1440 px in the light and the dark theme. In
each block every control is pressed and every list, menu, tip and window opened (touch on the phone and the tablet,
mouse and keyboard on the desktop), and nothing is cut, overlapping, past the screen or unreadable. A cell is `ok`
or the number of a fault found there, described under "## Found" with the test that holds the fix. Real phones and
tablets are not checked this way. The rows and the stamp at the end are kept by `scripts/three-views.mjs`.

| Block | Title | Pressed | 320 | 390 | 768 | 1024 | 1100 | 1440 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `basic` | Basic | nothing to press; tabbed past | ok | ok | ok | ok | ok | ok |
| `simple` | Simple picture | nothing to press; tabbed past | ok | ok | ok | ok | ok | ok |
| `picture` | Your own picture | nothing to press; tabbed past | ok | ok | ok | ok | ok | ok |
| `actions` | Text and actions | the button pressed once and twice, by the mouse, a finger and Enter; the link by Tab | B1 | B1 | B1 | B1 | B1 | B1 |
| `no-description` | No description | nothing to press; tabbed past | ok | ok | ok | ok | ok | ok |
| `list` | A list that becomes empty | the list emptied and filled again | ok | ok | ok | ok | ok | ok |
| `select` | Inside a Select | the list opened, a text with no match typed | ok | ok | ok | ok | ok | ok |
| `semantic` | Classes and styles | nothing to press; tabbed past | ok | ok | ok | ok | ok | ok |
| `#api` | API |  | ok | ok | ok | ok | ok | ok |
| `#parts` | Semantic parts |  | ok | ok | ok | ok | ok | ok |
| `#tokens` | Design tokens |  | ok | ok | ok | ok | ok | ok |

## Found

- **B1** (`actions`, every width): after one press the example said "Create was pressed 1 times". No test: a word of an example.
  Also tried: two quick presses, Enter.
- **B2** (outside the examples, 320 and 390): a long button under the text went past the screen and widened the page to 580 px. The text of a Button is now cut
  inside it. Test: `e2e/button.spec.ts` ("a text longer than the room is cut inside the button", red before the fix).
  Also tried: a link that looks like a button, a word of 80 letters, six buttons in a row (they wrap).
- **Left as it is** (outside the examples, every width): a picture drawn by a snippet and higher than 100 px goes over the text, as the height of the picture is a
  token; `styles.image.height` gives it the room (tried with 300 px).

<!-- three-views stamp: date=2026-12-23 component=d8cc8a144f38 sections=0d3400bc9577 basic=100c7e11d81c simple=51821a291f54 picture=0d9ec3c50307 actions=53f401947f9e no-description=4f76baa4ca9c list=27bf5a2b49f4 select=7dc495710734 semantic=5920ce2096d6 #api=0d3400bc9577 #parts=0d3400bc9577 #tokens=0d3400bc9577 -->
