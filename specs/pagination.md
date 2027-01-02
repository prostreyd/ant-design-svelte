# Pagination specification

Status: **agreed, implemented and released 2026-12-03 in 0.21.0** (tests, the page on the site and the Orca test). The maintainer answered D1 **A**, D2 **B**, D3 **A**, D4 **A**, D5 **Orca needed**, changed P4 (the simple form **does**
report a change to the same page, as React) and accepted the other proposals.

**Source.** The source code of Ant Design (React, Vue, Angular) was **not read** for this component. The comparison uses the documentation, the changelogs, the trackers and
black-box observation (CLAUDE.md sections 2, 5.3 and 9.2): the public demos, and the **published bundles** of `antd` and `ant-design-vue` rendered in an empty page, where only the
resulting DOM was read, so that the three versions could be given the same input. There is no section "Исходник, консультации" because nothing was consulted.

| Source | Page | Version / date checked |
|---|---|---|
| Ant Design (React) | `components/pagination/index.en-US.md` in the repository (docs text only), the public demos on <https://ant.design/components/pagination> | docs of 6.x; 2026-12-03 |
| Ant Design Vue | `components/pagination/index.en-US.md` in the repository (docs text only; standing permission), the demos on <https://antdv.com/components/pagination> | 4.2.6; 2026-12-03 |
| NG-ZORRO (Angular) | `components/pagination/doc/index.en-US.md` (docs text only), the demos on <https://ng.ant.design/components/pagination/en> | `master`; 2026-12-03 |
| Published bundles | `antd` 5.29.3, 6.4.0, 6.4.5, 6.5.0, 6.5.1, 6.6.0, 6.7.2 and `ant-design-vue` 4.2.6 from unpkg, in Chromium | 2026-12-03 |
| Changelogs | React `CHANGELOG.en-US.md`, Vue `next/CHANGELOG.en-US.md`, Angular `CHANGELOG.md` | 2026-12-03 |
| Trackers | GitHub search of the three repositories; the text of five items with code removed | 2026-12-03 |

## What it is

A **Pagination** is a row of controls that picks one page of a long list: previous and next, the page numbers (the far ones folded into a "jump" control), and, optionally, a
text with the totals, a selector of the page size, a field that jumps to a page, or a compact "simple" form with one field. It does not hold or slice the data: it gives the
application the page number and the page size. All three libraries have it. `Table` and `List` will use it later (`paginationProps`).

## Parts and elements

```
<nav class="ads-pagination" aria-label="Pagination">      root: the landmark, the flex row, alignment
  <ul class="ads-pagination-list">
    <li class="ads-pagination-total">                      only with showTotal
    <li class="ads-pagination-prev">   <button>
    <li class="ads-pagination-item">   <button>            one per page shown; the current one has aria-current="page"
    <li class="ads-pagination-jump">   <button>            the folded pages: an ellipsis that shows a double arrow on hover and focus
    <li class="ads-pagination-next">   <button>
    <li class="ads-pagination-options">                    the size changer (Select) and the quick jumper
```

In the simple form the page items are replaced by `li.ads-pagination-simple-pager`: `<input> / 5`, or the text `1 / 5` when read only.

## What the three libraries do (black-box, Chromium, 2026-12-03)

### The list of pages

The same inputs given to React 6.7.2 and Vue 4.2.6. `<<` and `>>` are the jump controls, `[n]` the current page.

| Total pages, current | React 6.5.0 and later | React up to 6.4.5, Vue, Angular |
|---|---|---|
| 7 or fewer | all pages | all pages |
| 20, 1 | `[1] 2 3 4 5 >> 20` | the same |
| 20, 4 | `1 2 3 [4] 5 >> 20` | `1 2 3 [4] 5 6 >> 20` |
| 20, 5 | `1 << 4 [5] 6 >> 20` | `1 << 3 4 [5] 6 7 >> 20` |
| 20, 10 | `1 << 9 [10] 11 >> 20` | `1 << 8 9 [10] 11 12 >> 20` |
| 20, 17 | `1 << 16 [17] 18 19 20` | `1 << 15 16 [17] 18 19 20` |

React changed it in 6.5.0 on purpose: the number of slots stays **7**, so the "next" button no longer moves when a jump control appears or disappears (React PR 58282, from
issue 58270). Measured: the "next" button stays at the same place on pages 1, 4, 5, 10, 46, 47 and 50 of 50 (it moves only when the numbers gain digits). The older column was measured
in full on Vue 4.2.6, and on React 6.4.5 for pages 4, 5 and 10 of 20. With `showLessItems` React 6.7.2 and Vue
4.2.6 are **identical**: all pages up to 5; near the start `1 2 3 >> N` (pages 1, 2) and `1 2 3 4 >> N` (page 3); near the end the mirror of it; in the middle
`1 << c-1 [c] c+1 >> N`. Angular with the same inputs as its demo shows the older, wider list.

