# Narrow screens (a rule of the whole library)

Status: **agreed by the maintainer on 2026-12-04, implemented on `fix/narrow-screens-library`, not released.** The maintainer asked
that components fit a screen of 320 px and read well there, and that they may look different for it. Of the ways shown on a live page
the maintainer chose smaller sizes **and** another layout where sizes are not enough (variant 3), automatic for everybody below
400 px (A), with the sizes named "soft" there.

It is not a component. It has no page of its own: the theme page of the site and the README tell it. No source code of Ant Design
(React, Vue, Angular) was read for it. API inspired by Ant Design (MIT); the implementation is original for Svelte.

## What the three libraries do

None of them changes the size of its controls on a small screen by itself: a size is a theme token or a prop, and an application
changes it (public documentation of the themes and of `size`). So everything here is **ours**, and a screen below 400 px looks
different from Ant Design on purpose.

## Behavior

- **N1. The threshold.** A viewport narrower than 400 px (`max-width: 399.98px`). At 400 px and wider nothing changes.
- **N2. Sizes.** `tokens.css` sets, in one media query, smaller values for these tokens and no others:

  | Tokens | Wider | Narrow |
  | --- | --- | --- |
  | `--ads-control-height`, `-lg` | 32, 40 px | 28, 36 px |
  | `--ads-control-padding-inline`, `--ads-control-gap` | 15, 8 px | 11, 6 px |
  | `--ads-font-size`, `-lg`, `-sm` | 14, 16, 14 px | 13, 15, 13 px |
  | `--ads-input-font-size`, `-lg`, `-sm` | 14, 16, 14 px | 13, 15, 13 px |
  | `--ads-input-padding-block`, `-lg`, `-sm` | 4, 7, 0 px | 3, 6, 1 px |
  | `--ads-input-line-height`, `-lg` (line boxes) | 22, 24 px | 20, 22 px |
  | `--ads-input-padding-inline`, `-lg`, `--ads-input-addon-padding-inline` | 11, 11, 11 px | 8, 10, 8 px |
  | `--ads-checkbox-font-size`, `--ads-radio-font-size` | 14 px | 13 px |
  | `--ads-radio-button-padding-inline` | 15 px | 10 px |
  | `--ads-select-tag-height`, `-lg`, `--ads-select-option-height` | 24, 32, 32 px | 20, 28, 30 px |
  | `--ads-select-option-font-size`, `-padding-inline` | 14, 12 px | 13, 10 px |
  | `--ads-dropdown-item-height`, `-padding-inline` | 32, 12 px | 30, 10 px |
  | `--ads-form-item-margin-bottom` | 24 px | 16 px |
  | `--ads-space-gap-small`, `-medium` | 8, 16 px | 6, 10 px |
  | `--ads-pagination-gap`, `-lg` | 8, 12 px | 4, 2 px |
  | `--ads-pagination-item-size-lg` | 40 px | 32 px |
  | `--ads-modal-padding` | 20px 24px | 14px 16px |
  | `--ads-tree-indent` | 24 px | 16 px |

- **N3. Heights agree.** A field, a button, a select (also `multiple`), a date and a time field and a one-line `InputTextArea` of one
  size are equally high: 36, 28 and 24 px (the one-line `InputTextArea` of the small size is 28 px, as it is 32 px on a wide screen).
- **N4. What stays.** A small control stays 24 px high (the smallest target of WCAG 2.2, 2.5.8); no text is under 12 px.
- **N5. The application decides.** The media query is as specific as the first `:root` of `tokens.css`, so a token that an
  application sets in its own `:root` after the import wins at every width. There is no prop to switch the narrow look off.
- **N6. Layouts that change**, each in the specification of its component:
  - a compact block with a date or time field and three controls or more takes a column ([space.md](space.md), C17);
  - the total of a `Pagination` takes a line of its own ([pagination.md](pagination.md), R16);
  - the separator of a range field takes less room (4 px at each side), and the clear button takes the place of the calendar or
    clock icon (the icon is shown while there is nothing to clear). The two inputs of a field of 288 px are then 114 px wide, and
    the longest placeholders of the languages of the site are whole also in a wider system font (Roboto, Noto Sans);
  - an `inline` form becomes vertical ([form.md](form.md), FORM-3);
  - the popups of a menu stay inside the width of the screen, over the menu if need be ([menu.md](menu.md), [popup.md](popup.md)).
- **N7. At any width** (defects found on the way, not part of the narrow look): a width asked of a popup in numbers is not taken past
  the viewport ([popup.md](popup.md)); a pile of notifications is no wider than its place ([notification.md](notification.md)).

## Limits

- The threshold is the width of the **viewport**, not of the container: a narrow column on a wide screen keeps the usual sizes (no
  container queries at the browser floor).
- The layout of N6 for a compact block starts in the browser: a page rendered on a server shows a row until it hydrates.
- A screen narrower than 320 px, and a long text of an application, are not promised to fit.
- Not checked on a real phone.

## Tests

- N1 to N5: `e2e/phone.spec.ts` ("sizes below 400 px"), `tests/tokens.test.ts`.
- N6, N7: `e2e/phone.spec.ts`, `tests/SpaceCompact.test.ts` (C17), `tests/popupPlacement.test.ts` (`keepInWidth`).
- The pages of the site on a screen of 320 px: `docs/e2e/site.spec.ts`, "demos of a component page: on the narrowest phone".

## Dependencies

Rule 5.5: no component is imported. Design tokens (`tokens.css`) and the media queries of the components named in N6.

## Quality matrix

| Row | Status | Where |
|---|---|---|
| WAI-ARIA | n/a | no role, name or key changes: sizes and layout only |
| Forced colors | n/a | no color changes |
| IME | n/a | no text input of its own |
| Touch | test | `e2e/phone.spec.ts` (sizes: nothing under 24 px; what is opened stays on the screen) |
| Browsers | test | `npm run test:e2e` (Chromium, Firefox and WebKit): `e2e/phone.spec.ts` |
| Browser floor | test | `npm run test:floor`: the CSS audit covers the media queries |
| Screen reader | n/a | nothing new is said: the components keep their roles and names, and their own tests |
