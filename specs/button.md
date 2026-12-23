# Button specification

Status: approved for the current v1.0 implementation.

The comparison below uses the public component documentation, not implementation
source code. The React documentation reported Ant Design 6.7.0 when checked on
2026-11-06. The Vue page did not expose a version in its rendered API table.

## API

| Prop / callback | Svelte type | Default | Contract |
|---|---|---|---|
| `type` | `'primary' \| 'default' \| 'dashed' \| 'text' \| 'link'` | `'default'` | Selects the visual style. |
| `size` | `'large' \| 'medium' \| 'middle' \| 'small'` | `'medium'` | `medium` follows the current React API; `middle` remains a compatibility alias. |
| `shape` | `'default' \| 'circle' \| 'round'` | `'default'` | Controls the shape. |
| `disabled` | `boolean` | `false` | Prevents button activation. A disabled or loading anchor is rendered without `href`, so it cannot navigate, and leaves the tab order. |
| `loading` | `boolean \| { delay: number }` | `false` | Shows an accessible-hidden spinner immediately or after a finite, non-negative delay in milliseconds. Once loading is shown the control ignores activation but is not natively disabled, so a focused button keeps focus. |
| `danger` | `boolean` | `false` | Applies danger styling. |
| `ghost` | `boolean` | `false` | Transparent surface for `default`, `dashed`, and `primary`; text and border colors stay those of the type and `danger`. No visual change for `text` and `link`. Text contrast is guaranteed on the page background only; the surface under a ghost button is the consumer's responsibility. |
| `block` | `boolean` | `false` | Fills the available width. |
| `href` | `string` | — | Renders an anchor when provided, including an empty string. |
| `target` | `string` | — | Native anchor target. |
| `htmlType` | `'button' \| 'submit' \| 'reset'` | `'button'` | Native button type; ignored when rendering an anchor. |
| `icon` | `Snippet` | — | Icon snippet, hidden from assistive technology. |
| `iconPlacement` | `'start' \| 'end'` | `'start'` | Positions the icon snippet. |
| `children` | `Snippet` | — | Label or other button content. |
| `class` | `string` | — | Extra class appended to the component's classes. |
| Native attributes | `HTMLButtonAttributes` or `HTMLAnchorAttributes` | — | Forwarded to the selected native element, including `tabindex`, ARIA, and form/link attributes. The component's own `loading`/`disabled` state takes priority over a consumer `aria-busy`, `aria-disabled`, or `tabindex`; otherwise the consumer value is kept. |
| `onclick` | `(event: MouseEvent) => void` | — | Called once for an enabled click; suppressed while disabled or loading. |

`loading.delay` must be a finite, non-negative number of milliseconds. An invalid value
follows the invalid-option rule below (error in development, immediate loading in production). A pending
delay remains interactive; it is cancelled when `loading` changes before it
expires.

## Поведение / Behavior

- Without `href`, render a native `<button>` using `htmlType`.
- With `href`, render a native `<a>` and forward anchor attributes.
- An empty `href` still selects the anchor branch.
- Loading renders a spinner and exposes `aria-busy`. A loading button also sets
  `aria-disabled="true"`, stays focusable, and suppresses clicks. Disabled/loading
  anchors drop `href`, get `role="link"`, `aria-disabled`, `tabindex="-1"` and
  click suppression.
- A loading button looks like its type, not like a disabled button (see "Loading look").
- Button types, sizes, shapes, danger, ghost, and block are style variants.
- `iconPlacement` defaults to `start`; only `start` and `end` are accepted.
- The legacy `middle` size value maps to the `medium` appearance.
- A custom `class` is appended, not substituted for the component's classes.
- Enum props (`type`, `size`, `shape`, `htmlType`, `iconPlacement`) and `loading.delay`
  reject values outside their contract. During development and in tests (anything but a
  production build) the component throws a `RangeError`, so the mistake is found early.
  In a production build it falls back to the documented default (`default`, `medium`,
  `default`, `button`, `start`; an invalid `loading.delay` shows loading immediately), so a
  bad runtime value cannot take down the page. Moving from throwing to a fallback is not
  a breaking change; the reverse would be.