### Other behaviour (React 6.7.2, with Vue 4.2.6 where it differs)

| Case | React | Vue 4.2.6 / Angular |
|---|---|---|
| `total` 0 | previous and next disabled, a "1" that is not current | the same |
| `hideOnSinglePage` | nothing is rendered when there is one page or none | the same |
| `current` past the last page | the last page is shown as current; **no** `onChange` | the same (Vue) |
| `current` 0 or negative | page 1 is current | Vue: no page is current |
| `current` 2.5 | no page is current | the same |
| `pageSize` 0 | a page "Infinity" | Vue the same; Angular fixed a crash (21.3.1) |
| size changer | appears when `total > 50`; options 10, 20, 50, 100; a `pageSize` outside them is added in order; searchable | Vue: the same, not searchable; Angular: off by default, options 10, 20, 30, 40, not searchable |
| change of the page size | `onShowSizeChange(oldCurrent, size)`, then `onChange(page, size, { recommendPage })`; the page number is kept unless it is past the end | Vue passes the **new** page to `showSizeChange`; no `recommendPage` |
| quick jumper | not drawn with one page; Enter or blur; only digits can be typed; above the last page goes to the last, 0 to the first; the field empties | Vue: drawn with one page, any text can be typed |
| `goButton` | `true`: a button; a string or node: put inside a `span` that the keyboard cannot reach | |
| jump control | 5 pages, 3 with `showLessItems` | the same |
| simple form | a field and `/ N`; ArrowUp previous, ArrowDown next, Enter and blur apply; a number above the last page is rewritten **while typing**; ArrowUp on page 1 reports a change to page 1; with `simple` and `goButton` the markup breaks (an `li` inside a `span`) | Vue: no change on blur, the number is rewritten while typing too, no options drawn. Angular: the number is limited on Enter, not while typing; no change on blur |
| keyboard | every control is a Tab stop; Enter and Space (since 6.7.0); no arrow keys | Vue: Enter only. Angular: **the page numbers cannot be reached with Tab** |
| focus after a press that removes or disables the control | **lost to `body`** | the same (Vue and Angular) |
| `itemRender` with a link `<a href>` | the element is the control: `aria-label`, `aria-current` and `tabindex` are added to it; one Tab stop; the press reports `onChange` and the link navigates | Vue: the element is put **inside** a focusable `li`: two Tab stops for a page; the press does both too. Angular: the template replaces the content of the item (seen with a text, not tried with a link) |
| `showTotal` | a function; a returned element is rendered as markup, a string as text | Vue: the same. Angular: a template only |
| names | `aria-label` "Page 3", "Previous Page", "Next 5 Pages"; `aria-current="page"`; no `nav` landmark | Vue and Angular: `title` only |
| `disabled` | nothing is focusable (since 6.7.0) | |
| narrow window (CSS, whatever `responsive` says) | at 992 px and below the neighbours of the jump controls are hidden; at 576 px and below the size changer and the quick jumper are **hidden**; the row never wraps | Vue the same; Angular hides the options only (measured at 375 px) |
| `responsive` | without `size`, small on a window of the `xs` range | documented the same, not measured |

**Geometry and colors of React** (desktop). Items 32 x 32 (small 24, large 40), gap 8 px (small 4, large 12), radius 6, font 14; a transparent 1 px border; the current page has a
primary border (`#1677ff`), primary text, weight 600, white background; hover of a page: primary light (`#4096ff`) border and text; previous and next: icon 12 px, hover
background `rgba(0,0,0,.06)`; the ellipsis `rgba(0,0,0,.25)`, on hover and focus a primary double arrow instead; disabled text `rgba(0,0,0,.25)`, the disabled current page
`rgba(0,0,0,.15)` background; focus ring `3px solid #91caff`, offset 1 px; the size changer is 16 px after the items (default and large), the quick jumper 8 px after it, its field 50 px wide
(small 44); `align` is `justify-content`.

## Public record (changelogs and trackers)

Turned into requirements (rule 9.2: only public traces).

