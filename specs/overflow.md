# Overflow specification (internal primitive)

Status: **decided 2026-11-30, implementation in `feat/overflow-primitive`.** On 2026-11-17 the maintainer left the measuring inside the
Menu until a second user (`specs/menu.md`, "Dependencies"). DatePicker is that user (`multiple` is in its first version), and on
2026-11-30 the maintainer chose to move the measuring out in a branch of its own, before DatePicker.

One shared block under `src/lib/internal/overflow/`: it counts how many leading items of a row fit next to the item that stands for
the rest. It is not a component, is not exported from the package and has no page of its own. It was moved out of `Menu.svelte`; no
source code of Ant Design (React, Vue, Angular) or of its overflow package was read. API inspired by Ant Design (MIT); the
implementation is original for Svelte.

## What it is, and what it is not

It measures and counts. It draws nothing: the owner hides the items past the count, keeping them in the page so that their width is
still known, and draws the item that stands for them ("…" in a menu). It does not scroll the row and does not reorder it.

## Who needs it

| Owner | Items | The item for the rest | State |
| --- | --- | --- | --- |
| `Menu` (a horizontal bar) | the top-level entries | the "…" item | uses it |
| `DatePicker` (`multiple`, `maxTagCount="responsive"`), through `internal/tags` | the tags of the chosen dates | the "+ N ..." tag | planned (`specs/date-picker.md`) |
| `Select` (`maxTagCount="responsive"`), through `internal/tags` | tags | "+ N ..." | uses it (2026-12-01) |
| `Tabs` | tabs, in a row or a column | "…" | uses it (2026-12-17) |

## Requirements

- **O1.** `fitCount(widths, available, rest, gap)` returns `null` when the widths together, with `gap` (default 0) between two
  neighbors, are not more than `available` (everything fits, and the item for the rest takes no room). Otherwise it returns the
  number of leading items that fit in `available` together with `rest` and the gaps between them: it stops at the first item that
  does not fit, and is `0` when not even one fits, also when `rest` alone is wider than the room.
- **O2.** `watchOverflow(container, { items, rest, onchange })` measures at once, in the same turn, and calls `onchange` with the
  count.
- **O3.** Everything is measured in the pixels of the layout, so a `transform` of an item or of an ancestor changes nothing.
  - The width of an item is the `width` of its computed style (plus the side padding and borders unless `box-sizing` is
    `border-box`) and its two horizontal margins. An item with `display: none` takes no room. The items are flex or block boxes:
    an inline box has no computed width.
  - The room is the content box of the container: its `clientWidth` without the side padding, never less than 0. Where there is
    no layout (a row that is not shown, a test of an application without one) items without a width all fit.
  - The `column-gap` of the container lies between two neighbors; a gap in percent is a part of the room.
- **O4.** `items` and `rest` are selectors inside the container: nothing else counts. The owner keeps the item for the rest in the page,
  also while everything fits (hidden, like the items past the count), so that its width is known.
- **O5.** A `ResizeObserver` watches the container, every item (also a hidden one) and the item for the rest. Each of its calls
  measures again, inside the call, so the row is drawn once, in its final shape.
- **O6.** Without `ResizeObserver` there is one measuring and nothing to stop.
- **O7.** The function returned stops the watching. The set of items is the one found when the watching starts: the owner starts again
  when its items change.
- **O8.** Nothing touches the DOM on import, and the server does not call it.
- **O9.** `keep` (optional, 2026-12-01) is a selector of what stands in the row besides the items and is always shown (the
  search field of a `Select` with tags): its width and one gap are taken from the room, and it is watched like an item.
- **O10.** The item for the rest may change its text with the count ("+ 9", then "+ 10"). When the count changes, the item
  for the rest is unwatched while the owner draws, and watched again in the next frame, which measures once more. So the
  change of its size never happens inside the delivery of the observer (no "ResizeObserver loop" error), and the row
  settles: a wider text can only lead to a smaller count, and a smaller count to a text at least as wide.
- **O11.** `axis` (optional, 2026-12-17): `'y'` measures a column in the same way: heights, the margins at the top and the bottom,
  `clientHeight`, `row-gap`. The default `'x'` is the row above.
- **O12.** `slack` (optional, 2026-12-17): so many pixels over the room still fit. `clientWidth` is a whole number, so a container as
  wide as its items can measure up to half a pixel too narrow; an item for the rest that widens the container would then
  come and go without end (`react-component/tabs` issue 1027). `Tabs` passes 1. Default 0.
- **O13.** `onchange` also gives the room in pixels that the items past the count would take, with their gaps (2026-12-24): 0 when all fit. The
  Menu keeps that room in the row, so a bar as wide as its entries can grow back.

## Limits

