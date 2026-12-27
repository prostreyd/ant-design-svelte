# Space specification

Status: **decided 2026-12-01, implementation in `feat/date-picker`** (built before DatePicker, which takes part in the compact
mode).

**Source.** No source code of Ant Design (React, Vue, Angular) was read. Used: the documentation text of the three libraries (the
React API read again on 2026-12-01), the type declarations of `ant-design-vue` 4.2.6 (`es/space/index.d.ts`), the changelogs, the
names of the parts on the React page "Semantic DOM", and the observation of the public demos below. API inspired by Ant Design
(MIT); the implementation is original for Svelte.

## What it is

`Space` puts an equal gap between elements. `SpaceCompact` joins form controls into one block: their borders overlap and only the
outer corners stay round. `SpaceAddon` is a cell of text in such a block.

| Ant Design | Ours |
| --- | --- |
| `Space` | `Space`, with `SpaceItem` where a separator or the styles of an item are wanted |
| `Space.Compact` | `SpaceCompact` |
| `Space.Addon` | `SpaceAddon` |

## Differences React / Vue / Angular

| Level | React | Vue | Angular | Ours |
| --- | --- | --- | --- | --- |
| Presence | `Space`, `Space.Compact`, `Space.Addon` (5.29.0) | `Space`, `Space.Compact` | `nz-space`, `nz-space-compact` | all three parts |
| `size` | `small` \| `middle`/`medium` \| `large` \| number, or a pair; default `small` | `small` \| `middle` \| `large` \| number, or a pair (types) | the same, or a pair | all forms; `medium` is the name, `middle` accepted |
| direction | `orientation`, `vertical`; `direction` deprecated | `direction` | `nzDirection` | `orientation` and `vertical`, `orientation` wins (as in `RadioGroup`) |
| `align` | `start` \| `end` \| `center` \| `baseline` \| `stretch` (6.6.0) | without `stretch` | without `stretch` | React's five |
| `wrap` | boolean | boolean | boolean | the same |
| separator | `separator` (`split` deprecated), a node | `split`, node or slot | `nzSplit`, string or template | `separator: string \| Snippet`, drawn by `SpaceItem` |
| `classNames`, `styles` | `root`, `item`, `separator` (also a function) | no | no | the object form (a function: not taken, as in the other components) |
| Compact `block` | boolean | boolean | boolean | the same |
| Compact direction | `orientation`, `vertical` | `direction` | `nzDirection` | as `Space` |
| Compact `size` | `large` \| `medium` \| `small`, default `medium` | `large` \| `middle` \| `small` | `large` \| `small` \| `default` | `large` \| `medium` \| `small`; `middle`, `default` accepted |
| Addon | `children` | no | no | `children` |
| Controls of the compact mode | Button, AutoComplete, Cascader, DatePicker, Input, Input.Search, InputNumber, Select, TimePicker, TreeSelect | the same without InputNumber | Button, Cascader, DatePicker, Input, Select, TimePicker, TreeSelect | those we have (C10) |

## Value forms per prop

| Prop | React | Vue | Angular | Our type | Narrowing |
| --- | --- | --- | --- | --- | --- |
| `size` | string, number, pair | string, number, pair | string, number, pair | `SpaceSize \| [SpaceSize, SpaceSize]` | none |
| `separator` | node | node, slot | string, template | `string \| Snippet` | a number has to be written as text |
| `align`, `orientation` | string | string | string | unions | none |
| `wrap`, `vertical`, `block` | boolean | boolean | boolean | `boolean` | none |
| `children` of the addon | node | — | — | `Snippet` | a text is written between the tags |

## Deprecation check (rule 5.3)

`direction` (React, replaced by `orientation`) and `split` (replaced by `separator`) are not taken.

## API