| Trace | What it says | Where it goes |
|---|---|---|
| React 6.7.0 (58604), tracker 58072 | names, roles and states of the controls were missing; Space; disabled controls | A11y, K1 |
| React 6.6.8 (59573) | focus ring and jump icons did not appear on keyboard focus | R12 |
| React 6.6.8 (59638) | repeated presses on a jump control selected text | R12 |
| React tracker 59470 (open) | a disabled Pagination kept Tab stops; the simple form lost "next" on page 1 | R10, R9 |
| React 6.7.0 (59548) | `0` as custom item content was dropped | R14 |
| React 6.5.0 (58151), tracker 58147 | the ellipsis wrapped inside a `word-wrap` container | R13 |
| React 6.5.0 (58282) | the layout shifted when a jump control appeared | D1, R2 |
| React 6.5.1 (58579) | the size changer grew to the full width inside a form item | R6 |
| React 6.5.1 (58654) | `responsive` set later did not react to the width | R11 |
| React 6.2.2 (56715) | misalignment with a larger font size | R13 |
| React 6.0.0 (55700) | the quick jumper accepts digits only | R7 |
| React tracker 28413 (open) | unknown or infinite `total` | not taken in v1.0 (reserved) |
| Angular 21.3.1 | crash with a page size of 0 | R1 |
| Angular 17.4.0 | accessible names of the items | A11y |
| Angular 12.0.0 | inside a form, a press submitted the form | R15 |
| Angular 10.0.2 | the jumper took non-numbers | R7 |
| Angular 1.0.0 | `total` 0 with `hideOnSinglePage` still showed | R3 |
| Angular 0.5.1 | repeated events; text selected on double click | R4, R12 |

## Differences React / Vue / Angular (CLAUDE.md section 5.2)

| Level | React 6.x | Vue 4.2.6 | Angular | Ours |
|---|---|---|---|---|
| Presence | `Pagination` | `a-pagination` | `nz-pagination` | `Pagination` |
| Page | `current`, `defaultCurrent` | `v-model:current`, `defaultCurrent` | `[(nzPageIndex)]` | `bind:current` (a plain value is the initial one) |
| Page size | `pageSize`, `defaultPageSize` | `v-model:pageSize`, `defaultPageSize` | `[(nzPageSize)]` | `bind:pageSize` |
| Total, disabled | `total`, `disabled` | the same | `nzTotal`, `nzDisabled` | the same as React |
| One page | `hideOnSinglePage` | the same | `nzHideOnSinglePage` | `hideOnSinglePage` |
| Folding | `showLessItems` | the same | none | `showLessItems` |
| Size changer | `showSizeChanger: boolean \| SelectProps`, `pageSizeOptions`, `totalBoundaryShowSizeChanger` (6.2) | `showSizeChanger: boolean`, `pageSizeOptions` | `nzShowSizeChanger`, `nzPageSizeOptions` | as React |
| Quick jumper | `showQuickJumper: boolean \| { goButton }` | `boolean` | `nzShowQuickJumper` | as React |
| Totals | `showTotal(total, range)` | the same | `nzShowTotal` template | `showTotal` (D4) |
| Simple form | `simple: boolean \| { readOnly }` | `boolean` | `nzSimple` | as React |
| Size | `size: 'large' \| 'medium' \| 'small'` | `'small' \| ''` | `'small' \| 'default'` | React's, with `middle` and `default` as aliases (as `Select`) |
| Responsive size | `responsive` | `responsive` | `nzResponsive` | `responsive` |
| Alignment | `align` (5.19) | none | `nzAlign` (20.4) | `align` |
| Native tooltips | `showTitle` | `showTitle` | none (always) | `showTitle` |
| Custom item | `itemRender(page, type, original)` | the same, or a slot | `nzItemRender` template (`prev_5`, `next_5`) | `itemRender` snippet (D3) |
| Events | `onChange(page, pageSize, info)`, `onShowSizeChange(current, size)` | `change`, `showSizeChange` | `nzPageIndexChange`, `nzPageSizeChange` | `onchange`, `onshowsizechange` |
| Custom parts | `classNames`, `styles` (`root`, `item`; 6.0), `components.sizeChanger` (6.6) | none | none | `classNames`, `styles`; `components` not taken |
| Locale | through `ConfigProvider` | the same | `nzI18n` | a `locale` prop (P9) |
| Global config | `ConfigProvider` | the same | `nz-config` | v1.1 |

Not taken, with the reason:

- **Angular only:** nothing beyond the names of the framework (`nzPageIndexChange` is `bind:current`).
- **React or Vue, Svelte idiom:** `defaultCurrent`, `defaultPageSize` (`$bindable` covers the initial value, as `Select` and `Switch`).
- **React, not suited to Svelte or not now:** the function form of `classNames` and `styles` (compute the object in `$derived`, as everywhere in the library); `components.sizeChanger`
  (reserved: v1.1, a snippet `sizeChanger`); `ConfigProvider` (v1.1); `total` of `Infinity` or `undefined` (reserved, v1.1).
- **Colors:** React has no `variant` or `shape` here (tracker 55338 only asks); nothing to take.

## Value forms per prop (rule 5.2, item 4)