- A change of the gap alone changes the size of nothing that is watched: it is noticed at the next change of a size.
- A gap written with `calc()` of a percentage is not counted.
- An item with `display: none` is still counted for one gap, so the row can collapse a gap's width early; nothing is cut.

## Found and fixed (2026-11-30)

Three cases where the Menu, before and after the move, cut entries off that should have waited in the "…" item. Checked in
Chromium, each with a bar that is too narrow; the maintainer chose to fix them in this branch.

| Case | Before | Cause |
| --- | --- | --- |
| 80px of padding at each side of the root list | two entries cut off | the padding was not taken from the room |
| a `column-gap` of 40px on it | one entry cut off | the gap was not counted |
| `transform: scale(0.5)` on an ancestor | six entries cut off | the items were measured on the screen, the room in the layout |

The Menu's own styles set none of the three; an application or a parent can. The fix is O1 (gap) and O3.

## The three libraries (black-box, 2026-11-30)

The horizontal "Navigation" demo of the Menu page on the three public sites, Chromium, the list narrowed to eight widths from 360 to
740px; "cut off" means a shown entry reaching past the end of the list. No source code was read.

| Case | Ant Design (React) | Ant Design Vue | NG-ZORRO | Our Menu before the fix |
| --- | --- | --- | --- | --- |
| Does not fit | "…" item | "…" item | the bar wraps into several rows | "…" item |
| `padding` on the list (80px on each side) | cut off at 6 of 8 widths | cut off at 6 of 8 | n/a | cut off |
| `column-gap` on the list (40px) | cut off at 5 of 8 | cut off at 6 of 8 | n/a | cut off |
| An ancestor with `scale(0.5)` | right | right | n/a | **cut off** |

A search of the trackers (padding, gap, transform) showed no report of these cases (a short search, not a proof).

## Decisions

1. **A function, not a component and not an attachment of its own.** The Menu starts it from an effect (its list is another
   component). Another owner can call it as the body of an attachment: `{@attach (node) => watchOverflow(node, options)}`.
2. **The result is a count** (`null`: everything fits), not a list of hidden keys: the owner knows its own items.
3. **The item for the rest is given by a selector, with the items**, so that the block reads both widths in the same measuring.
4. **Widths come from the computed style**, not from `getBoundingClientRect` (follows transforms) and not from `offsetWidth` (whole
   pixels, an error that adds up over the row).

## Tests (each item is at least one test)

- O1: `tests/overflow.test.ts`, the pure function: everything fits (also exactly), one pixel too narrow, the room of the rest item, none
  fits, the rest item wider than the room, no items, a narrow item after a wide one that does not fit, the gaps.
- O2 to O7: `tests/overflow.test.ts` with a fake `ResizeObserver` and given styles (jsdom has no layout).
- O3 in a browser: "nothing is cut, and as many entries are shown as fit" in `e2e/menu.spec.ts` (side padding, a gap in pixels and
  in percent, a scaled ancestor). The four tests failed before the fix.
- O11, O12: `tests/overflow.test.ts`, and `e2e/tabs.spec.ts` in a browser.
- O8: `tests/MenuServer.test.ts` renders a horizontal Menu on the server.
- The real measuring in a browser: the tests "overflow of a bar" of `e2e/menu.spec.ts`; the owner's behavior:
  `tests/MenuOverflow.test.ts`. The move left it unchanged; the fix changed only how the widths are faked (`tests/menuHelpers.ts`).
- Mutation (2026-11-30): `Menu.svelte` 156 of 165 valid mutants killed (94.5%, threshold 90%; one more does not compile), and none
  of the 9 survivors is in the lines that changed. The runner mutates only components, so `overflow.ts` was mutated by hand, after
  the fix: 41 of 41 killed (one survivor first; the test of the gap in percent was made sharper).

## Quality matrix

| Row | Status | Where |
|---|---|---|
| WAI-ARIA | n/a | draws nothing and sets no attribute: the owner hides its items and names the item for the rest (`tests/MenuOverflow.test.ts`) |
| Forced colors | n/a | no visual output of its own |
| IME | n/a | no text input of its own |
| Touch | n/a | not interactive: the item for the rest is tested in its owner |
| Browsers | test | `npm run test:e2e` (Chromium, Firefox and WebKit): the tests "overflow of a bar" in `e2e/menu.spec.ts` |
| Browser floor | test | `npm run test:floor`: the check of a bar that is too narrow on the Menu page of `scripts/floor/smoke.cjs` (Chromium 90, Firefox 85, WebKit 15.4) |
| Screen reader | n/a | no speech of its own; what the owner hides is checked in the owner |

## Dependencies

Rule 5.5: a shared part, it imports no component and nothing else of the library. `Menu` takes it (`specs/menu.md`).