- `download: true` renders a bare `download` attribute; `download: false` renders no
  attribute; a string value is used as the file name.

## A11y

- Use native button/link semantics rather than recreating roles or keyboard behavior.
- A native enabled button is activated by Enter and Space.
- A `disabled` button uses native `disabled`. A loading button does not: a natively
  disabled element drops keyboard focus, so a focused button would lose its place
  when an action starts. It uses `aria-disabled="true"` and ignores clicks, Enter,
  and Space, including implicit form submission. With both `disabled` and `loading`
  the native attribute applies. Disabled/loading anchors are removed from
  sequential focus, have no `href`, and cannot navigate or open in a new tab.
- Link anchors activate with Enter; buttons activate with Enter and Space.
- The icon and spinner are `aria-hidden`; icon-only controls require an
  accessible name, such as `aria-label`.
- `aria-busy` is set on either element while loading is active.
- `:focus-visible` has a visible outline using design tokens, at least 3:1 against the
  page background. Keyboard focus alone keeps the resting text, border and fill. Hover
  changes them independently and leaves the ring visible. The ring takes its
  width, gap and color from the shared focus tokens, as in the other components. Loading has
  its own color below.
- Text contrast is at least 4.5:1 for every type, `danger`, and `ghost` combination in
  the rest, hover, focus-visible, and pressed states in the dark theme, and in the light theme
  when `tokens-accessible.css` is imported. The default light tokens are Ant Design's own values
  and do not reach 4.5:1 for solid fills, danger and link states (see "Colors"). Solid fills use the
  `-solid` tokens and text on the page uses the `-text` and link tokens. Disabled controls are
  exempt, as in WCAG 1.4.3.
- `prefers-reduced-motion: reduce` disables color transitions and slows the spinner
  (`--ads-motion-duration-spinner-reduced`).
- Axe checks cover named button/link examples. Keyboard activation, disabled
  behavior, focus, and ARIA states have behavioral tests.
- **Screen reader (Orca, 2026-11-20).** `screen-reader/button.spec.ts` drives Orca with Firefox through Guidepup (run in Docker; the whole suite of 13 files passed twice in a row). Orca says the name and then the role ("Primary. button"), the name of an icon-only button from its `aria-label` (the glyph is not read), a loading button as unavailable ("Loading. button grayed") while it stays a Tab stop, a native `disabled` button as unavailable that Tab skips and a screen reader still finds, and a link made of a Button ("Anchor. link"); a disabled link keeps its name and its role but Orca does not add "grayed" for a link, so its `aria-disabled` is asserted on the element. A change of `aria-busy` is not spoken by Orca. NVDA, JAWS and VoiceOver are not checked.

## Colors (decision of 2026-11-10)

The **default** token set (`tokens.css`, light theme) uses the values of the Ant Design token
documentation, checked on 2026-11-10: primary `#1677ff`, hover `#4096ff`, active `#0958d9`; link
`#1677ff`, hover `#69b1ff`, active `#0958d9`; error `#ff4d4f`, hover `#ff7875`, active `#d9363e`;
text `rgba(0,0,0,0.88)`, border `#d9d9d9`, white text on solid fills. Button states follow the
documented component tokens: default and dashed buttons take `#4096ff` on hover and `#0958d9` when
pressed (text and border); a text button keeps its text color on hover and gets the background
`rgba(0,0,0,0.04)` (pressed: `rgba(0,0,0,0.15)`, the `colorBgTextActive` value); a link button uses
the link colors.

These values **do not reach WCAG AA** for text: white on `#1677ff` is 4.10:1 (normal text needs
4.5:1), on the hover fill `#4096ff` 2.99:1, on the danger fill `#ff4d4f` 3.27:1; link text on hover
is 2.25:1 and danger text 3.27:1. The optional file **`tokens-accessible.css`**, imported after
`tokens.css`, restores darker values for the `-solid`, `-text` and link tokens (the values this
component had before), which keep every text pair at 4.5:1 or more. Importing it is the way to get the
contrast guarantee; without it the library looks exactly like Ant Design and has its contrast.

