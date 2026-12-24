# Badge specification

Status: **agreed, workflow stage 2 is done** (2026-12-16). The maintainer accepted Q1 to Q5, after the rule of the text
color (Q1) was made one for every fill; see "Решения для владельца".

**Source.** The source code of Ant Design (React, Vue, Angular) was **not read** for this component. The comparison uses
documentation, change lists, issue trackers and black-box observation of the public React demo.

| Source | Page | Checked |
|---|---|---|
| Ant Design (React) | <https://ant.design/components/badge> | 6.x site, 2026-12-16 |
| Ant Design Vue | `components/badge/index.en_US.md` (docs text only) | `main` branch, 2026-12-16 |
| NG-ZORRO (Angular) | `components/badge/doc/index.en-US.md` (docs text only) | `master` branch, 2026-12-16 |

## What it is

A small mark on the corner of an element (a number or a dot), or a status dot with a text that stands on its own. A
second form, the ribbon, is a strip with a text on the corner of a card.

## Расхождения React / Vue / Angular

"Not documented" means that the page says nothing and the behavior was not checked.

| Level | React (6) | Vue (4) | Angular | Difference | Proposal |
|---|---|---|---|---|---|
| Presence | `Badge`, `Badge.Ribbon` | `Badge`, `Badge.Ribbon` | `nz-badge`, `nz-ribbon` | none | **Core:** `Badge`, `BadgeRibbon` |
| `count` | node | number, string, slot | number, template | string not in Angular | **Core** |
| `dot`, `showZero`, `overflowCount` (99) | yes | yes | yes | none | **Core** |
| `status`, `text` | 5 statuses, node | 5 statuses, string | 5 statuses, string or template | form of `text` | **Core** |
| `color` | string | string | string | none | **Core**, the 13 presets and any CSS color; text color: Q1 |
| `offset` | number or string (string units) | number or string | number | string not in Angular | **Core**, both |
| `title` | string, `null` / `false` removes the tooltip (6.5) | string | string, `null` hides | removal not documented in Vue | **Core**, React contract; what is spoken: Q2 |
| `size` | `medium` / `small` (`default` renamed in 6) | none | `default` / `small` | none in Vue | **Cheap React addition**, `medium` / `small` |
| Standalone | by empty children | by empty children | `nzStandalone` | Angular needs a flag | **Core**, by empty children |
| Hiding the dot | `dot={false}` | `dot` | also `nzShowDot` | Angular-only | **Not taken:** `dot={false}` does it |
| Number style | `styles.indicator` | `numberStyle` | none | Vue-only name | **Not taken:** `styles.indicator` |
| `classNames`, `styles` | `root`, `indicator`; ribbon also `content`; object or function | none | none | React-only | **Cheap React addition**, object form only (as our other components) |
| Change of the number | digits roll, the mark grows and shrinks | not documented | animated (changelog) | | **Core**: Q3 |
| Ribbon `text`, `color`, `placement` (`end`) | yes | yes | yes | none | **Core** |
| a11y | not documented | not documented | not documented | | ours: Q2 |

## Value forms per prop (rule 5.2, item 4)

| Prop | React | Vue | Angular | Ours | Narrowing |
|---|---|---|---|---|---|
| children | node | slot | content | `children` snippet | none |
| `count` | node | number / string / slot | number / template | `number \| string \| Snippet` | none |
| `text` (both) | node | string (ribbon: also slot) | string / template | `string \| Snippet` | none |
| `offset` | pair of number / string | same | pair of numbers | `[number \| string, number \| string]` | none |
| `title` | string / `null` / `false` | string | string / `null` | `string \| null \| false` | none |
| `color` | string | string | string | `string` | none |

## Deprecation check (rule 5.3)

- `size="default"` (React) was renamed to `medium` in version 6 for several components. We take `medium`.
- Nothing is struck through on the three current pages.

## API

### Badge

| Prop | Type | Default | Notes |
|---|---|---|---|
| `count` | `number \| string \| Snippet` | — | a snippet replaces the red mark |
| `overflowCount` | `number` | `99` | a larger number is shown as `99+` |
| `showZero` | `boolean` | `false` | |
| `dot` | `boolean` | `false` | a dot instead of the number |
| `status` | `'success' \| 'processing' \| 'default' \| 'error' \| 'warning'` | — | |
| `text` | `string \| Snippet` | — | after a status or colored dot that stands alone |
| `color` | `string` | — | preset or CSS color |
| `size` | `'medium' \| 'small'` | `'medium'` | of the number |
| `offset` | `[number \| string, number \| string]` | — | x towards the end of the line, y down |
| `title` | `string \| null \| false` | the number | Q2 |
| `class`, `style`, `classNames`, `styles` | | | parts `root`, `indicator` |
| `children` | `Snippet` | — | without it the badge stands alone |
| rest | HTML attributes of the root | | |

