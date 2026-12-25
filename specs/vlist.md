# Virtual list specification (internal primitive)

Status: **implemented and tested on 2026-12-04**; the maintainer decided that virtual scrolling is built now, and then that it
goes together with `Tree` on one branch (`feat/tree`), not into `main` first. Released with `Tree` in 0.23.0 (2026-12-05). Not exported: no public API,
changes need no major version.

The source code of Ant Design (React, Vue, Angular) was **not read**. Used: documentation, changelogs, issue trackers and
black-box observation (2026-12-04).

## What it is, and what it is not

A scroll area that keeps in the page only the rows near the view, for a long list of rows of any height. It draws no rows of its
own, has no styles of a component and no ARIA: the caller draws each row and gives it its role.

It is not a table, not a grid, not horizontal virtualization.

## Who needs it

`Tree` and `Table` (since the Table, 2026-12-07). Later `Select` (`virtual`, reserved for 1.1), `TreeSelect`.

## What the owner gives it

`src/lib/internal/vlist/`: `VirtualList.svelte`, `window.svelte.ts` and `geometry.ts` (the arithmetic, no DOM).

`window.svelte.ts` (the class `VirtualWindow`) holds what does not depend on the markup: which rows are drawn, the measured
heights, keeping the place, scrolling to a row. It was taken out of `VirtualList.svelte` for the `Table` ([table.md](table.md),
V1 to V7), whose rows are `tr` elements and cannot carry the margins of the list: the Table draws spacer rows instead and gives
the height of its sticky header (`origin`) so that the view is what the header leaves of the area. `VirtualList.svelte` draws
`div` rows with it and kept its behavior; the `Tree` tests passed unchanged. Its option `anchor` says what stays when the rows
change: `'row'` (the default, VL5) or `'position'` (the Table: a sort shows the same place of the list); a new height of a row
above the view keeps the row in its place either way (VL4).

| Prop | Meaning |
|---|---|
| `items`, `getKey`, `row` | the data, what tells one row from another, and the snippet that draws a row |
| `height` | the greatest height of the scroll area, px; without it (or 0) there is no area and every row is drawn |
| `virtual` | `true`: with `height`, leave out the rows far from the view |
| `itemHeight` | what a row not drawn yet counts for; else the first measured row, else 28 |
| `keep` | keys of rows that stay in the page |
| `minWidth` | the least width of the content |
| other attributes, `class`, `style`, `onscroll` | go to the scroll area |

Methods: `scrollTo({ key? | index?, align?: 'top' | 'bottom' | 'auto', offset? })` (nothing without a `height`; the window the Table uses also takes `'center'`), `element()`.

## Requirements

- **VL1** Only the rows in view and a margin around it are in the page: with 10 000 rows, fewer than 50. This holds from the start
  for an area of server HTML that was scrolled before the scripts ran.
- **VL2** A native scroll area with a greatest height: native scrollbar, wheel, touch and keys. A short list does not scroll and
  is as high as its rows.
- **VL3** Rows may have different heights. A drawn row is measured; a row not drawn yet counts with an estimate.
- **VL4** A new measure of a row above the view does not move what the user sees.
- **VL5** A change of the data keeps the scroll position; the first row in view stays in its place when it still exists.
- **VL6** Rows named by the caller stay in the page when scrolled away (the focused row, the dragged one), in their place in the
  order. Focus is never lost by scrolling.
- **VL7** The rows in the page are in the order of the data.
- **VL8** Scrolling to a row (by key; at the top, at the bottom or as little as needed; with an offset) ends at the right place
  even when heights above were estimates.
- **VL9** A row wider than the view scrolls horizontally; the content keeps the widest width seen, so the bar does not jump. The
  caller may give a least width.
- **VL10** Switched off, it draws every row in the same scroll area with the same structure.
- **VL11** Drawn on a server: the first rows for the height, with no error at hydration.
- **VL12** Focusing the area or a row never makes the list jump.
- **VL13** The wrappers it adds carry no role, so a `tree` or a `listbox` still owns its rows. The scroll area takes the
  role and attributes the owner gives it.

## Limits

- Five rows are drawn past each edge of the view.
- A height that differs from the estimate changes the scroll position to keep the view still. On a touch screen this may cut
  the momentum of a swipe. **Not checked on a real device.**
- Browsers cap the height of an element (about 17 million px in Firefox, some 600 000 rows of 28 px).
- The browser's search in the page and a screen reader's reading cursor see only the rows that are drawn. The caller must give
  each row its position and the count.

## The three libraries (black-box and public record, 2026-12-04)

| | React | Vue | Angular |
|---|---|---|---|
| Where it lives | a package of its own, `@rc-component/virtual-list` | inside the package | the CDK of Angular |
| Heights | measured, rows differ | not checked | one size (`nzVirtualItemSize`, 28 px) |
| Scrollbar | drawn by the list; the native one is off | not checked | native (CDK) |
| Focused row scrolled away | removed from the page | not checked | not checked |
| Public problems | jump to the top on new data (24625); jumps on focus (57242, 57329); cut titles | no horizontal scroll (5520, open) | none found for the tree |

## Decisions

- Own code, no package: the library has no dependency that would give it, and the rule is to write our own first.
- Native scrolling, not a drawn scrollbar: it is accessible, works with touch and needs no styles.
- Heights are measured, not fixed: titles of a tree wrap.

## Tests (each item is at least one test)

- `tests/vlistGeometry.test.ts`: the arithmetic.
- `tests/VirtualList.test.ts`: the component with a given layout (jsdom has none), `tests/VirtualListServer.test.ts`: VL11.
- `e2e/vlist.spec.ts` (three engines) and `e2e/vlist-touch.chromium.spec.ts` (a swipe); the lab is
  `e2e/fixtures/VirtualListLab.svelte`.
- Three checks in `scripts/floor/smoke.cjs`.

## Found and fixed (2026-12-04, in a real browser)

- The place was kept and the rows were measured by separate effects, whose order is not fixed once a measuring itself changes
  the layout. The view then jumped back by one step on every other scroll, and `scrollTo` stopped short of a far row. Now one
  effect does both, in that order, and keeps the place from the position of the last scroll event.

## The browser floor

The list sets `overflow-anchor: none` so that the browser's own anchoring does not move the view a second time. An engine
without the property (Safari 15.4) has no such anchoring, so it loses nothing. The maintainer allowed it in the CSS audit of
the floor on 2026-12-05 (recorded in [popup.md](popup.md)). The floor itself runs on GitHub (job `floor`), not locally.

## Quality matrix

| Row | Status | Where |
|---|---|---|
| WAI-ARIA | n/a | no role or state of its own; the caller's component is checked |
| Forced colors | n/a | draws nothing of its own; the rows are the caller's |
| IME | n/a | it has no text input of its own |
| Touch | test | `e2e/vlist-touch.chromium.spec.ts` |
| Browsers | test | `e2e/vlist.spec.ts` |
| Browser floor | test | `npm run test:floor` |
| Screen reader | n/a | says nothing of its own |

## Dependencies

No public component, no package. `internal/semantic.ts`.

## Исходник, консультации

Not read.
