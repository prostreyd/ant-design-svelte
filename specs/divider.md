# Divider specification

Status: **agreed, workflow stage 2 is done** (2026-12-18). The maintainer accepted the recommendations on Q1 to Q6 in
one answer ("принять"); see "Решения для владельца".

**Source.** The source code of Ant Design (React, Vue, Angular) was **not read** for this component. The comparison uses
documentation, public traces (changelogs, issues) and black-box observation of the public React demo (CLAUDE.md
sections 2 and 5.3; see "Black-box observations").

| Source | Page | Checked |
|---|---|---|
| Ant Design (React) | <https://ant.design/components/divider> | 6.x site, 2026-12-18 |
| Ant Design Vue | `components/divider/index.en-US.md` (docs text only) | `main` branch, 2026-12-18 |
| NG-ZORRO (Angular) | `components/divider/doc/index.en-US.md` (docs text only) | `master` branch, 2026-12-18 |

## What it is

A line that separates content: horizontal between blocks (optionally with a title in the line), or vertical between
inline items such as the links of an action column.

## Расхождения React / Vue / Angular

| Level | React (6) | Vue (4) | Angular | Difference | Proposal |
|---|---|---|---|---|---|
| Presence | `Divider` | `Divider` | `nz-divider` | — | **Core** |
| Direction | `orientation`: `horizontal` / `vertical`; sugar `vertical: boolean`; `type` deprecated | `type`: `horizontal` / `vertical` | `nzType` | the name `orientation` means **direction** in React and **title placement** in Vue and Angular | **Core**, React semantics: `orientation` is the direction (Q1) |
| Title placement | `titlePlacement`: `start` / `center` / `end` | `orientation`: `left` / `center` / `right` | `nzOrientation`: `left` / `center` / `right` | name and values differ; React values are logical (RTL) | **Core**, React name and values: `titlePlacement` (Q1) |
| Title gap | `orientationMargin` deprecated, no replacement named; component token `orientationMargin` 0.05 | `orientationMargin` (string or number) | none | deprecated in React | **Not taken, deprecated**; the share is a token (Q3) |
| Title | children (node) | default slot | `nzText`: string or template | Angular takes a string prop | **Core**, `children` snippet |
| `plain` | `boolean`, default `false` | `boolean`, docs say default `true` | `nzPlain`, default `false` | the Vue "true" is the same docs slip React fixed (#58082) | **Core**, default `false` |
| `dashed` | `boolean` | `boolean` | `nzDashed` | — | **Core** |
| `variant` | `dashed` / `dotted` / `solid`, since 5.20 | none | `nzVariant` | React and Angular | **Cheap React addition** (Q2) |
| `size` | `small` / `medium` / `large`, horizontal only, since 5.25 (`middle` renamed `medium` in 6) | none | `nzSize`: `small` / `middle` / `large` | name of the middle size | **Cheap React addition**: `medium`, alias `middle` (as Space, Tabs, Card) |
| `classNames`, `styles` | parts `root`, `rail`, `content`; object or function | none | none | React-only | **Cheap React addition**, object form only (as our other components) |
| Global config | ConfigProvider `divider.variant` (6.7) | none | none | | **Reserved for v1.1** with ConfigProvider |
| a11y | `role="separator"` on a `div` for every form, also with a title and vertical; no `aria-orientation` (observed) | not documented | not documented | | ours: see A11y (Q4) |
| Tokens | `orientationMargin`, `textPaddingInline`, `verticalMarginInline`; global `colorSplit`, `colorTextHeading`, `fontSizeLG`, `margin*` | | | | `--ads-divider-*` (see Tokens) |

## Value forms per prop (rule 5.2, item 4)

| Prop | React | Vue | Angular | Ours | Narrowing |
|---|---|---|---|---|---|
| children / title | node (`0` drawn, #59118) | slot | string / template | `children` snippet | none: a string is written as the content of the snippet |
| `orientation` | `'horizontal' \| 'vertical'` | (`type`) | (`nzType`) | `'horizontal' \| 'vertical'` | none |
| `vertical` | `boolean` | — | — | `boolean` | none (Q1) |
| `titlePlacement` | `'start' \| 'center' \| 'end'` | (`orientation`) `'left' \| 'center' \| 'right'` | (`nzOrientation`) same as Vue | `'start' \| 'center' \| 'end'` | `left` / `right` not taken (Q1) |
| `variant` | `'dashed' \| 'dotted' \| 'solid'` | — | same | same | none |
| `size` | `'small' \| 'medium' \| 'large'` | — | `'small' \| 'middle' \| 'large'` | `'small' \| 'medium' \| 'middle' \| 'large'` | none |
| `classNames`, `styles` | object or function | — | — | object | function form not taken (as our other components) |

## Deprecation check (rule 5.3)

- `type` (React): struck through, replaced by `orientation` (React #60174 names the replacement). Not taken.
- `orientationMargin` (React): struck through, no replacement named in the docs or in #60174. Vue still has it (since
  3.0). Not taken (Q3).
- Nothing else is marked.

## API

| Prop | Type | Default | Notes |
|---|---|---|---|
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | wins over `vertical` |
| `vertical` | `boolean` | `false` | sugar for `orientation="vertical"` (Q1) |
| `titlePlacement` | `'start' \| 'center' \| 'end'` | `'center'` | horizontal with a title only |
| `plain` | `boolean` | `false` | the title as body text instead of a heading |
| `dashed` | `boolean` | `false` | same as `variant="dashed"` |
| `variant` | `'solid' \| 'dashed' \| 'dotted'` | `'solid'` | an explicit `variant` wins over `dashed` (Q2) |
| `size` | `'small' \| 'medium' \| 'middle' \| 'large'` | — | the margin above and below; horizontal only |
| `class`, `style`, `classNames`, `styles` | | | parts `root`, `rail`, `content` |
| `children` | `Snippet` | — | the title |
| rest | HTML attributes of the root | | |

## Behavior

Each item has a test; the names of the tests start with the number.

- **D1.** Horizontal, no title: a `div.ads-divider.ads-divider-horizontal`, full width of its container (also as an item
  of a flex row, of a grid that starts its items and of a flex column that centers them), a 1 px line in
  `--ads-divider-color`, margin 24 px above and below, no margin at the sides. A `role` given by the owner (`none` for a
  line that is only decoration) wins over the component's own.
- **D2.** `size` sets that margin: `small` 8 px, `medium` (`middle`) 16 px, `large` 24 px; unset is 24 px without a
  title and 16 px with one. Ignored for a vertical divider. A wrong value throws outside production and is unset in
  production (CLAUDE.md 7).
- **D3.** Title: the line, then the title, then the line, one row; the title is 16 px, weight 500, in the heading color,
  1 em of space at each side. `plain`: 14 px, weight 400, the body text color. A title too long for the row wraps (a
  word longer than the row breaks); each piece of line keeps at least 8 px. The title part is a `div`, so a heading
  element may stand in it.
- **D4.** `titlePlacement`: `center` splits the free space in two equal lines; `start` and `end` give the near line
  `--ads-divider-orientation-margin` of the free space (5 %, as the observed demo) and the rest to the far line. Logical:
  `start` is on the right in RTL. A wrong value throws outside production and is `center` in production.
- **D5.** `variant` (`solid`, `dashed`, `dotted`) and `dashed` set the style of every line, with and without a title, in
  both directions. A wrong value throws outside production and is `solid` in production.
- **D6.** Vertical (`orientation="vertical"` or `vertical`): a `span` (it may stand inside a paragraph, where a `div`
  is not allowed), inline, 0.9 em high, centred on the text line, 8 px margin at the sides, a 1 px line. As an item of a
  flex row or a grid (a row of actions) it centres itself in the row (`align-self`): with the default `stretch` of a row
  it stood at the top, 10 px above the middle (found by the test of the row of actions, 2026-12-18). It takes no title
  (Q6).
- **D7.** `orientation` wins over `vertical`; a wrong `orientation` throws outside production and is `horizontal` in
  production.
- **D8.** No `children` is a divider without a title (a `separator`). A snippet that draws nothing leaves the title part
  empty; CSS hides it (`:empty`), so the two pieces of line meet into one unbroken line. A title of `0` is drawn.
- **D9.** `classNames` and `styles` address `root`, `rail` (every line piece, also the line of a divider without a
  title, which is the root itself) and `content`; `class` and `style` go to the root, `styles.root` after `style`.
- **D10.** Changing any prop updates the divider in place (direction, title, placement, variant, size).

## A11y (Q4)

- Without a title: `role="separator"`; vertical adds `aria-orientation="vertical"` (the implicit value of the role is
  horizontal; Ant Design leaves it out, observed).
- With a title (proposal, Q4): the root has **no** role, the lines are `aria-hidden`, the title stays ordinary content.
  Reason: the children of a `separator` are presentational in WAI-ARIA, so a link or a heading put into the title would
  lose its role, and the text reaches assistive technology only as the name of the separator, which screen readers do not
  always read. The owner can put a heading element into the title for a real section heading.
- Not focusable, no keys: a static separator (WAI-ARIA `separator` without `aria-valuenow` is not focusable).
- Forced colors: every line is drawn in `CanvasText`. Chromium and Firefox repaint the border by themselves; WebKit
  kept the faint color (found by the forced colors test), so the component sets it.
- Contrast: the line (6 % black, as Ant Design) is decoration and is not held to 3:1 (WCAG 1.4.11 covers graphics needed
  to understand the content; the separation is also carried by the role or by the layout). The title is text: heading
  and body colors already pass with `tokens-accessible.css` and in the dark theme.

## Tokens

| Token | Light | Dark | Notes |
|---|---|---|---|
| `--ads-divider-color` | `rgba(5, 5, 5, 0.06)` | `rgba(253, 253, 253, 0.12)` | `colorSplit` of Ant Design |
| `--ads-divider-text-color` | heading color | heading color | the title |
| `--ads-divider-plain-text-color` | text color | text color | `plain` title |
| `--ads-divider-orientation-margin` | `0.05` | — | the share of the near line for `start` / `end` (Q3) |
| `--ads-divider-text-padding-inline` | `1em` | — | space at each side of the title |
| `--ads-divider-vertical-margin-inline` | `8px` | — | |

Names are final at implementation; the values are the observed ones.

## Dependencies

- **Whole (public components):** none. `ai/dependencies.md` lists Divider among components without dependencies.
- **Part or primitive (`internal/`):** `semantic.ts` (classNames / styles), `env.ts` (`isProduction`). Both exist in
  `origin/main`.
- **Shared state:** none.
- `MenuDivider` (a line inside a Menu) stays as it is: it is a registration in the Menu tree, not a drawn element.
- ColorPicker (later) will take Divider whole, as planned.
- **`internal/config`** (2026-12-18, with ConfigProvider): the `divider` key of the providers above gives `class`, `style`,
  `classNames`, `styles` and the defaults of the table of keys (`specs/config-provider.md`, Q10, C13).

## Scope v1.0 (section 5.4)

- **Core:** horizontal and vertical, title with `titlePlacement`, `plain`, `dashed`, `orientation`.
- **Cheap React additions (≤ 1 day together):** `vertical`, `variant`, `size`, `classNames` / `styles`.
- **Reserved for v1.1:** global defaults through ConfigProvider (`variant`).
- **Not taken (Vue/Angular-only):** `orientationMargin` (deprecated in React; token instead, Q3); `left` / `right` as
  title placement (Q1); `nzText` as a string prop (the children snippet takes text).
- **Not taken (React-only):** function form of `classNames` / `styles`; `type` (deprecated).

## Black-box observations

The public React demo (6.x), Chromium under Playwright, 1440 px, light theme, 2026-12-18:

- Every divider is a `<div role="separator">`, also vertical (no `aria-orientation`) and with a title.
- No title: `display: flex`, 1 px solid top border `rgba(5, 5, 5, 0.06)`, margin `24px 0`. `size` small: `8px 0`,
  medium `16px 0`; large draws no size class and the 24 px of the default.
- Title: margin `16px 0`, the root 25 px high, text 16 px weight 500 `rgba(0, 0, 0, 0.88)`, padding 1 em at each side
  of the title; three children: start line, title, end line, each 1 px. `center`: equal lines. `start`: the start line
  is about 5 % of the free width (15 px of 309, 25 px of 492), `end` the mirror. `plain`: 14 px, weight 400, padding
  14 px. `dashed` / `dotted` set the style of both lines.
- Vertical: `inline-block`, 1 × 13 px at 14 px text (0.9 em), margin `0 8px`, `vertical-align: middle`, a 1 px start
  border.

## Quality matrix

| Row | Status | Where |
|---|---|---|
| WAI-ARIA | test | `tests/Divider.test.ts` (role, `aria-orientation`, title without role, axe), against WAI-ARIA 1.2 `separator`: a static separator is not focusable, its `aria-orientation` defaults to horizontal, its children are presentational (the reason for Q4) |
| Forced colors | test | `e2e/forced-colors.spec.ts` (Forced colors: Divider) |
| IME | n/a | the divider takes no text input |
| Touch | n/a | not interactive |
| Browsers | test | `e2e/divider.spec.ts` (Chromium, Firefox, WebKit) |
| Browser floor | test | `npm run test:floor` |
| Screen reader | n/a | no speech of its own: a separator without a name, a title read as ordinary text (Q5, to confirm) |

## Решения для владельца

Accepted as recommended (2026-12-18, "принять").

- **Q1.** `orientation` is the direction (React), the title placement is `titlePlacement` with `start` / `center` /
  `end`; the Vue and Angular `left` / `right` are not accepted. `vertical` sugar is taken.
- **Q2.** Both `dashed` (core, React and Vue) and `variant` (React and Angular) are taken; `variant` wins when both are
  given.
- **Q3.** `orientationMargin` is not taken (deprecated in React); the share of the near line is the token
  `--ads-divider-orientation-margin`, set on the root or on one divider (`style`); the near piece keeps at least 8 px.
- **Q4.** With a title the root has no role, the lines are hidden, the title is ordinary content; without a title
  `role="separator"`, and `aria-orientation="vertical"` when vertical.
- **Q5.** `Screen reader` is `n/a`.
- **Q6.** A vertical divider with `children` throws outside production; in production the children are not drawn.

## Список тестов

- `tests/Divider.test.ts` (with `tests/fixtures/DividerHarness.svelte`): D1–D10, the server render of a vertical line
  inside a paragraph, roles, axe (line, title, plain title, dashed, vertical inside a paragraph, heading in the title).
- `tests/commonProps.test.ts`: Divider in its table.
- `tests/docs/divider-page.test.ts`: the tables of the page against the sources, the examples.
- `e2e/divider.spec.ts` (`e2e/fixtures/DividerLab.svelte`, three engines): D1–D6 geometry (margins, line widths for
  `start` / `center` / `end`, RTL, vertical height and centring in a paragraph and in a row of actions, wrapping of a
  long title at 320 px, the whole width as an item of a flex row, a grid and a flex column), D8 (a title that draws
  nothing leaves one line), the dark theme.
- `e2e/forced-colors.spec.ts`: forced colors.