### Space

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Direction of the row. Wins over `vertical`. |
| `vertical` | `boolean` | `false` | The short form of `orientation="vertical"`. |
| `size` | `SpaceSize \| [SpaceSize, SpaceSize]` with `SpaceSize = 'small' \| 'medium' \| 'middle' \| 'large' \| number` | `'small'` | The gap: 8, 16, 24px or a number of px; a pair is `[between columns, between rows]`. |
| `align` | `'start' \| 'end' \| 'center' \| 'baseline' \| 'stretch'` | see SP4 | Across the direction. |
| `wrap` | `boolean` | `false` | A horizontal row goes on in the next line. |
| `separator` | `string \| Snippet` | — | Between the items (SP6). |
| `classNames`, `styles` | `root`, `item`, `separator` | — | Parts. |
| `children` | `Snippet` | — | The elements. |
| `class`, `style`, native attributes | | | The root element. |

### SpaceItem

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `Snippet` | — | One item. |
| `class`, `style`, native attributes | | | The element of the item. |

### SpaceCompact

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `block` | `boolean` | `false` | As wide as the parent. |
| `orientation`, `vertical` | as `Space` | horizontal | Direction of the block. |
| `size` | `'large' \| 'medium' \| 'middle' \| 'small' \| 'default'` | — | The size of the controls that name none of their own. |
| `children` | `Snippet` | — | The controls. |
| `class`, `style`, native attributes | | | The root element. |

### SpaceAddon

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `Snippet` | — | The content of the cell. |
| `class`, `style`, native attributes | | | The root element. |

Enum props follow the Button rule: a value outside the contract throws in development and tests and falls back in production.

## Behavior

### Space

- **SP1.** One element (`inline-flex`, no role); the children are its flex items, with no element of ours around them (decision D1).
- **SP2.** `orientation` wins over `vertical`; the default is a horizontal row.
- **SP3.** `size` is the gap: `small` 8px, `medium` (`middle`) 16px, `large` 24px, a number in px, `0` included; a pair sets the gap
  between columns and between rows. Tokens `--ads-space-gap-sm`, `-md`, `-lg`.
- **SP4.** `align`: the five values. Without it a horizontal row is centered; in a vertical one an element keeps its own width (the
  start side) and a `SpaceItem` fills the width, as the wrapper of Ant Design does. **A difference:** without `SpaceItem` a block
  element of a vertical Space is as wide as its content, where Ant Design's wrapper lets it fill the width.
- **SP5.** `wrap` lets a horizontal row go on in the next line; in a vertical one it changes nothing.
- **SP6.** `separator` is drawn by each `SpaceItem` before itself, as a flex item of its own; the one of an item that is the first
  child of the Space is not shown. It follows `{#if}` and `{#each}` and works in the server render. Elements that are not in a
  `SpaceItem` have no separator; in development a `separator` with no `SpaceItem` is warned about. The separator is read by a screen
  reader like any text (as in Ant Design).
- **SP7.** `classNames` and `styles` for `root`, `item` (every `SpaceItem`) and `separator`.
- **SP8.** The font of the content is untouched (React changelog 5.4.1). Right-to-left mirrors the row.
- **SP9.** A nested `Space` has its own settings; the items of the inner one do not take the separator of the outer one.

### SpaceCompact

- **C1.** One element (`inline-flex`); `vertical` stacks the controls; `block` makes it as wide as its parent.
- **C2.** Only the outer corners of the block are round; the corners that meet are square. Logical corners: right-to-left mirrors.
- **C3.** Adjacent borders overlap by the width of one border: the line between two controls is as thick as one border.
- **C4.** The border of the hovered control lies over its neighbours', the one of the focused control over the hovered; a control
  with a status lies over a plain one.
- **C5.** A single control keeps all its corners.
- **C6.** A compact block inside another is joined with it: only the corners at the ends of the whole stay round.
- **C7.** A control that names no `size` takes the `size` of the block; its own wins.
- **C8.** A control inside a wrapper (the element of a `Tooltip` around it) stays joined (React changelog 5.4.3).
- **C9.** Nothing of the mode reaches what a control opens: popups, `Modal`, the menu of a `Dropdown` (React changelog 5.0.2).
- **C10.** `Button`, `Input`, `InputPassword`, `InputSearch`, `InputTextArea`, `Select`, `DatePicker`, `DateRangePicker`,
  `TimePicker`, `TimeRangePicker` take part; the others when they exist. Other content stands in the row unchanged.