| Prop | React | Vue | Angular | Ours | Narrowing |
|---|---|---|---|---|---|
| `current`, `pageSize`, `total` | `number` | `number` | `number` | `number` | none |
| `pageSizeOptions` | `number[]` | `string[] \| number[]` | `number[]` | `Array<number \| string>` | none |
| `showSizeChanger` | `boolean \| SelectProps` | `boolean` | `boolean` | `boolean \| ComponentProps<typeof Select>` | none |
| `showQuickJumper` | `boolean \| { goButton: ReactNode }` | `boolean` | `boolean` | `boolean \| { goButton?: boolean \| string \| Snippet }` | none |
| `showTotal` | function returning a node (a string is one) | function | template | `Snippet<[total, range]>` | **a function that returns a string is not accepted (D4)** |
| `simple` | `boolean \| { readOnly }` | `boolean` | `boolean` | `boolean \| { readOnly?: boolean }` | none |
| `itemRender` | function returning a node | function or slot | template | snippet (D3) | the same limit as `showTotal` |

## API (proposed)

`import { Pagination } from 'svelte-ant-design'`.

| Prop | Type | Default | Notes |
|---|---|---|---|
| `current` | `number`, `bind:current` | `1` | |
| `pageSize` | `number`, `bind:pageSize` | `10` | |
| `total` | `number` | `0` | the number of items, not of pages |
| `disabled` | `boolean` | `false` | |
| `size` | `'small' \| 'medium' \| 'large'` (`'middle'`, `'default'`) | `'medium'` | |
| `responsive` | `boolean` | `false` | without `size`: small on a window of the `xs` range |
| `align` | `'start' \| 'center' \| 'end'` | `'start'` | |
| `hideOnSinglePage` | `boolean` | `false` | |
| `showLessItems` | `boolean` | `false` | |
| `showSizeChanger` | `boolean \| SelectProps` | `total > totalBoundaryShowSizeChanger` | the object is given to the `Select` (R6) |
| `totalBoundaryShowSizeChanger` | `number` | `50` | |
| `pageSizeOptions` | `Array<number \| string>` | `[10, 20, 50, 100]` | |
| `showQuickJumper` | `boolean \| { goButton?: boolean \| string \| Snippet }` | `false` | |
| `simple` | `boolean \| { readOnly?: boolean }` | `false` | |
| `showTitle` | `boolean` | `true` | the native `title` tooltips |
| `showTotal` | `Snippet<[total: number, range: [number, number]]>` | none | D4 |
| `itemRender` | `Snippet<[item: PaginationItemInfo]>` | none | D3 |
| `locale` | `Partial<PaginationLocale>` | English | P9 |
| `onchange` | `(page: number, pageSize: number, info?: { recommendPage: number }) => void` | none | `info` only when the page size changed; R4, R9 |
| `onshowsizechange` | `(current: number, size: number) => void` | none | before `onchange` |
| `classNames`, `styles` | `Partial<Record<'root' \| 'item', …>>` | none | `item` is previous, next and every page (as measured in React: not the jump controls) |
| `class`, `style`, `...rest` | the attributes of the `nav` | | `id`, `aria-label`, `data-*` |

`PaginationLocale`: `label` ("Pagination"), `prevPage`, `nextPage`, `prev5`, `next5`, `prev3`, `next3`, `page` ("Page", the field of the simple form),
`pageNumber(n)` ("Page 3", a function so that a language can put the number where it wants), `itemsPerPage` ("/ page"), `pageSize` ("Page Size"),
`jumpTo` ("Go to"), `jumpToUnit` ("Page"), `jumpToConfirm` ("OK"). The English texts are exported as `PAGINATION_LOCALE`.

No methods and no `children`.

## Behavior

- **R1. Numbers.** `total` that is negative or not a number is 0. A `pageSize` that is not a positive whole number is 10, with a development warning. The number of pages is
  `max(1, ceil(total / pageSize))`.
- **R2. The list of pages.** As D1.
- **R3. `hideOnSinglePage`** renders nothing when there is one page, also for `total` 0.
- **R4. A change of page** reports `onchange` once. A press on the current page or on a disabled edge reports nothing, and so does an entry that is the number of the page
  itself, however it is written (`3` or `03` on page 3). What can report while the page stays: an entry of a field that only the limits turn into the page that is shown
  (R7, R9) and the arrows of the simple form (P4), as React and Vue do.
- **R5. `current` outside the range** is shown as the nearest page (a fraction is rounded down). The bound value is not rewritten and nothing is reported, as in React.
- **R6. Size changer.** A `Select` of this library, as wide as its text, with the size and `disabled` of the Pagination. A current size outside the options is added in order.
  Choosing a size reports `onshowsizechange(oldCurrent, size)`, then `onchange(page, size, { recommendPage })`; `page` is the old one, limited to the new last page;
  `recommendPage` is the page that holds the first item of the old page. A `pageSizeOptions`, `options`, `onchange` or `aria-label` given in the object takes effect (its
  `onchange` is called too); `value` is ours.