- The contrast tests (browser matrix, unit checks of the token pairs) run with the accessible file.
  `tests/tokens.test.ts` checks that the default values equal the documented ones.
- The dark theme keeps AA without the extra file. Its solid fills are described below.

### Dark theme: white on the solid fills (decision of 2026-12-03)

Until 0.21.0 the dark theme put dark text (`#141414`) on light fills (`#4096ff`, `#ff7875`). The owner reported it: Ant Design
(React and Vue) writes in white on its blue buttons. The public React demo was observed as a black box on 2026-12-03 (computed
styles only): primary `#1668dc`, hover `#3c89e8`, pressed `#1554ad`; danger solid `#dc4446`, hover `#e86e6b`, pressed `#ad393a`;
white text everywhere.

- `--ads-color-text-inverse` is white, so it is the text of a solid primary or danger button, of a chosen solid radio button
  and of a chosen date.
- Primary: `#1668dc` (5.2:1), hover `#145ec7` (6.1:1), pressed `#1554ad` (7.2:1). Danger: `#d9363e` (4.6:1), hover `#cf1322`
  (5.6:1), pressed `#ad393a` (6.1:1).
- A value of Ant Design is taken where white reaches 4.5:1 on it. Its hover fills (3.5:1 and 3:1) and its red fill (4.2:1) do
  not, so ours are darker there.
- The checkbox, the radio and the switch follow with the same blue: `specs/checkbox.md`, `specs/radio.md`, `specs/switch.md`.
- Not verifiable from the documentation, kept as before: the border color of a default or dashed
  `danger` button, the ghost palette, the focus ring color, the disabled colors.

## Loading look (decision of 2026-11-29)

Until 0.16.1 a loading button was painted as a disabled one: a primary button turned grey the moment its action started. The owner
reported it as a bug and chose the look of Ant Design. The public React demo, observed as a black box in a browser on 2026-11-29
(computed styles only), keeps the colors of a primary button (`rgb(22, 119, 255)`, white text) at the opacity `0.65` with the default
cursor.

- A button or a link that is loading and not `disabled` keeps the fill, text and border colors of its type, `danger` and `ghost`.
  The pointer over it and a press change no color. The cursor is the default one.
- It is dimmed to `--ads-button-loading-opacity`: `0.65` in the default light theme, `1` in the dark theme and with
  `tokens-accessible.css`, so that text keeps 4.5:1 there (the rule the Switch already follows). Forced colors use `1`.
- The dimming reaches the focus ring, and a loading button keeps focus (see "A11y"). A focused loading button draws the ring with
  `--ads-color-primary-text-active`, which keeps 3:1 on the page in the default light theme, dimming included (3.1:1).
- `disabled` with `loading` looks disabled, as before.
- The class `ads-btn-disabled` is set by `disabled` only; before, a loading button had it too. `ads-btn-loading` is unchanged.

## Scope v1.0

- **Ядро (React ∩ Vue):** `type`, `danger`, `ghost`, `block`, `disabled`,
  `shape`, `size`, `loading` with shared delay behavior, `href`, `target`,
  `htmlType`, click callback, icon content, and native element semantics.
- **Дешёвые React-дополнения (≤ 1 дня):** `iconPlacement` (`start`/`end`),
  estimated at under one day; Vue provides icon content but not the same
  placement prop.
- **Зарезервировано на v1.1 (contract, not implemented):**
  - `color?: 'default' | 'primary' | 'danger' | PresetColor`, where
    `PresetColor` is `'blue' | 'purple' | 'cyan' | 'green' | 'magenta' |
    'pink' | 'red' | 'orange' | 'yellow' | 'volcano' | 'geekblue' | 'lime' |
    'gold'`. `color` selects the palette; an explicit value takes precedence
    over the `danger` shorthand.
  - `variant?: 'outlined' | 'dashed' | 'solid' | 'filled' | 'text' | 'link'`.
    If omitted, the current `type` behavior remains unchanged; when supplied,
    `variant` selects the surface treatment.
  - `classNames?: Partial<Record<'root' | 'icon' | 'content' | 'loadingIcon', string>>`;
    classes are appended to those semantic elements.
  - `styles?: Partial<Record<'root' | 'icon' | 'content' | 'loadingIcon', Record<string, string | number>>>`;
    inline styles apply to those elements and override their token-based values.