- **C11.** Two solid buttons side by side stay told apart by a line between them (React changelog 6.2.3).
- **C12.** Nothing is cut: the border and the focus ring of every control are whole, also of an `Input` with `allowClear` (React
  changelog 6.1.1).
- **C13.** The input and the button inside an `InputSearch` stay joined, and the outer corners follow the block.
- **C14.** How a control learns its place (decision D3): `SpaceCompact` sets custom properties on its direct children:
  `--ads-compact-ss`, `-se`, `-es`, `-ee` (the four logical corners) and `--ads-compact-mi`, `-mb` (the overlap with the next
  control). Each control applies them to itself, and raises itself while hovered, focused or marked with a status. These
  `:global` selectors of the direct children are the one exception to rule 5.5, allowed by the maintainer (2026-12-01). It works
  in the server render and through a wrapper, also one without a box of its own (`display: contents`, as of `Tooltip` and
  `Dropdown`): a margin or a layer set on the wrapper itself would do nothing (found in the first browser run). Content that is
  not a control of C10 does not overlap. The size and the fact of being joined come through a context (`internal/compact`).
- **C15.** Where there is less room than the controls ask for (2026-12-03): a `Select` shrinks no further than its value, as in
  React and Vue (black box, the same widths at 238 px: 97, 66 and 76 px). A `DatePicker` or `TimePicker` does not claim the
  width of the block: it starts from its content, takes what the others leave and keeps its icon; the block says along which
  direction it may grow (`--ads-compact-grow`). Before, both could shrink to nothing and the value was cut at every width.
  Since 2026-12-23 it is no narrower than a date, a range than two, while the others have 200px (150px) left: beside an Input the
  date was cut by 5px.
  In a row that is not a `block`, a `Select` beside a date or time field is as wide as its content (2026-12-27): it asked for the
  whole width of a row that is only as wide as its controls, and the time was cut. A row without such a field is as before.
  A value longer than the room can push the block past its container, as in React and Vue.
- **C16.** A compact row that is not a `block` is no wider than its container: its controls shrink (2026-12-03). **A difference:**
  React and Vue let such a row stick out (black box, 289 px in 238 px).
- **C17.** On a screen narrower than 400 px ([narrow-screens.md](narrow-screens.md), 2026-12-04) a `block` that is not vertical
  takes a **column** when a `DatePicker`, `DateRangePicker`, `TimePicker` or `TimeRangePicker` is joined to it and it has three
  controls or more: each control is as wide as the block, and the outer corners are those of a vertical block. Two controls stay
  in a row, and so does a block without such a field (an address between two addons). A control inside a wrapper without a box of
  its own and a control with a width written on it stretch too. The controls keep `vertical` of the context as it was: only the
  block lays them out differently. The field says that it is joined from an effect, so a server renders a row. **Ours:** React
  and Vue keep a row at every width, and a placeholder of a date is then cut at 320 px.

### SpaceAddon

- **A1.** A cell with the border and the background of a field, as high as the controls of the block, with the corners of its place.
- **A2.** Its text does not wrap, CJK text included (React changelog 6.3.6).
- **A3.** The size of the block gives it its height and text size.

## Observation of the public demos (black-box, 2026-11-30, Chromium)

The Space page of the three public sites. No source code was read.

| What | Ant Design (React) | Ant Design Vue | NG-ZORRO |
| --- | --- | --- | --- |
| Wrapper around every child | `div.ant-space-item` | the same | the same |
| Separator | a `span` between the wrappers, not hidden from assistive technology | the same | the same |
| Gap: small, middle, large | 8px, 16px, 24px | 8px (the default) and 16px seen | 8px (the default) seen |
| Container | `inline-flex`, no role | the same | the same |
| Horizontal, no `align` | centered | centered in the first demo | not set in the first demo |
| Compact: wrappers | none: the controls are direct children | the same | the same (a hidden helper element of AutoComplete) |
| Compact: who knows the place | each control gets a class: item, first, last (also `vertical`) | the same, also inside a wrapper around a disabled button with a tip | the same |
| Compact: overlap | `margin-inline-end: -1px` on all but the last (vertical: the block end) | the same | the same |
| Compact: layer of an item | 2; hover 4, keyboard focus 3 | auto; hover 2 | auto; hover and focus 2 |
| Nested compact | joined as one block (outer corners only) | no demo | no demo |
| `Space.Addon` | in a demo | no | no |
| A popup opened from a joined control | no compact class | the same (also the picker) | the same |