- **R7. Quick jumper.** Not drawn with one page. Digits only (a composition of an input method is left to finish first); input that holds no digit, a letter typed over a
  selected number, leaves the number (as React).  Enter or leaving the field applies; above the last page
  is the last, 0 is the first, an empty field does nothing; the field empties. A number past the range is reported also when it gives the page that is shown (`0` on the
  first page, `999` on the last; Q1). With `goButton` the field applies on Enter and on the button, not on blur; a string or a snippet is put in a real button.
- **R8. Jump controls** move 5 pages (3 with `showLessItems`), limited to the range.
- **R9. Simple form.** A field with the page and `/ N`. Digits only; ArrowUp previous, ArrowDown next; Enter and blur apply; the number is limited when applied, not while it is
  typed. `onchange` is called on every arrow (also on the first and the last page, with the page that stays) and on applying a number that is not the page's own, `0` on
  the first page included; nothing edited, the page's own number, or a number past the last page while on the last page (Q2) reports nothing, and the field returns to the
  page; Enter and then blur report once. An empty field returns to the current page and
  reports nothing (React goes to page 1, Vue leaves the field empty; kept by the maintainer on 2026-12-03). With nothing to show (`total` 0) neither the arrows nor an entry report anything, as React.
  `readOnly` draws text. The size changer and the quick jumper still work. Previous and next work at every page but the
  edge they lead past.
- **R10. Disabled.** Every control is disabled and out of the Tab order, the size changer and the fields too. What is disabled (also "previous" on the first page and "next" on
  the last) does not answer the pointer: no hover colors or background (as all three).
- **R11. `responsive`** follows the window while it is on, also when set later. `size` wins over it.
- **R12. Looks.** The jump control shows an ellipsis, and the double arrow on hover and on keyboard focus; repeated presses select no text; motion is off with
  `prefers-reduced-motion`.
- **R13. Layout.** The text of an item never wraps; an item grows with the digits of its number; a larger font keeps the row aligned. A change of the current page does not move
  "next" (with D1 A and the default list).
- **R14. `0`** as custom content is shown.
- **R15. Inside a form** no control submits it, and Enter in the fields does not either; nor does Enter on a size changer that searches (a closed `Select` that searches leaves
  Enter to the browser, so the Pagination stops it on its own size changer).
- **R16. Narrow windows** (D2 B, as React and Vue; media queries on the window, whatever `responsive` says): at **992 px and below** the page right after the "previous" jump and
  the page right before the "next" jump are not shown (never the current one); at **576 px and below** the size changer and the quick jumper are not shown. What still
  does not fit goes to a second line, at any width (2026-12-24, the maintainer; D2 kept the row in one line until then, as React does; Vue, MUI and Mantine wrap). Below **400 px** ([narrow-screens.md](narrow-screens.md), 2026-12-04) the controls are 28 px (large 32 px) and closer together, and the total of `showTotal`
  takes a line of its own above the pages.

## A11y

The three libraries do not describe it as a contract; WAI-ARIA has no pattern for pagination, the common form is a `nav` with a list and `aria-current`.

- **K1.** The root is a `nav` named "Pagination" (`aria-label` or the `locale` replaces it: two on a page need two names).
- **K2.** Every control is a native `button` (or the element of `itemRender`): Tab order is the reading order; Enter and Space act on a button, Enter on a link. No roving focus
  and no arrow keys on the list.
- **K3.** Names: "Page 3", "Previous Page", "Next Page", "Previous 5 Pages", "Next 5 Pages" (3 with `showLessItems`). The current page has `aria-current="page"`. Icons are hidden
  from assistive technology.
- **K4.** Previous and next at an edge are disabled. **If the control that has focus disappears or becomes disabled because of its own press, focus moves to the current page**
  (all three lose it to `body`).
- **K5.** The size changer is named "Page Size", the quick jumper field "Go to", the simple field "Page".
- **K6.** Nothing is announced beyond what the controls say; what changed in the list of data is the application's to announce.

## Colors, tokens and sizes

Component tokens `--ads-pagination-*` (item size, gap, background of the current page, border colors), with the values measured above, on the shared color tokens; the same in
the dark and accessible token files.

## Scope v1.0 (CLAUDE.md section 5.4)

- **Core:** `current`, `pageSize`, `total`, `disabled`, `size` (small), `responsive`, `hideOnSinglePage`, `showLessItems`, `showSizeChanger` (boolean), `pageSizeOptions`,
  `showQuickJumper` (boolean), `showTotal`, `showTitle`, `simple` (boolean), `itemRender`, `onchange`, `onshowsizechange`.