### BadgeRibbon

`text`, `color`, `placement` (`'start' \| 'end'`, default `'end'`), `class`, `style`, `classNames` / `styles` (`root`,
`indicator`, `content`), `children`, and the HTML attributes of the root.

## Behavior

- **B1.** With children the mark is centered on the top end corner of the element; without children it stands in the
  line, aligned with the text around it (React issue 47875). A word that carries a mark stays on the baseline of its line.
- **B2.** `count` `0` is hidden unless `showZero`, whatever the `color` (React issues 38965, 40841, 49149); a hidden mark
  takes no room. A negative number is shown; an empty string and one of spaces are nothing.
- **B3.** A number over `overflowCount` is shown as `<overflowCount>+`. A string of digits counts as a number, any other
  string is shown as it is, in one piece. In RTL the digits keep their order (25, not 52) and the plus stays after them.
- **B4.** `dot` wins over the number (React issue 46557). `count={0}` without `showZero` hides the dot too.
- **B5.** `status` or `color` without a `count`: a dot; with children on the corner, without children in the line with
  `text` after it. Without `text` there is no empty element (React issue 37678). `processing` pulses.
- **B6.** `color` wins over the color of `status`, for `processing` too (React issue 43284). `status` does not recolor a
  number: it stays red, as observed in React.
- **B7.** `offset` moves the mark of an element: a number is pixels, a string is used with its unit (a percentage is of
  the element); mirrored in RTL. A badge that stands alone ignores it.
- **B8.** `size="small"`: 14 px instead of 20 px, the digits stay centered (React issue 48593).
- **B9.** `title`: see Q2. The tooltip of a number is the whole number by default (`100` on `99+`). `null`, `false` and a
  string with nothing to read (empty, spaces) remove the tooltip only. A snippet in `count` has no tooltip by default, is left to the screen reader as
  it is written, and a `title` is read after it.
- **B10.** Motion: the digits that differ roll, up when the number grows and down when it falls; anything but two whole
  numbers (`99+`, a negative one, a word) just changes. A mark that comes after the first render grows, one that goes
  shrinks with its last number and then leaves the page. The element under it never moves or changes size.
- **B11.** A wrong `size`, `status` or `placement` throws outside production; in production it is `medium`, the `default`
  dot and `end`.
- **B12.** A color that the browser does not know keeps the default look, and so do `currentColor` (the fill would take
  the color of the text on it) and `transparent` (white digits on the page would not be seen).
- **R1.** The ribbon stands 8 px from the top and reaches 8 px past the side, with a folded corner; `placement` follows
  the direction of the text.
- **R2.** A long ribbon text stays on one line with an ellipsis and is never wider than the card.
- **R3.** Without a `text`, or with one of spaces only, no ribbon is drawn.

## A11y

- The mark has no role and is not focusable. A badge in a link or a button becomes part of its name.
- The shown number is hidden from screen readers; one text with the whole value is read instead. The rolling digits of
  the Ant Design demo reach the accessibility tree as separate pieces (`superscript: 1 1` for 11, observed).
- No `aria-live`: a page with many badges would talk all the time. An owner who needs an announcement adds a region.
- A dot without a text says nothing by itself; `title` gives it words (Q2).
- Forced colors: the mark, the dot and the ribbon keep a visible border and a system color.
- `prefers-reduced-motion`: no rolling, growing or pulsing.

## Colors and sizes

| Pair | White text | Black text |
|---|---|---|
| default red, light `#ff4d4f` | 3.27:1 | 6.43:1 |
| ribbon blue, light `#1677ff` | 4.10:1 | 5.12:1 |
| preset yellow `#fadb14` | 1.38:1 | 15.21:1 |
| preset green `#52c41a` | 2.27:1 | 9.27:1 |

Sizes (observed): number 20 px high, at least 20 px wide, 8 px at the sides from two characters on, 12 px text; small 14
px; dot 6 px; a 1 px ring in the color of the container; status text 8 px after the dot; ribbon 22 px high, 8 px at the
sides, 4 px corners, a fold of 8 by 6 px.

## Dependencies