## Public record (changelogs)

Each of these is a requirement above with a test: `size={0}` has to work (React 5.18.1, Vue 3.0.0-beta.5, SP3); the compact context
must not reach what a control opens (React 5.0.2, 5.13.2, C9); a control wrapped by a Tooltip stays joined (5.4.3, C8); borders are
not cut (5.27.0, 6.1.1, 6.2.3, 5.0.5, C11, C12); a single child keeps its corners (5.0.2, C5); `Input` with a counter (5.13.3) and
`TextArea` (5.23.4) fit; `Space.Addon` does not wrap CJK text (6.3.6, A2); `Space` does not change the font (5.4.1, SP8).

## Decisions (the maintainer)

- **D1 (2026-12-01): A.** A flex row or column with a gap, without wrappers; `SpaceItem` for the separator and the styles of an item.
- **D2 (2026-12-01).** The controls of C10.
- **D3 (2026-12-01).** CSS custom properties set by `SpaceCompact`, with the one `:global` exception.
- **D4 (2026-12-01).** `SpaceAddon` in the first version.
- **D5 (2026-12-01): Orca is needed** (the proposal was "not needed").

## Tests (each item is at least one test)

- SP, C7, C9, A: `tests/Space.test.ts`, `tests/SpaceCompact.test.ts`, `tests/SpaceServer.test.ts`.
- C15, C16: `e2e/narrow.spec.ts`. C17: `e2e/phone.spec.ts`, `tests/SpaceCompact.test.ts`, `tests/SpaceServer.test.ts`.
- Geometry in a browser (gaps, corners, overlap, layers, nested, wrappers, popups, forced colors, right-to-left): `e2e/space.spec.ts`.
- Speech: `screen-reader/space.spec.ts`.

## Страница на сайте

Examples: basic, vertical, size, align, wrap, separator, compact (fields with buttons), compact vertical, addon, nested compact,
semantic parts. Tables: the four APIs and the tokens.

## Dependencies

Rule 5.5: no component is imported.

| Needs | Kind | Why |
| --- | --- | --- |
| `internal/compact` | primitive, new | The size context of a compact block, read by the controls of C10 and reset by what they open. |
| helpers | helper | `env`, `options`, `semantic` from `src/lib/internal/`. |
- **`internal/config`** (2026-12-18, with ConfigProvider): the `space` key of the providers above gives `class`, `style`,
  `classNames`, `styles` and the defaults of the table of keys (`specs/config-provider.md`, Q10, C13).

## Quality matrix

| Row | Status | Where |
|---|---|---|
| WAI-ARIA | test | `tests/Space.test.ts` (no role, the order of the page), `e2e/space.spec.ts` (Tab order) |
| Forced colors | test | `e2e/space.spec.ts` (the joined borders and the separator line of solid buttons) |
| IME | n/a | no text input of its own: the controls have their own tests |
| Touch | n/a | not interactive: layout only |
| Browsers | test | `npm run test:e2e` (Chromium, Firefox and WebKit): `e2e/space.spec.ts` |
| Browser floor | test | `npm run test:floor`: the Space page of `scripts/floor/smoke.cjs` |
| Screen reader | test | `screen-reader/space.spec.ts` (Orca with Firefox); NVDA, JAWS, VoiceOver and a phone are not checked |

## Implementation notes (2026-12-24): the three views check

- A vertical or wrapping Space has `max-width: 100%`, so a long button in it is cut. A horizontal one that does not wrap keeps the widths of its children.
- SpaceCompact counts a padding of its own in its width.