- **Cheap React additions:** `align`, `size="large"`, `showSizeChanger` as an object, `totalBoundaryShowSizeChanger`, `showQuickJumper.goButton`, `simple.readOnly`,
  `info.recommendPage`, `classNames` and `styles`, `locale`.
- **Reserved for v1.1 (additive):** `components`-like `sizeChanger` snippet; `ConfigProvider` defaults; an unknown or infinite `total`; ready locale objects.
- **Not taken:** the list above.

## Dependencies

Step 0 of the workflow, done on 2026-12-03 against `origin/main` (61032c1, 0.20.0) and `ai/dependencies.md` (the row "Pagination: Select; state: Breakpoints"). **Nothing is missing.**

- **Components, whole:** `Select` (the size changer: the user sees the same element and sets it with the same props); `Icon` (the ready `LeftOutlined`, `RightOutlined`,
  `DoubleLeftOutlined`, `DoubleRightOutlined`, `EllipsisOutlined`: the section on external packages of the plan names Pagination for the public icons).
- **Shared state:** `Breakpoints` (the public class of `Grid`) for `responsive`.
- **Primitives (`src/lib/internal/`):** the helpers `semantic`, `options`, `env`, and `compact` (a Pagination inside a `SpaceCompact` is not a part of the block).
- **Not taken:** `Input` and `Button`. The two fields and the controls are native elements, as the plan lists neither: they are not the field or the button a user sees elsewhere.
- **New entries in `DEPENDENCIES`** of `scripts/check-architecture.mjs`: `Pagination` to `Select`, to `Icon` and to `Grid` (`Breakpoints`). No cycle: none of the three imports
  Pagination.
- **`internal/config`** (2026-12-18, with ConfigProvider): `size` defaults to the `componentSize` of the providers above, after the small size of `responsive` on a narrow screen (`specs/config-provider.md`, C1, C7, C8).

## Решения для владельца

**All taken on 2026-12-03:** D1 **A**, D2 **B** (not the recommendation), D3 **A**, D4 **A**, D5 **Orca needed**; P4 **changed**; P1 to P3 and P5 to P10 accepted. The options stay as the record.

- **D1. The list of pages.**
  - **A (recommended).** As React 6.5.0 and later: 7 slots (`1 << 9 10 11 >> 20`); the buttons do not move.
  - B. As Vue, Angular and React up to 6.4.5: two neighbours (`1 << 8 9 10 11 12 >> 20`), 9 slots, and the "next" button moves.
  `showLessItems` is the same in both.
- **D2. Narrow screens.**
  - **A (recommended).** Hide nothing: the row wraps to a second line. The application can hide parts with `classNames` or its own CSS.
  - B. As React and Vue: at 992 px and below the neighbours of the jump controls are hidden, at 576 px and below the size changer and the quick jumper disappear (Angular
    hides only the latter).
- **D3. `itemRender`.** React: `(page, type, originalElement)`; the returned element **is** the control, and the library adds its name, state and `tabindex` to it, so a page can be a
  real link. Vue: the same arguments (function or slot); links work, but inside a focusable `li` (two Tab stops). Angular: a template with `type` and `page` that replaces the
  content of the item.
  - **A (recommended).** The snippet replaces the whole control and gets `{ type, page, active, disabled, attributes, content }`: the application spreads `attributes` on its element
    (`<a {...item.attributes} href="?page={item.page}">{@render item.content()}</a>`). Svelte cannot add attributes to an element somebody else rendered, as React does, so they are handed over.
    `type`: `page`, `prev`, `next`, `jump-prev`, `jump-next`.
  - B. The snippet changes only what is inside our button: no links, **narrower than all three**.
- **D4. `showTotal`.** React and Vue: a function that returns a string or markup. Angular: a template only.
  - **A (recommended).** A snippet `{#snippet showTotal(total, range)}`: the form of Angular, and markup works as in all three. A narrowing against React and Vue: a function that
    returns a string is not accepted (Svelte cannot tell it from a snippet).
  - B. A function `(total, range) => string`: text only, **narrower than all three**.
- **D5. Screen reader test (Orca).** A rule of this project (CLAUDE.md 9.2), nothing to compare as a decision. What a screen reader gets there: React names every control
  ("Page 3", `aria-current`); Vue and Angular give a `title` only, and Angular's page numbers cannot be reached by keyboard. **Needed (recommended):** it is a control with names
  and a state. `screen-reader/pagination.spec.ts`, run in Docker before "ready"; NVDA, JAWS, VoiceOver and a phone stay unchecked.