- **Не берём:** `autoInsertSpace`. It relies on interpreting two Chinese
  characters inside rendered React-node content. Svelte children are snippets
  and cannot be inspected reliably without fragile DOM mutation; consumers can
  provide explicit whitespace. A separate React `loading.icon` value is also
  not copied; Svelte's snippet API is the composition mechanism.

## Расхождения семантики React / Vue

| API | React (Ant Design 6.7.0 docs) | Vue (rendered public docs) | Решение |
|---|---|---|---|
| `size` | `large \| medium \| small`, default `medium` | `large \| middle \| small`, default `middle` | Use React's `medium`; retain `middle` as a compatibility alias. |
| `type` | `primary \| dashed \| link \| text \| default` | Also documents `ghost` as a type value | Keep the React `type` values; use the shared `ghost` boolean prop. |
| `loading` | `boolean \| { delay, icon }` | `boolean \| { delay }` | Implement the shared delay contract. Use Svelte snippets rather than copying the React-node icon API. |
| Icon content / placement | React node, `iconPlacement: start \| end` | Vue slot; no matching placement prop in its public API table | Use Svelte snippets and add `iconPlacement` as a low-cost React addition. |
| Link rendering | `href` and `target` | `href` and `target` | Use native anchor rendering for both. |
| Semantic styling | `classNames` and `styles` are public in React 6 | Not listed as equivalent API in the Vue page | Reserve additive Svelte contracts for v1.1; do not claim these are cheap. |
| Native attributes | Documents native button attributes | Explicitly accepts native button props | Forward the corresponding Svelte native attributes. |

## Анализ Angular

NG-ZORRO documents a button directive with `nzType`, `nzShape`, `nzSize`,
`nzLoading`, `nzGhost`, `nzBlock`, `nzDanger`, and native button attributes.
Its documented size values are `large`, `small`, and `default`; it does not
provide an equivalent `href` button API. Keep Angular-specific `nz*` names out
of the Svelte API. Native button behavior is used where the semantics match.

## Решения и обоснование

- Current React documentation uses `medium`, while Vue uses `middle`; React is
  the reference under the project scope policy. `middle` remains accepted to
  avoid breaking the already implemented pre-1.0 API.
- `iconPlacement` is a small additive option and uses the public React values.
- `autoInsertSpace` is not implemented because Svelte snippets are opaque
  render functions; mutating their generated DOM to infer text is fragile.
- `color`, `variant`, `classNames`, and `styles` are deferred to keep v1.0
  styling scope bounded. Their names and initial contracts are reserved above.
- `tokens.css` contains only tokens that components consume or that belong to the Ant Design
  base scale. Tokens used only by the documentation site live in `docs/src/docs/styles/site.css` under
  `--s-*` and `--logo-*`, so they are not part of the published contract. The stylesheet does not set
  `color-scheme` on `:root`; the dark theme sets it under `[data-theme='dark']`.
- All code is independently authored for Svelte. The comparison is based on
  public documentation; Ant Design implementation source was not used.

## Список тестов

- Default rendering, each `type`, each supported size, `middle` compatibility alias,
  and each shape.
- `danger`, `ghost`, `block`, `htmlType`, custom class, native form/name and ARIA attributes.
- Icon snippet default/end placement and decorative icon semantics.
- Click callback invocation count and payload; suppression when disabled/loading.
- Native keyboard activation; disabled button focus/activation behavior.
- Link Enter activation and disabled-anchor focus behavior.
- Immediate and delayed loading, cancellation, invalid delay, spinner, and `aria-busy`/`aria-disabled`.
- Loading keeps focus, stays in the Tab order, ignores Enter/Space, and does not submit a form;
  `disabled` + `loading` stays natively disabled.