- **Whole (public components):** none, as planned.
- **Part or primitive (`internal/`):** `anim` (`leave.ts`: the mark goes when its animation ends), `presetColors.ts`,
  `contrast.ts`, `semantic.ts`, `options.ts`. All exist in `origin/main`. The fills of the presets are the tokens that
  the Tooltip published (`--ads-tooltip-preset-<name>`).
- **Shared state:** none.
- FloatButton will take Badge whole later.
- **`internal/config`** (2026-12-18, with ConfigProvider): the `badge` and `ribbon` key of the providers above gives `class`, `style`,
  `classNames`, `styles` and the defaults of the table of keys (`specs/config-provider.md`, Q10, C13).

## Scope v1.0 (section 5.4)

- **Core:** `Badge` and `BadgeRibbon` with the props marked so in the table.
- **Cheap React additions (≤ 1 day each):** `size`, `classNames` / `styles`.
- **Reserved for v1.1:** global defaults through ConfigProvider.
- **Not taken (Vue/Angular-only):** `numberStyle`, `nzStandalone`, `nzShowDot` (reasons in the table).
- **Not taken (React-only):** function form of `classNames` / `styles`.

## Black-box observations

The public React demo, Chromium under Playwright, 2026-12-16, light and dark theme:

- Light: number `#ff4d4f` with white text, ring white. Dark: `#dc4446` with white text, ring `#141414`.
- Every preset writes white on its fill, yellow included.
- Dots, light: success `#52c41a`, error `#ff4d4f`, warning `#faad14`, processing `#1677ff`, default 25 % black; dark:
  `#49aa19`, `#dc4446`, `#d89614`, `#1668dc`, 25 % white. `processing` pulses every 1.2 s.
- A change from 5 to 4 rolls the digit for about 0.3 s with a small overshoot, in a box that keeps its 20 px. 1 to 0:
  the mark shrinks and fades in about 0.35 s and leaves the page; 0 to 1: it grows the same way.
- The native tooltip is the full number (`100` on `99+`); a dot has none.

## Quality matrix

| Row | Status | Where |
|---|---|---|
| WAI-ARIA | test | `tests/Badge.test.ts` |
| Forced colors | test | `e2e/forced-colors.spec.ts` |
| IME | n/a | the badge takes no text input |
| Touch | n/a | the badge has no control of its own: it takes no press |
| Browsers | test | `e2e/badge.spec.ts` |
| Browser floor | test | `npm run test:floor`: the Badge checks (`badgePage` in `scripts/floor/smoke.cjs`): the place of the number, right to left too, and a change of the number; and the CSS audit |
| Screen reader | manual pending | the number and the title are spoken (Q4); no Orca test is written now (rule 9.2) |

## Решения для владельца

- **Name.** `BadgeRibbon`, one word, as `InputPassword` and `FormItem` (maintainer, 2026-12-16).
- **Q1.** One rule for the text on every fill, the default one included: white, and black where white is below 3:1. Light
  theme: black on yellow, gold, orange, lime, green and cyan, white on the rest, so the default mark and `color="red"`
  look alike. With `tokens-accessible.css` and in the dark theme every text on a preset reaches 4.5:1. It differs from
  `Tag variant="solid"`, which takes the better of the two and so writes black on red. The owner's own text color is
  `styles.indicator` (the ribbon: `styles.content`), which wins over the rule; no separate prop (none of the three
  libraries has one).
- **Q2.** A screen reader reads the whole number once, or the `title` in its place; a dot speaks only through its `title`.
  A change is not announced.
- **Q3.** Digits roll, the mark grows and shrinks; nothing moves on the first render or with reduced motion (React
  issue 35234).
- **Q4.** `Screen reader` is `manual pending`.
- **Q5.** The scope of the table is taken as a whole.

## Список тестов

- `tests/Badge.test.ts`: B1 to B12, R1, R3, Q1, the parts, axe.
- `tests/tokens.test.ts` ("badge tokens"): which presets carry black text, 4.5:1 with the accessible file and in the dark
  theme, the status dots at 3:1.
- `e2e/badge.spec.ts` (`e2e/fixtures/BadgeLab.svelte`, three engines): the geometry of B1, B5, B7, B8, R1, R2, RTL, the
  colors read back, the names of links, the motion of B10 and the neighbors that stay.
- `e2e/forced-colors.spec.ts`: forced colors. `tests/docs/badge-page.test.ts`, `docs/e2e/site.spec.ts`: the page.