**Proposals (accepted unless the maintainer objects).**

- **P1.** `bind:current` and `bind:pageSize`; no `defaultCurrent`, `defaultPageSize` (React and Vue have them; Svelte idiom). Without `bind:`, the component keeps its own page after
  a press (there is no refusing "controlled" mode, as everywhere in the library).
- **P2.** Callbacks are lowercase; their arguments and order are React's, including the **old** page in `onshowsizechange` (Vue passes the new one; Angular reports the size only).
- **P3.** R5: `current` past the end is not written back (React and Vue report nothing; Angular not checked).
- **P4. Changed by the maintainer:** the simple form reports a change to the same page, as React and Vue do (R9). Elsewhere nothing is reported when the page does not change. The
  proposal was: no report at all (Angular not checked: its demos show no events). **Made precise the same day** after the walk (Q1, Q2): the arrows report on both edges; of
  the typed numbers, the quick jumper reports every number past the range, the simple form only `0` on the first page.
- **P5.** R9: the simple field limits the number when it is applied, not while typing (as Angular; React and Vue rewrite it while typing). It is applied on Enter **and on blur**, as React
  (Vue and Angular: Enter only).
- **P6.** R7: `goButton` as a string or a snippet is a real button (React puts it in a `span`; Vue and Angular have no documented `goButton`). The quick jumper is not drawn with one
  page, as React (Vue draws it).