- Anchor rendering for normal and empty `href`; `target`, `rel`, `download`, disabled/loading behavior.
- Disabled/loading anchors have no `href` (including an empty one), get `role="link"`, and regain
  `href` when re-enabled.
- Consumer `tabindex`, `aria-busy`, and `aria-disabled` are forwarded; component state wins on conflict.
- Reactive prop changes, including `onclick` replacement and button/anchor switching.
- Native form behavior: default `type="button"`, `submit`, `reset`, disabled submit,
  `value`, and `htmlType` ignored for anchors.
- Invalid enum values (`type`, `size`, `shape`, `htmlType`, `iconPlacement`) throw `RangeError` outside
  production; in production each falls back to its default, including on anchors, and an invalid
  `loading.delay` shows loading immediately. `isProduction()` is tested for development,
  production, and a missing `process` object. A real dev server and a production build were
  also checked in a browser.
- `download` boolean and string mapping; omitted anchor attributes.
- Loading look: every type, `danger` and `ghost` combination keeps its colors in both themes; no change on hover and press;
  the opacity of each token set and of forced colors; the focus ring of the dimmed button at 3:1; a loading link; `disabled` with
  `loading`; the classes.
- Loading edge cases: pending delay shows no spinner, `true` replaces a pending delay,
  changing the delay restarts the timer, keyboard blocked while loading, loading link
  does not navigate.
- Rapid repeated clicks; keyboard focus on an enabled button; Space does not activate a link.
- Axe checks for accessible named controls, loading/disabled states, and a negative
  check that an icon-only button without a name is reported.
- Visual states (`:hover`, `:active`, `:focus-visible`, disabled, loading spinner, sizes,
  block, circle/round) are covered by Playwright e2e tests in `e2e/button.spec.ts`,
  which compare computed styles against the design tokens. Run with `npm run test:e2e`.
- A contrast matrix (type x `danger` x `ghost` x rest/hover/focus/pressed x light/dark, the light
  theme with `tokens-accessible.css`) checks text contrast >= 4.5:1 and focus-ring contrast >= 3:1 in the browser; separate tests cover the
  `danger` hover palette, `ghost` states, focus retention when loading starts, a disabled anchor
  not opening on middle click, and `prefers-reduced-motion`.

## Mutation testing

`npm run test:mutation` applies one mutation at a time to `Button.svelte`, runs the unit
tests for each, and reports survivors. Current result: 100% (92 of 92 killed; the enum check
moved to `src/lib/internal/options.ts`, shared with Switch, and is covered by `tests/internal.test.ts`). The score
depends on the code around each mutation, so re-run it after editing the component; an
earlier version of this component had one equivalent survivor (the initial value of
`delayedLoading`, which the loading effect overwrites during mount).

## Dependencies

Rule 5.5 of the rules for AI assistants: what this component uses besides its own files.

No component. Primitive: `internal/compact`. In a `SpaceCompact` the component is joined with its neighbors: it takes the corners and, without a `size` of its own, the size of the block (`specs/space.md`, C7, C10, C14; since 2026-12-01). Shared helpers from `src/lib/internal/` (`env`, `options`, `semantic`): small functions with no stable API; they are not dependencies in the sense of rule 5.5.
- **`internal/config`** (2026-12-18, with ConfigProvider): `size` and `disabled` default to the `componentSize` and `componentDisabled` of the providers above (a ConfigProvider, a Form) (`specs/config-provider.md`, C1, C7, C8).

## Implementation notes (2026-12-24): the three views check

- `max-width: 100%`, and the text is cut with an ellipsis. Only the width is cut (`overflow-x: clip`), with 2 px of room at both ends: a hidden overflow took a pixel off the
  last letter and would cut a Badge over the text. A browser without `clip` shows the text whole, as before.
- A round button hides its icon while it loads: the circle has room for one drawing (`e2e/labels.spec.ts`).
