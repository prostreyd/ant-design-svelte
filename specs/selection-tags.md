# Selection tags specification (internal part)

Status: **2026-12-01, `feat/date-picker`.** A shared part of the library under `src/lib/internal/tags/`: the row of tags that
shows the values of a field that holds several. It is not exported from the package and has no page of its own. It was moved out
of `Select.svelte`; no source code of Ant Design (React, Vue, Angular) was read for it. API inspired by Ant Design (MIT); the
implementation is original for Svelte.

## Who needs it

| Owner | Tags | State |
| --- | --- | --- |
| `Select` (`multiple`, `tags`) | the selected options | uses it |
| `DatePicker` (`multiple`) | the chosen dates | planned (`specs/date-picker.md`) |

## What it draws

One component, `SelectionTags`, that renders the tags and the tag for the rest as the children of the owner's row (no element
of its own around them, so the owner lays the row out and puts its search field after the tags).

- **S1.** One tag per item: a box with the text (the owner's snippet, with the `title` the owner gives) and, for a closable item, a
  remove button that is not in the Tab order, has the accessible name the owner gives, and calls `onremove` with the item.
- **S2.** `custom` (optional) draws a tag in place of the box; it gets the item, whether it is closable, and the function that
  removes it.
- **S3.** `maxCount` as a number: that many tags, the rest collapse into one tag whose text is the owner's snippet, given the
  omitted items. A number below 0 counts as 0.
- **S4.** `maxCount="responsive"`: as many tags as fit in the row next to the tag for the rest and what the owner keeps in the
  row (`keep`, a selector). The rest of the tags stay in the page, invisible and outside the accessibility tree. The measuring
  is `internal/overflow` (O1 to O10); it starts again when the items change.
- **S5.** With no items nothing is drawn and nothing is measured.
- **S6.** The owner gives the class names of the parts (its public names) and the style of a tag. The look reads private custom
  properties that the owner sets from its own tokens on an element around the row: `--_tag-h`, `--_tag-bg`, `--_tag-border`,
  `--_tag-border-width`, `--_tag-radius`, `--_tag-gap`, `--_tag-pad-start`, `--_tag-pad-end`, `--_tag-color-disabled`,
  `--_tag-icon-color`, `--_tag-icon-color-hover`, `--_tag-remove-size`.
- **S7.** Forced colors: a tag that cannot be removed is `GrayText`; the transparent border of a tag shows. Reduced motion:
  no transition.

The owner of a responsive row makes it one line (`flex-wrap: nowrap`, `overflow: hidden`, `position: relative`).

## Tests (each item is at least one test)

- S1 to S5: `tests/SelectMultiple.test.ts` and `tests/SelectResponsive.test.ts` (through `Select`, the first owner).
- S6, S7: `e2e/select.spec.ts` (sizes and colors of the tags, unchanged by the move) and `e2e/forced-colors.spec.ts`.
- The responsive row in a browser: `e2e/select.spec.ts`, "responsive tags".

## Quality matrix

| Row | Status | Where |
|---|---|---|
| WAI-ARIA | test | `tests/SelectMultiple.test.ts` (the names of the remove buttons), `tests/SelectResponsive.test.ts` (hidden tags) |
| Forced colors | test | `e2e/forced-colors.spec.ts` |
| IME | n/a | no text input of its own: the search field belongs to the owner |
| Touch | test | `e2e/select.spec.ts` (the remove button of a tag, through the owner) |
| Browsers | test | `e2e/select.spec.ts` (Chromium, Firefox and WebKit; the fields `multiple` and `tags`) |
| Browser floor | test | `npm run test:floor`: the `multiple` field of the Select page of `scripts/floor/smoke.cjs` |
| Screen reader | n/a | no speech of its own; the owner's test covers the field with tags |

## Dependencies

Rule 5.5: a shared part, it imports no component. It uses `internal/overflow` and `internal/options` (`classList` from
`internal/semantic`).