- **P7.** The size changer is **not** searchable by default, as Vue and Angular (React's is searchable): four options need no search, and a text field opens a phone keyboard.
  `showSizeChanger={{ showSearch: true }}` turns it on.
- **P8.** K4: focus goes to the current page instead of being lost (all three lose it).
- **P9.** A `locale` prop with the texts above (English by default), until `ConfigProvider` (v1.1); the three libraries take the texts from a global setting.
- **P10.** A `nav` landmark (K1); the three libraries have a bare list.

## Quality matrix

| Row | Status | Where |
|---|---|---|
| WAI-ARIA | test | `tests/PaginationA11y.test.ts` (axe-core on every form of it; landmark, names, `aria-current`, hidden icons, no live region), `tests/PaginationBehavior.test.ts` (K2, K4), `e2e/pagination.spec.ts` (the order of Tab, Enter and Space, focus). WAI-ARIA has no pattern for pagination: the contract is K1 to K6 |
| Forced colors | test | `e2e/pagination.spec.ts` (forced colors, three engines: the current page alone is framed, the arrows stay visible) |
| IME | test | `e2e/pagination-ime.chromium.spec.ts` (a composition driven through the DevTools protocol in the quick jumper and the simple field: Enter applies nothing, nothing is filtered in the middle of it, a full-width digit counts); the same events in `tests/PaginationBehavior.test.ts`. A real keyboard is **not checked** |
| Touch | test | `e2e/pagination-touch.chromium.spec.ts` (emulated touch, Chromium: taps, targets of at least 24 px, a tap on a page over a typed number). A real device is **not checked** |
| Browsers | test | `npm run test:e2e` (Chromium, Firefox and WebKit): `e2e/pagination.spec.ts` |
| Browser floor | test | `npm run test:floor`: the Pagination checks (`paginationPage` in `scripts/floor/smoke.cjs`); run by CI (the `floor` job). Run here on 2026-12-03 only on a current Chromium, to check the script itself |
| Screen reader | test | `screen-reader/pagination.spec.ts` (Orca with Firefox through Guidepup, run in Docker, D5): the landmark, the names, the current page, the size changer with its value, the fields, focus moved to the current page. NVDA, JAWS, VoiceOver and a phone are **not checked**; the page and the README say so |

## Список тестов

One test at least for each of: every prop of the table and its default; R1 to R16; K1 to K6; P1 to P10; the list of pages for every current page of 1 to 20 pages, both with and
without `showLessItems`, against a table written from the observation above.

## Страница на сайте (done, stage 6)

`/components/pagination/` (en, ru, zh): 14 examples, the table of props (24), the table of tokens (22), accessibility notes and the differences from Ant Design. Tests:
`tests/docs/pagination-page.test.ts` and `Pagination page` in `docs/e2e/site.spec.ts`.

## Implementation notes (2026-12-03)

Settled while writing the code; none changes a decision of the maintainer, and each can be changed:

- **A link opened elsewhere** (a modifier key or another mouse button on a link of `itemRender`) changes nothing here. React and Vue were seen to report a plain press; what they
  do with a modified one was not checked.
- **A press on a control of the list wins over a number typed in the quick jumper** (the text is dropped), as React was seen to do; leaving the field any other way applies it.
- **Full-width digits** typed with an input method count as digits.
- **Right-to-left** mirrors the row and the arrow icons.
- **Focus is moved only when it would be lost:** if the application moved it during `onchange`, it stays there (K4).
- **The attributes of `itemRender`** hold `disabled` for a button; on a link it is an inert attribute and `aria-disabled` with `tabindex="-1"` and the blocked press do the work.
- **Layout:** the controls are not flex boxes and the total sits in a block of its own, so that text and markup written by the application keep their spaces (a defect found on the
  built page, then held by `e2e/pagination.spec.ts`).
- **Orca** (2026-12-03): the "(Current page)" of a control is spoken when the control is reached and when focus is moved to it (K4); **nothing is said at the press that changes the
  page while focus stays**, nor after an arrow key in the simple form, nor for a field value of one character (the same with a plain field of the browser). K6 keeps the component
  silent; an announcement of the page in the simple form would be an additive change; the maintainer decided on 2026-12-03 to keep the component silent.
- **D2 B had a cost:** the row does not wrap, so a row with a long total or with `size="large"` could be wider than a phone.
  Answered 2026-12-04 for screens narrower than 400 px (R16, [narrow-screens.md](narrow-screens.md)): rows fit 320 px from the
  first page and from the middle, in the medium and the large size, with and without a total. Words in place of the arrows or a
  very long total can still be wider. Test: `e2e/phone.spec.ts`.

## Manual walk and comparison (2026-12-03, asked for by the maintainer)

Every one of the 14 examples of the built page was driven step by step in a real browser and the frames were looked at (mouse, keyboard, narrow windows, right-to-left, the three
languages). The same random actions were then given to the Pagination and to the published `antd` 6.7.2 (2055 steps: pages, jumps, edges, keys, the two fields, the size changer,
changes of `total` from outside), with targeted cases in `ant-design-vue` 4.2.6 and, for hover and typing, on the Angular demos.

**Found and fixed** (each held by a test that failed first):

1. Disabled controls answered the pointer (pages turned primary, arrows took a background). None of the three does.
2. On the site only: the style of the demos reached into the number fields (32 px high in every size, 11 px of padding).
3. Enter on a size changer that searches submitted a form around the Pagination (R15).
4. The simple form reported `onchange(1)` on an empty list.
5. A letter typed over a selected number erased it (React keeps it).

**Differences left by the walk, decided by the maintainer on 2026-12-03 as recommended.** Before the change the neighboring cases were run again on `antd` 6 and
`ant-design-vue` 4.2.6 (Enter, blur and the button; `0`, `1`, `3`, `03`, `5`, `6`, `999`).

- **Q1. Changed.** The quick jumper: a number that only the limits turn into the page that is shown (`0` on page 1, `999` on the last) now reports `onchange`, as in React
  and Vue (R7).
- **Q2. Changed.** The simple form: a number past the last page, typed on the last page, now reports nothing, as in React and Vue (they rewrite it while it is typed).
  The same run showed that `0` typed on page 1 **is** reported by both on Enter, so that stays; and that `03` typed on page 3 is reported by neither field of theirs,
  while ours reported it in the simple form: fixed. On leaving the field, `0` on page 1 is reported by React and not by Vue; ours applies on blur and reports, as React.
- **Q3. Kept.** The simple form with `total` 0 shows `1 / 1`, as the list shows page 1; React shows `0 / 0` (after drawing `1 / 0` first), Vue `0 / 0`.

The two fields therefore differ on the last page: `999` reports in the quick jumper and not in the simple form. That is how React and Vue behave.

**Seen, the same as React and Vue, not changed:** with `showLessItems` the "next" button moves while going from page 1 to page 4 (the list grows from 5 to 7 places).

## Implementation notes (2026-12-24): the three views check

- A long total gives up its room to the pages and wraps by words, at any width; the row of pages does not wrap (D2 B; it does since the decision below).

## Implementation notes (2026-12-24): the row wraps

Decided by the maintainer after a comparison (public demos and packages run as black boxes, 320 to 768 px): at 320 px with 999 999 pages the "next" control of ours
was 50 px past the screen, and the large size of React 6.7.4 84 px. A long total that does not fit beside the pages in one line now takes a line of its own. The cost: going to a
page with longer numbers may add a line. Tests: `e2e/room.spec.ts`.

## Implementation notes (2026-12-25): typed before hydration

A number typed into the jumper or the field of the simple form before the scripts ran stays while the user is in the field, and leads to its page when the user
has left it, as any other (`specs/input.md`, "Typed before hydration"). Before, it was lost. Tests: `tests/earlyEdit.test.ts`, `docs/e2e/site.spec.ts`.

## Implementation notes (2027-01-02): the status of a form item

The `Select` of the page size does not take the status of a `FormItem` around ([form.md](form.md), Revision S: S4, S5).
