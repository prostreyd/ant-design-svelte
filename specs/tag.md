# Tag specification

Status: **agreed, workflow stage 2 is done** (2026-12-11). The maintainer accepted the recommendations on Q1 to Q8 in
one answer ("Принять"); see "Решения для владельца".

**Source.** The source code of Ant Design (React, Vue, Angular) was **not read** for this component. The comparison uses
documentation and black-box observation of the public React demo (CLAUDE.md sections 2 and 5.3; see "Black-box
observations").

| Source | Page | Checked |
|---|---|---|
| Ant Design (React) | <https://ant.design/components/tag> | 6.x site, 2026-12-11 |
| Ant Design Vue | `components/tag/index.en-US.md` (docs text only) | `main` branch, 2026-12-11 |
| NG-ZORRO (Angular) | `components/tag/doc/index.en-US.md` (docs text only) | `master` branch, 2026-12-11 |

## What it is

A small label for a property or a category: a box with text, an optional icon before it and an optional close button
after it. Two more forms: `CheckableTag`, a tag that toggles like a button, and (React only) `CheckableTagGroup`, a set
of them with one value or several.

## Расхождения React / Vue / Angular

| Level | React (6) | Vue (4) | Angular | Difference | Proposal |
|---|---|---|---|---|---|
| Presence | `Tag`, `Tag.CheckableTag`, `Tag.CheckableTagGroup` | `Tag`, `CheckableTag` | one `nz-tag` with `nzMode` `default` / `closeable` / `checkable` | group only in React; Angular puts the three forms into one element | **Core:** `Tag`, `CheckableTag`. `CheckableTagGroup` taken as a cheap React addition (Q1) |
| `color` | presets (11), status (`success`, `processing`, `warning`, `error`, `default`), any CSS color | string | string | same semantics | **Core**, the 13 presets of `internal/presetColors.ts` (Q3) |
| `variant` | `filled` (default) / `solid` / `outlined`, since 6.0 | none | none | React-only | **Cheap React addition** (Q2) |
| `bordered` | deprecated, replaced by `variant` | `bordered`, default `true` | `nzBordered`, default `true` | deprecated in React | **Not taken, deprecated** (Q2) |
| `closable` | `boolean` or object (`closeIcon`, `aria-*`) | `boolean` | `nzMode="closeable"` | object form React-only | **Core** `boolean`; object form as in our Modal (Q4) |
| `closeIcon` | node; `true` shows the default cross, `null` / `false` hide it | node or slot | none | same in React and Vue | **Core**, `Snippet` (Q4) |
| `onClose` | `(e) => void`, `e.preventDefault()` keeps the tag | `close(e)` | `nzOnClose(e)` | cancel documented only in React | **Core**, cancellable, `onclose` (Q5) |
| `icon` | node | node or slot | none (icon in content) | same | **Core**, `Snippet` (Q4) |
| `disabled` | since 6.0 | none | none | React-only | **Cheap React addition** |
| `href`, `target` | since 6.0, the tag becomes `<a>` | none | none | React-only | **Cheap React addition** |
| `classNames`, `styles` | root, icon, content, close | none | none | React-only | **Cheap React addition**, object form only, as our other components |
| CheckableTag `checked` / `onChange` | controlled only | `v-model:checked`, `change` | `nzChecked` two-way, `nzCheckedChange` | Vue and Angular are two-way | **Core**, `bind:checked` + `onchange` (Svelte two-way covers both) |
| CheckableTag `icon` | since 5.27 | none | none | React-only | **Cheap React addition** |
| a11y | not documented | not documented | not documented | | ours: real `<button>` for close and for the checkable tag (see A11y) |
| Tokens | `defaultBg`, `defaultColor`, `solidTextColor` | | | | `--ads-tag-*` (see Colors) |

## Value forms per prop (rule 5.2, item 4)

| Prop | React | Vue | Angular | Ours | Narrowing |
|---|---|---|---|---|---|
| children | node | slot | content | `children` snippet | none |
| `icon` | node (string too) | node / slot | — | `Snippet` | string dropped: an icon is a picture; text goes in children (Q4) |
| `closeIcon` | node / `true` / `false` / `null` | node / slot | — | `Snippet \| boolean \| null` | string dropped (Q4) |
| `closable` | `boolean \| { closeIcon, aria-* }` | `boolean` | mode | `boolean \| TagClosable` (`closeIcon`, `disabled`, `aria-label`, as `ModalClosable`) | none |
| `color` | string | string | string | `string` (preset, status or CSS color) | none |

## Deprecation check (rule 5.3)

- `bordered` (React): struck through, replaced by `variant="filled"`. Vue and Angular still have it. Not taken; Q2.
- `visible` (React 4, Vue 3): gone from the current pages. Not taken: a tag the owner wants hidden is not rendered.
- Nothing else is marked.

## API

### Tag

| Prop | Type | Default | Notes |
|---|---|---|---|
| `color` | `string` | — | preset (13), status (`success`, `processing`, `warning`, `error`, `default`) or a CSS color |
| `variant` | `'filled' \| 'solid' \| 'outlined'` | `'filled'` | Q2 |
| `icon` | `Snippet` | — | before the text |
| `closable` | `boolean \| TagClosable` | `false` | |
| `closeIcon` | `Snippet \| boolean \| null` | — | `true` shows the cross, `false` / `null` hide it, a snippet replaces it and shows the button |
| `onclose` | `(e: MouseEvent) => void` | — | `e.preventDefault()` keeps the tag (Q5); Enter and Space on the button are a `click` too |
| `disabled` | `boolean` | `false` | dimmed; the close button and the link do nothing |
| `href`, `target` | `string` | — | the root becomes `<a>`; with a close button the root stays `<span>` and an `<a>` holds the icon and the text (T9) |
| `class`, `style`, `classNames`, `styles` | | | parts `root`, `icon`, `content`, `close` |
| `children` | `Snippet` | — | |
| rest | HTML attributes of the root | | |

### CheckableTag

| Prop | Type | Default | Notes |
|---|---|---|---|
| `checked` | `boolean` (bindable) | `false` | |
| `onchange` | `(checked: boolean) => void` | — | |
| `icon`, `disabled`, `class`, `style`, `children` | | | |
| rest | HTML attributes of the button | | an `onclick` that calls `preventDefault()` keeps the state |

### CheckableTagGroup (Q1: taken)

React contract: `options` (`{ label, value, class?, style? }` or plain string / number), `value` (bindable),
`defaultValue` not needed (Svelte `bind:value`), `multiple`, `disabled`, `onchange(value)`, `classNames` / `styles`
(`root`, `item`).

## Behavior

Each item has a test; the names of the tests start with the number.

- **T1.** The tag is a `<span>` with no role, with the `ads-tag` and `ads-tag-<variant>` classes; the text is in
  `.ads-tag-content` (none without children); other attributes reach the root.
- **T2.** `color`: a preset or a status adds `ads-tag-<name>` and reads the five tokens of that name; a CSS color
  works in every form (`#f50`, `hsl()`, `oklch()`, a name, `var(--x)`): text and border in the color, a light fill of a
  tenth of it, a full fill in it with black or white text, whichever contrasts more. The browser works out the fill and
  the text in CSS (relative colors), so they follow a change of the theme, on the page or on one block. In a browser
  without relative colors the color is read back once: an `oklch()` keeps no light fill and the default text, and a
  `var(--x)` keeps the fill and the text of the theme it was drawn in; the colors then change at once, without a fade. A color that is none of these, and `inherit`,
  `initial`, `unset`, `revert` and `revert-layer`, keep the default look, without an error (as the Tooltip). The cross of a colored tag is in its text color.
- **T3.** `variant`: `filled` (default), `solid`, `outlined`. A wrong value throws outside production and is `filled` in
  production (CLAUDE.md 7).
- **T4.** `icon` stands before the text, 7 px from it, centred on the line.
- **T5.** The close button is shown by `closable` (`true` or an object), or by a `closeIcon` that is `true` or a snippet;
  `closeIcon` `false` or `null` hides it even with `closable`. A snippet replaces the cross; the icon of the `closable`
  object wins over `closeIcon`.
- **T6.** The close button is a `<button type="button">` after the text, named `Close` (or the `aria-label` of the
  object), disabled by `closable.disabled`; Tab reaches it, Enter and Space press it, a focus ring shows. The cross is
  10 px, 3 px after the text, its focus ring drawn on its own box (an offset laid it on the last letter), on a full fill in the color of the text (the common ring color can be the fill itself); its press area reaches the top, the bottom and the end of the tag.
- **T7.** A press calls `onclose` once with the event, then the tag removes itself; `event.preventDefault()` keeps it.
  In a list the app gives `{#each}` a key, or calls `event.preventDefault()` and removes the item itself: without a
  key, or with the index as the key, Svelte reuses the closed tag for the next item, and that item is not seen. The press does not reach a click handler of the tag. Focus is not moved: the owner who removes a tag from a list
  decides where it goes (the "Add and remove" example of the site does).
- **T8.** `disabled`: dimmed (`ads-tag-disabled`, `cursor: not-allowed`), the close button is disabled, a link has no
  `href` and `target` and says `role="link"`, `aria-disabled="true"`. A click sent by a script closes nothing either.
- **T9.** `href` makes the root an `<a>` with `target`; `target` alone does nothing. A button may not stand inside a
  link, so a closable link keeps a `<span>` root with an `<a class="ads-tag-link">` around the icon and the text: two
  stops of Tab.
- **T10.** `classNames` and `styles` address `root`, `icon`, `content`, `close`; `class` and `style` go to the root,
  `styles.root` after `style`; the style of the root comes after the color, so it can change the private colors.
- **Q8.** Long text: one line, an ellipsis, the tag never wider than its container (`max-width: 100%`), the cross stays.
  Beside a neighbor in a flex or grid row that does not wrap, the tag does not shrink by itself (short tags would lose
  their text, and a scrolling strip of tags would not scroll): give the long tag `style="min-width: 0"` (or its wrapper,
  if the tag stands in one), or let the row wrap.
- **C1.** `CheckableTag` is a `<button type="button" aria-pressed>`; a press, Enter or Space toggle it and call
  `onchange` once with the new state; `bind:checked` works both ways. Toggling keeps the size of the tag and the place of
  its neighbors. Checked: the primary fill and white text; hover on an unchecked one: the primary text on a grey fill, only with a
  real pointer (`@media (hover: hover)`): a phone keeps `:hover` after a tap, and a tag just unchecked looked like a third
  state (found on the site at 390 px, 2026-12-11). The same rule for the hover color of the cross.
- **C2.** `disabled` does not toggle (also a click sent by a script); `icon` before the text.
- **G1.** `CheckableTagGroup`: `role="group"` (name it with `aria-label`), one CheckableTag per option (a string or a
  number is value and label; a label can be a snippet). One value: a press checks it and unchecks the other, a second
  press gives `null`. `multiple`: an array in the order of the options, then the checked values that
  match no option now, in the order they had: a search that hides an option does not take its choice away. The app removes
  a value that is gone for good. `bind:value` both ways, `onchange` once per
  press, `disabled` on the group or on an option, `classNames` / `styles` for `root` and `item`, `class` / `style` of an
  option. A change the app refuses (a function binding that keeps the old value, or the old value put back in
  `onchange`) leaves the tags as the app has them. A repeated option is drawn again and does not throw; its value is in
  the array once, and its tags are checked together.

## A11y (Q6)

- `Tag` is a plain `<span>` (or `<a>` with `href`), no role.
- The close button is a real `<button type="button">` with `aria-label` (default "Close", overridable through
  `closable`), focusable, Enter and Space close. Ant Design draws a `<span role="button" tabindex="0">` (observed).
- `CheckableTag` is `<button type="button" aria-pressed>` (APG "Button", toggle button). Ant Design draws a
  `<span role="checkbox" aria-checked tabindex="0">` (observed); the toggle button is the pattern of a button that stays
  pressed, and a native button needs no key handling of its own.
- `CheckableTagGroup`: `role="group"`, each item a toggle button with `aria-pressed` (for single and multiple choice).
  Ant Design's group has no role (observed). ARIA has no required group: `aria-required`, which a required `FormItem` gives,
  becomes the word "required" in the description of the group (the word of `CheckboxGroup`, `locale.checkbox.required`).
- Focus ring on every focusable part. The cross is 10 px; its press area is about 20 × 22 px. WCAG 2.5.8 is met by the
  spacing exception: no other target lies within 24 px of its center inside a tag, and tags in a row stand 8 px apart.
- Forced colors: the border shows in the text color, a checked CheckableTag is `Highlight`, a disabled one `GrayText`; a
  disabled checked one is filled with `GrayText`, its text in `Canvas`, so that the choice still shows.
- Contrast: every text on a full fill reaches 4.5:1 in every theme; texts on a light fill reach it with
  `tokens-accessible.css` and in the dark theme (the light default keeps the colors of Ant Design, some below 4.5:1, as
  the rest of the library).

## Colors, tokens and sizes

- Tokens `--ads-tag-<name>-bg`, `-border`, `-color`, `-solid-bg`, `-solid-color` for the 13 presets, the four statuses
  and `default`, in the light and in the dark theme; texts darkened in `tokens-accessible.css`; tested in
  `tests/tokens.test.ts`.
- Light: steps 1, 3 and 7 of the palette of `@ant-design/colors` (the values measured on the demo), the statuses their
  own colors (the success, info, warning and error colors of Ant Design). Full fill: step 6 with black or white text,
  whichever contrasts more (Ant Design writes white on every fill, which is 1.4:1 on yellow).
- Dark: steps 1, 3 and 7 of the dark palette (as the demo); a text below 4.5:1 takes the next lighter step (purple,
  geekblue, processing, error). The red full fill of the error status is the one of the red preset, so it carries white
  text, as every blue and red fill of this theme.
- Custom color (T2): refined after the black-box observation: Ant Design draws `filled` as a tenth of the color with
  text in the color, `outlined` the same with a border in the color, `solid` a full fill. We do the same, and the text
  on the full fill is black or white, whichever contrasts more (Q3): white below the luminance 0.179, where both give the
  same contrast, for the color as it is cut to sRGB; a see-through color is judged as if it were opaque. The text on a light fill is in the color the owner
  gave: its contrast is the owner's choice.
- Sizes: height 22 px, text 12 px on a 20 px line, 7 px at the sides, 4 px corners, icon 7 px before the text, cross
  10 px and 3 px after the text, 8 px between the items of a group.

## Dependencies

- **Whole (public components):** none. `ai/dependencies.md` lists Tag among components without dependencies.
- **Part or primitive (`internal/`):** `icons` (the cross, 16 × 16 grid), `presetColors.ts` (the preset list),
  `semantic.ts` (classNames / styles), `contrast.ts` (text on a custom color), `env.ts`. All exist in `origin/main`.
- **Shared state:** none: `CheckableTagGroup` draws its items from `options` itself (each item is a `CheckableTag`).
- `internal/tags/SelectionTags.svelte` (tags of Select) stays as it is: `internal/` does not import components; the look
  is close but not shared.
- **`internal/config`** (2026-12-18, with ConfigProvider): the `tag` key of the providers above gives `class`, `style`,
  `classNames`, `styles` and the defaults of the table of keys (`specs/config-provider.md`, Q10, C13).

## Scope v1.0 (section 5.4)

- **Core:** `Tag` (`color`, `closable`, `closeIcon`, `onclose`, `icon`, children), `CheckableTag` (`checked`,
  `onchange`).
- **Cheap React additions (≤ 1 day each):** `variant`, `disabled`, `href` / `target`, `classNames` / `styles`,
  CheckableTag `icon`, `CheckableTagGroup` (Q1).
- **Reserved for v1.1:** global defaults through ConfigProvider (`closable`, `closeIcon`, `variant`).
- **Not taken (Vue/Angular-only):** Angular single element with `nzMode`; `bordered` (deprecated in React).
- **Not taken (React-only):** function form of `classNames` / `styles` (as our other components).
- **Not taken (not an API):** dragging tags to reorder them. No version has a prop for it: the "Draggable Tag" demo of
  React (with dnd-kit) and the `draggable` demo of Angular move plain tags with an outside drag library. Revisit when the
  library has a shared primitive for reordering a list; then add an example to the site, without a new prop of Tag
  (maintainer, 2026-12-11).

## Black-box observations

The public React demo (6.7.3), Chromium under Playwright, 2026-12-11, light and dark theme (`?theme=dark`):

- Every tag: 22 px high, `font-size` 12 px, `line-height` 20 px, padding `0 7px`, radius 4 px, a 1 px border
  (transparent in `filled`), `white-space: nowrap`, no margin (version 6 dropped the 8 px end margin of version 5).
- `filled` preset red: fill `#fff1f0`, text `#cf1322`; `outlined` adds the border `#ffa39e`; `solid`: fill and border
  `#f5222d`, white text. The same steps for every preset. Statuses: success `#f6ffed` / `#b7eb8f` / `#52c41a`, processing
  `#e6f4ff` / `#91caff` / `#1677ff`, warning `#fffbe6` / `#ffe58f` / `#faad14`, error `#fff2f0` / `#ffccc7` / `#ff4d4f`,
  default `#f5f5f5` / `#d9d9d9` / 88 % black; solid default black with white text. `processing` is not animated.
- Custom `#f50`: `filled` fill `rgb(255, 238, 229)` (a tenth over white) with text `#f50`; `outlined` the same with a
  `#f50` border; `solid` fill `#f50` with white text.
- Cross: 10 × 10 px, 3 px after the text, 45 % black, 88 % on hover; a `<span role="button" tabindex="0"
  aria-label="Close">`. Icon: 7 px before the text.
- CheckableTag: unchecked transparent, hover the primary text on 6 % black; checked `#1677ff` with white text; a
  `<span role="checkbox" aria-checked tabindex="0">`. The group is a `div` with no role.
- Dark: red `filled` `#2a1215` / `#e84749`, border `#58181c`, solid `#d32029` white; default fill `#272727`, border
  `#424242`; cross 45 % white; solid default 95 % white with black text.

## Quality matrix

| Row | Status | Where |
|---|---|---|
| WAI-ARIA | test | `tests/Tag.test.ts`, `tests/CheckableTag.test.ts` (roles, names, `aria-pressed`, keys, axe; APG toggle button) |
| Forced colors | test | `e2e/forced-colors.spec.ts` (Forced colors: Tag) |
| IME | n/a | the tags take no text input: they are a label and buttons |
| Touch | test | `e2e/tag.spec.ts` (Tag: touch), `e2e/tag.chromium.spec.ts` (no hover look after a tap on a phone) |
| Browsers | test | `e2e/tag.spec.ts` (Chromium, Firefox, WebKit) |
| Browser floor | test | `npm run test:floor`: the Tag checks (`tagPage` in `scripts/floor/smoke.cjs`): the cross takes the tag away, a CheckableTag turns on and off and moves nothing; and the CSS audit |
| Screen reader | manual pending | the close button and the toggle buttons speak (Q7); no Orca test before 1.0 (rule 9.2) |

## Решения для владельца

All accepted as recommended (2026-12-11, "Принять").

- **Q1.** `CheckableTagGroup` is taken now as a cheap React addition (about a day; it follows our CheckboxGroup and
  RadioGroup).
- **Q2.** `variant` (`filled` default, `solid`, `outlined`) is taken; `bordered` is not (deprecated in React, replaced by
  `variant`; `outlined` gives the bordered look).
- **Q3.** The 13 presets of `internal/presetColors.ts` (the same list as Tooltip) and the statuses `success`,
  `processing`, `warning`, `error`, `default`. A custom color is a fill with black or white text, whichever contrasts
  more; `outlined` draws border and text in it. *Refined after the black-box observation (2026-12-11), reported to the
  maintainer:* `filled` and `outlined` draw a tenth of the color as the fill with the text in the color, as Ant Design;
  black or white text stays for the full fill of `solid` (see "Colors, tokens and sizes").
- **Q4.** `icon` and `closeIcon` take a `Snippet` only (a string is not taken: an icon is a picture, text goes into the
  children). `closable` takes `boolean` or an object as `ModalClosable`.
- **Q5.** The tag hides itself after `onclose`; `e.preventDefault()` keeps it. No visibility prop.
- **Q6.** The close button is a real `<button>`; `CheckableTag` is `<button aria-pressed>`.
- **Q7.** `Screen reader` is `manual pending`.
- **Q8.** Long text stays on one line with an ellipsis, the tag is never wider than its container.

## Список тестов

- `tests/Tag.test.ts` (with `tests/fixtures/TagListHarness.svelte`): T1–T10, accessibility (axe on a plain, closable, link, closable link, disabled closable link,
  colored tag).
- `tests/contrast.test.ts`: the choice of the text made in CSS, and where it is used.
- `tests/CheckableTag.test.ts` (with `tests/fixtures/CheckableTagHarness.svelte`): C1, C2, G1, axe.
- `tests/tokens.test.ts` ("tag tokens: contrast"): the five colors of every name in both themes, the values of Ant
  Design, 4.5:1 for every text on a full fill (three themes) and on a light fill (accessible and dark), the cross 3:1.
- `e2e/tag.spec.ts` (`e2e/fixtures/TagLab.svelte`, three engines): T1, T2 (presets, a CSS color, `oklch()` and
  `color-mix()` at 4.5:1 in both themes, `var()` with a theme change on a block, dark theme),
  T4, T6 (size, hover, focus ring, press area), T7 (the row closes up), T8, T9 (two Tab stops), Q8 (also beside a word in a row), C1 (size kept while
  toggling, colors, keys, smooth change of color), G1 (order), the focus ring on a full fill (3:1, both themes), touch; `e2e/tag.chromium.spec.ts`: no hover look after a tap on a phone.
- `e2e/forced-colors.spec.ts`: forced colors.

## Implementation notes (2026-12-24): the three views check

- `transparent` and `currentColor` are no color for a tag (`customFill` in `src/lib/internal/presetColors.ts`, shared with Badge, Tooltip and Popover): no text could
  be read on it, so the default colors stay.

## Implementation notes (2027-01-01): faults found after the release

Which way of test design (rule 9.1) should have found each:

- The group drew a choice the app had refused: state transitions (the app answers a press with the old value).
- A repeated option threw `each_key_duplicate`: groups of values (`options` with equal values).
- The focus ring of the cross was the color of a blue full fill: pairs (`variant` with `color`, on focus).
- A disabled checked CheckableTag looked like an unchecked one in forced colors: decision table (`checked` with `disabled`).
- The "Add and remove" example of the site took the Enter that confirms a word of an IME: none of the five; the IME row
  of the matrix is about the component, and the example has a text field. The example now uses `onpressenter` of Input.
- A press in the group dropped a choice that the options did not show: state transitions (the options change between two
  presses).
- A closed tag of an unkeyed list hid its neighbor: state transitions (closed, then given another item). The code stays,
  the rule is written where `onclose` is described.
- White text on a light `oklch()`, and no light fill: groups of values (the forms of a CSS color).
- A `var()` color kept the text and the fill of the former theme: state transitions (the theme changes after the tag is
  drawn).
- A long tag ran past the end of a row with its cross: pairs (long text with the kind of the container). The code stays,
  the recipe is written in Q8.
- The colors of a tag changed at once, because the styles named a motion token that does not exist: none of the five; now
  a browser test reads the duration. The cross of a colored tag has no transition of its own: in WebKit it ran after that
  of the text.
- With that transition the border of a full fill changed at once and the fill after it, so a change of the theme drew a
  frame of the new color around the old fill: state transitions (what is seen during the change). The border now changes
  with the fill.
