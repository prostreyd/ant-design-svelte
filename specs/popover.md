# Popover specification

Status: **agreed, workflow stage 2 is done** (2026-12-10). The maintainer answered Q1 to Q5 and accepted P1 to P8 in one
answer ("Q1 да, Q2 Б, Q3 да, Q4 да, Q5 новый вариант, остальное принять"); see "Решения для владельца".

**Source.** The source code of Ant Design (React, Vue, Angular) was **not read** for this component. The comparison uses
documentation, changelogs, the issue tracker and black-box observation of the public demos (CLAUDE.md sections 2, 5.3
and 9.2). The component sits on the internal popup primitive ([popup.md](popup.md)); everything the primitive does
(placement, flip, shift, arrow, follow scroll, layers, Escape, outside press, motion, RTL) and everything the Tooltip
specification settled for the trigger ([tooltip.md](tooltip.md): the wrapper, `anchor`, delays, touch) is not repeated.

| Source | Page | Version / date checked |
|---|---|---|
| Ant Design (React) | <https://ant.design/components/popover> (the shared API of Tooltip, Popover, Popconfirm is on this page) | 6.7.3 (site navigation), 2026-12-10 |
| NG-ZORRO (Angular) | <https://ng.ant.design/components/popover/en> | 22.2.1 (site header), 2026-12-10 |
| Ant Design Vue | `components/popover/index.en-US.md` and the common API in `components/tooltip/index.en-US.md` (docs text only) | `main` branch, 2026-12-10; npm 4.2.6 |
| Changelogs | `ant-design/ant-design` `CHANGELOG.en-US.md`, `vueComponent/ant-design-vue` `CHANGELOG.en-US.md` (no Popover line), `NG-ZORRO/ng-zorro-antd` `CHANGELOG.md` | 2026-12-10 |
| Issue tracker | React 57333 (open), PR 57343 (open), 48219, 47928, 38237, 29917 (GitHub API, code removed) | 2026-12-10 |
| Black-box | the public demos of the three libraries, Chromium under Playwright, 2026-12-10 (results below) | |

## What it is

A **Popover** is a floating card next to an element: an optional title and content, which may hold links, buttons and
fields. It opens on hover, focus or click and closes when the pointer or focus leaves, on Escape, or on a press outside.
It is not a Tooltip (short text, nothing to operate), not a Popconfirm (a question with OK and Cancel, built on Popover
later) and not a Modal (blocks the page).

## Parts and elements

```
<span class="ads-popover-trigger" style="display: contents">{children}</span>   the wrapper, as in Tooltip
<!-- in the container, after the first opening -->
<div class="ads-popup ads-popup-popover">                                       root: the positioned element
  <div class="ads-popup-frame ads-popover" role=… id=…>                          container: the card
    <div class="ads-popover-title" id=…>{title}</div>                            title (only when given)
    <div class="ads-popover-content">{content}</div>                             content (only when given)
    <div class="ads-popup-arrow"><span></span></div>                             arrow
  </div>
</div>
```

The five parts are the semantic parts of `classNames` and `styles`: `root`, `container`, `title`, `content`, `arrow`
(the React "Semantic DOM" section lists exactly these).

## API

Names follow React (the reference). Everything not Popover-specific is the Tooltip contract, with the same type, default
and behavior.

| Prop | Svelte type | Default | Notes |
|---|---|---|---|
| `title` | `string \| number \| Snippet \| null` | — | The heading of the card. `0` is shown (React fixed this in #58296). |
| `content` | `string \| number \| Snippet \| null` | — | The body. With both `title` and `content` empty the popover never opens, even with `open` (as React). |
| `children` | `Snippet` | — | The trigger: one element (Tooltip decision 1). |
| `open` | `boolean`, `$bindable` | `false` | As Tooltip. |
| `onopenchange` | `(open: boolean) => void` | — | As Tooltip. |
| `placement` | the 12 placements | `'top'` | As Tooltip. |
| `trigger` | `'hover' \| 'focus' \| 'click' \| 'contextMenu'` or an array | `['hover', 'focus']` | Q3, as our Tooltip (React: `'hover'`). `[]` = controlled only: a press outside does not close it (`specs/popup.md`, 2026-12-11). |
| `mouseEnterDelay`, `mouseLeaveDelay` | `number`, seconds | `0.1`, `0.1` | As React and Vue (Angular 0.15 and 0.1). |
| `arrow` | `boolean \| { pointAtCenter: boolean }` | `true` | As Tooltip. |
| `autoAdjustOverflow` | `boolean` | `true` | As Tooltip. |
| `color` | `string` | — | Q4: one of the 13 preset names of Tooltip, or any CSS color for the card background; the text color (title and content) follows by the Tooltip rule 3b. Presets read the existing `--ads-tooltip-preset-*` tokens. |
| `zIndex` | `number` | the popover layer, 1030 | `--ads-popover-z-index` exists. |
| `container` | `HTMLElement \| ((anchor: HTMLElement \| null) => HTMLElement)` | `document.body` | As Tooltip. |
| `destroyOnHidden` | `boolean` | `false` | As Tooltip. |
| `classNames`, `styles` | objects with `root`, `container`, `title`, `content`, `arrow` | — | Objects only (Tooltip P2). |
| `anchor` | `HTMLElement \| null` | — | As Tooltip (Angular `nzPopoverOrigin`). |

Methods: none (as Tooltip).

## Behavior

- Opening, delays, the hover bridge into the panel, outside press, touch: as Tooltip (decisions 1, 4; WCAG 1.4.13).
- **Interactive content.** Unlike a tooltip, the card holds controls. A press inside does not close it; focus moving
  into it keeps a `focus` popover open (the primitive does this); a Select or a Dropdown opened from inside is a child
  layer (popup R13) and keeps it open.
- **Escape** closes it from the trigger **and from inside the card** (React 48219: a field inside kept it open; React
  closes by default since 6.2.0, #56492; Angular closes; Vue does not, measured). Focus inside the card returns to the
  trigger (Q2).
- **Keyboard reach of the content:** see A11y (Q2, Q5).
- **Title width:** the title has a minimum width of 177 px (React token `titleMinWidth`); the card has no maximum width
  (as React: its size follows the content). On a narrow screen the card fits 320 px (the project rule): the minimum
  width gives way to the shift of the primitive.
- **Empty:** both parts empty: nothing rendered, no ARIA on the trigger. One part only: only that part is rendered.
- **Layout, server rendering, motion, content change while open:** as Tooltip.
- **Nested wrappers.** A Popover and a Tooltip on the same child (React demo "Hover with click popover" puts two
  popovers on one button): the inner wrapper has no box, so the outer one must take the first element that has one.
  Checked in a test.

## A11y (Q2: a non-modal dialog; Q5: the focus rule)

None of the three documentations has an accessibility section; the React FAQ only says to add `focus` to `trigger`.
The public record: React 57333 (open) says that opening a Popover does not move focus, so a keyboard user
cannot reach the controls inside (WCAG 1.3.1 and 2.4.3); PR 57343 (open) proposes moving focus in on click and back on
close. All three demos give the card `role="tooltip"`, which ARIA reserves for non-interactive text. Ours differs on
purpose (decision Q2).

- **The card** is a non-modal dialog: `role="dialog"`, an `id`, `aria-labelledby` the title when there is one; no
  `aria-modal`, no focus trap, no `inert` on the page, the page stays usable. Without a title the dialog has no name: the page
  says to give a `title` when the content has controls.
- **The trigger** (the first element if it takes focus, else the first element inside it that does; a trigger with nothing
  that takes focus, such as a plain `<span>`, gets nothing, because `aria-expanded` is not allowed on an element with no
  role: found by the site's axe check on 2026-12-10) has `aria-haspopup="dialog"`
  and `aria-expanded` (`false` closed, `true` open) while the Popover has something to show, and `aria-controls` with the
  card id while the card exists. Values the consumer set are kept and restored (merged as in Tooltip). An empty Popover
  (no title, no content) sets nothing.
- **Focus on opening (Q5).**
  - Opened by **click or contextMenu** (mouse, touch or keyboard Enter / Space on the trigger): focus moves into the card:
    to an element with the `autofocus` attribute, else to the first focusable element, else to the card itself
    (`tabindex="-1"`). As React PR 57343, the APG dialog default and native `<dialog>.show()`.
  - Opened by **hover, focus** or by the parent (`open`): focus does not move. **Tab from the trigger enters the card**
    (its first focusable element), and Tab from the last element of the card leaves to the element after the trigger;
    Shift+Tab from the first element of the card goes back to the trigger. As the native `popover` attribute (measured).
- **Closing.** Escape from the trigger or from inside the card closes it; if focus was inside the card it returns to the
  trigger. A press outside closes it (not with `trigger={[]}`, `specs/popup.md`, 2026-12-11) and leaves focus where the press put it. Tab out of the card (past the last element
  or Shift+Tab before the first) closes a Popover whose `trigger` has `focus` or `click` (focus left both the trigger and the
  card) and leaves the hover-only one to the pointer rules. Closing by the parent with focus inside returns focus to the
  trigger (focus would be lost on the removed card otherwise).
- **Contrast:** dark text on the white card (light 16.6:1 with `rgba(0,0,0,0.88)` on white; the dark theme is measured at
  stage 3); checks on `tokens-accessible.css` and the dark theme. Presets and custom colors use the Tooltip rule 3b.
- **Forced colors:** the card gets a border (as Tooltip).
- **The trigger must be focusable** for the keyboard (as Tooltip): the page says so.

## Colors, tokens and sizes

Measured on the demos, 2026-12-10, Chromium, light theme. React: card white, radius 8 px, padding 12 px, title weight
600, title bottom margin 8 px, title minimum width 177 px, text `rgba(0, 0, 0, 0.88)`, z-index 1030 (token
`zIndexPopup`). The shadow of the React card was not readable from the computed style of the root or the card (to be
measured at stage 3); Vue shows the standard secondary shadow of Ant Design (three layers, 0.08, 0.12, 0.05). Dark theme:
to be measured at stage 3.

New tokens (light and dark where they differ): `--ads-popover-bg`, `--ads-popover-color`, `--ads-popover-title-color`,
`--ads-popover-radius`, `--ads-popover-padding`, `--ads-popover-title-min-width`, `--ads-popover-shadow`. Existing:
`--ads-popover-z-index`.

## Расхождения React / Vue / Angular

| Level | React 6.7.3 | Vue (docs, 4.2.6) | Angular 22.2.1 | Proposal |
|---|---|---|---|---|
| Presence | `Popover` | `a-popover` | `nz-popover` directive | component `Popover` |
| Content | `title`, `content`: node or function | `title`, `content`: string, slot or VNode | `nzPopoverTitle`, `nzPopoverContent`: string or template, plus a context object | `string \| number \| Snippet` (P1) |
| Open state | `open`, `defaultOpen`, `onOpenChange` | `open` (`v-model`), `openChange` | `nzPopoverVisible`, `nzPopoverVisibleChange` | `bind:open`, `onopenchange` |
| Trigger | `hover`, `focus`, `click`, `contextMenu`, or an array; default `hover` | one of `hover`, `focus`, `click`, `contextmenu`; default `hover` | `click`, `focus`, `hover`, `null`; default `hover` | Q3 |
| Delays | 0.1 / 0.1 | 0.1 / 0.1 | 0.15 / 0.1 | 0.1 / 0.1 |
| Arrow | `arrow: boolean \| { pointAtCenter }` | `arrow`, older `arrowPointAtCenter` | `nzPopoverArrowPointAtCenter` | React form |
| Color | `color` (presets fixed for Popover in #59549) | `color` string | none on the page | Q4 |
| Outside press | closes | closes | closes; `nzPopoverOverlayClickable: false` keeps it (click trigger only) | closes; the Angular switch not taken (P6) |
| Backdrop | none | none | `nzPopoverBackdrop` | not taken (P6) |
| Escape | closes (6.2.0); from inside since the fix of 48219 (not re-measured) | does not close (measured) | closes (measured) | closes, from inside too |
| a11y: role | `role="tooltip"` with an `id` (measured, click trigger too) | `role="tooltip"`, no `id` (measured) | `role="tooltip"`, no `id` (measured) | Q2 |
| a11y: trigger | `aria-describedby` while open (measured, click trigger too); no `aria-expanded` | nothing (measured) | nothing (measured) | Q2 |
| a11y: focus | not moved on open; Tab from the trigger skips the card (measured; 57333 open) | the same (measured) | the same (measured) | Q2 |
| Customization | `classNames`, `styles`: root, container, title, content, arrow; objects or functions | `overlayClassName`, `overlayStyle`, `overlayInnerStyle` | `nzPopoverOverlayClassName`, `nzPopoverOverlayStyle` | objects (P2) |
| Global | `ConfigProvider` `popover` (trigger, arrow, delays, semantic) | — | — | reserved for v1.1 |

## Value forms per prop (rule 5.2, item 4)

| Prop | React | Vue | Angular | Our type | Narrowing |
|---|---|---|---|---|---|
| `title`, `content` | `ReactNode` or a function returning one | string, slot, VNode | string or `TemplateRef` with context | `string \| number \| Snippet` | none: a function is a lazy snippet; a context is not needed (a snippet sees its scope) |
| `trigger` | one value or an array | one value | one value or `null` | one value or an array, `[]` | none |
| `arrow` | `boolean \| { pointAtCenter }` | the same | boolean | the same | none |
| `color` | string | string | — | string | Q4 |
| `container` | function | function | — | element or function | wider |
| `classNames`, `styles` | object or function | — | — | object | the function form is not taken (Tooltip) |
| `placement` | union of 12 | union of 12 | union of 12 or an array | union of 12 | the array: not taken (popup.md) |

## Deprecation check (rule 5.3)

| Old name | Where | Current name |
|---|---|---|
| `visible`, `onVisibleChange` | React before 4.23.0, Vue before 4.0 | `open`, `onOpenChange` |
| `destroyTooltipOnHide` | React (struck through), Vue | `destroyOnHidden` (React 5.25.0) |
| `overlayClassName`, `overlayStyle`, `overlayInnerStyle` | React (struck through), Vue | `classNames.root`, `styles.root`, `styles.container` |
| `arrowPointAtCenter` | Vue | `arrow: { pointAtCenter }` |

## Public traces turned into items (rule 9.2)

| Trace | Item here |
|---|---|
| React 57333 (open), PR 57343 (open): focus not moved, controls inside unreachable by keyboard | Q2 |
| React 48219 (closed): Escape did not close with focus inside | Escape from inside closes; test |
| React 6.2.0 #56492: Escape closes by default | Escape closes |
| React #58296: `0` as title or content was not rendered | test: `0` is shown |
| React #59549: preset `color` did not reach the card background | Q4; test: the background is the preset |
| React #59729, #56887, #57988: text shift after the motion, start shifted, arrow shadow darker | as Tooltip: tests on the card |
| React #56728: Form.Item status leaked into Popover content | test: a field in a Popover inside a `FormItem` with an error has no error status |
| React #58583: Descriptions collapsed inside a Popover | the card has no maximum width; a wide content test |
| React 38237, 29917: `focus` trigger did not open on click in Safari and Firefox (a click does not focus a button on macOS) | the page says so; `['hover', 'focus']` still opens by hover there |
| NG-ZORRO 22.1.2 #9881: hover after touch | Tooltip decision 4 applies |
| NG-ZORRO 17.4.1: hydration error | server rendering test |

## Black-box observations (2026-12-10)

| What | React | Vue | Angular |
|---|---|---|---|
| Role of the card | `role="tooltip"`, `id` | `role="tooltip"` | `role="tooltip"` |
| Trigger while open (hover and click) | `aria-describedby`, class `ant-popover-open` | nothing | nothing |
| Escape (hover) | closes | stays | closes |
| Enter on a click trigger, then Tab | card opens, focus stays, Tab goes to the next element of the page | the same | the same |
| Focus on a hover-only trigger | no card | not tried | not tried |

### For Q1: Popover against Tooltip in the three demos (DOM outline, 2026-12-10)

In each library the Popover card is the Tooltip markup with another class prefix plus a title and a content block: React
`ant-popover` > arrow + `ant-popover-container[role=tooltip][id]` > title, content (Tooltip: the same with
`ant-tooltip`, no title); Vue the same with `-content` and `-inner[role=tooltip]`; Angular the same, `role=tooltip` on
the Popover inner box only. The trigger gets the same attributes as for a Tooltip (React `aria-describedby`; Vue and
Angular nothing). The earlier import-line study (private notes, 2026-11-17, rule 4) found Popover → Tooltip in all three.
So all three build Popover on their Tooltip, and the role and ARIA of a tooltip come with it.

### For Q5: where focus goes (2026-12-10)

- The three libraries: nowhere, focus stays on the trigger (measured above).
- React PR 57343 (open, not merged since 2026-03; work moved to the upstream trigger package, react-component/trigger#613):
  on a click opening, focus goes to the **first focusable element** of the card and returns to the trigger on close;
  issue 57333 asks for the first focusable element **or** the card itself.
- WAI-ARIA APG, dialog pattern: by default the first focusable element; a static element at the top (`tabindex="-1"`)
  when the content is structured or long; the least destructive action when the step is hard to undo; on close, back
  to the trigger. The disclosure pattern does not move focus.
- Native HTML, measured in Chromium 158, Firefox 159, WebKit 27.2: the `popover` attribute with a `popovertarget`
  button keeps focus on the button, and the next Tab enters the popover, then leaves to the element after the button;
  `<dialog>.show()` moves focus to the first focusable element inside.

## Dependencies

| Needs | Kind | Why |
|---|---|---|
| `internal/popup` | primitive | Places and shows the card (layer `popover`). |
| The trigger part of the popup primitive: first element of the wrapper, focusable target, merged ARIA attributes (`internal/popup/`) | part, extracted from Tooltip **on a separate branch first** (Q1, decided 2026-12-10) | Popover is its second user; Tooltip moves onto it. |
| `Tooltip` as a whole | **not taken** (Q1, decided 2026-12-10; deviation from `ai/dependencies.md`, recorded there) | The user does not see a Tooltip: different role, look and ARIA. All three Ant Design libraries build Popover on their Tooltip, and the tooltip role of the card comes from it. |
| `internal/overlay` | primitive | `tabbables` and `focusQuietly` from `focus.ts`: what Tab reaches in the card, and focus without scrolling. |
| helpers | helper | `contrast`, `options`, `presetColors` (moved from Tooltip on this branch), `semantic`. |
- **`internal/config`** (2026-12-18, with ConfigProvider): the `popover` key of the providers above gives `class`, `style`,
  `classNames`, `styles` and the defaults of the table of keys (`specs/config-provider.md`, Q10, C13).

## Scope v1.0 (section 5.4)

- **Ядро (React ∩ Vue):** `title`, `content`, `open` with its callback, `placement`, `trigger`, delays, `arrow`,
  `autoAdjustOverflow`, `color` (CSS color), `container`, `destroyOnHidden`.
- **Дешёвые React-дополнения:** `zIndex`; `classNames` and `styles` for the five parts (half a day); `anchor` (Tooltip
  precedent); preset colors (Q4).
- **Зарезервировано на v1.1:** `ConfigProvider` settings for Popover; a `trigger` snippet with props to spread (as Tooltip).
- **Не берём (React-only):** `fresh`, `forceAlign`, `align`, `ref`, `defaultOpen`, the function form of `classNames` and
  `styles` (Tooltip reasons).
- **Не берём (Vue/Angular-only):** `arrowPointAtCenter`, `overlay*` names, `nzPopoverTitleContext` and
  `nzPopoverContentContext`, `nzPopoverOverlayClickable`, `nzPopoverBackdrop` (P6), `contextmenu` in lower case.

## Quality matrix

| Row | Status | Where |
|---|---|---|
| WAI-ARIA | test | `tests/Popover.test.ts` and `e2e/popover.spec.ts`: `role="dialog"` named by the title, no `aria-modal`; `aria-haspopup="dialog"`, `aria-expanded`, `aria-controls` on the focusable element of the trigger; focus into the card on a click opening (`autofocus`, first tabbable, the card); Tab from the trigger into the card and out to the element after the trigger; Shift+Tab back; Escape from inside returns focus. Checked against the dialog pattern of the WAI-ARIA Authoring Practices (read on 2026-12-10: initial focus on the first focusable element or a static element, return to the invoking element, Escape closes) and, for the Tab order of a card that is not modal, against the native `popover` attribute measured in the three engines |
| Forced colors | test | `e2e/forced-colors.spec.ts` (the Popover cases, three engines): the card has a border in a system color and the arrow takes it |
| IME | n/a | the Popover has no text input of its own; a field inside is the field's own matter, and an Escape during composition is ignored by the layer registry of the primitive (`tests/Popup.test.ts`) |
| Touch | test | `e2e/popover.spec.ts` (emulated touch, three engines): a tap opens a click card, a tap inside keeps it, a tap elsewhere closes it. A real touch device is **not checked**; the page and the README say so |
| Browsers | test | `e2e/popover.spec.ts` (Chromium, Firefox and WebKit) |
| Browser floor | test | `npm run test:floor`: three Popover checks in `scripts/floor/smoke.cjs` (hover, look and layout; Enter moves focus in and Escape gives it back; Tab through the card) |
| Screen reader | manual pending | It has speech (a dialog, its name, the expanded state of the trigger). Orca tests are not written before 1.0 (rule 9.2, P8 accepted on 2026-12-10); NVDA, JAWS, VoiceOver and Orca are not checked, and the page and the README say so |

## Implementation notes (2026-12-10)

Files: `src/lib/Popover/` (`Popover.svelte`, `types.ts`, `README.md`); `src/lib/internal/presetColors.ts` (the 13 presets and
the parsing of `color`, moved out of Tooltip so that two components share it without one importing the other; Tooltip
re-exports `TOOLTIP_PRESET_COLORS`); 9 tokens in `tokens.css` (4 again in the dark theme). The trigger part came first, on the
branch `refactor/popup-trigger` (popup.md, "The trigger").

- **The card is an element of the Popover inside the frame of the popup** (as the box of the Tooltip): it carries the role, the
  id, `tabindex="-1"`, the background, `classNames.container`; the frame takes `--ads-popup-arrow-bg: var(--ads-popover-bg)`, so a
  color set on the root reaches the arrow too. A color set only on the card does not reach the arrow (the arrow is not inside it).
- **The shadow is a `filter: drop-shadow()` on the root**, as measured on the React demo (the card itself has no `box-shadow`):
  it falls from the arrow too. The dark theme uses the dark shadow of the Select list: the React dark shadow is a white haze
  that cannot be seen.
- **A click opening** is told apart from a hover or focus opening by a capture listener on the wrapper (`click` and
  `contextmenu`) that marks the event before the trigger helper opens the card in the same dispatch.
- **Found by the axe check of the site, fixed:** the `anchor` example put `aria-expanded` on a plain `<span>` (the rule of
  Tooltip, where a trigger with nothing to focus gets the description itself). A state is only allowed on an element with a
  role, so the attributes now go only on an element that takes focus.
- **Bug found by a browser test, fixed:** a `focus` popover (the default) closed by the pointer or by Escape while focus was
  inside the card gave focus back to the trigger, and that focus opened the card again at once. Focus given back by the card no
  longer counts as an opening. A unit test and an e2e test fail without the fix.
- **Found by the check of the site in three views, fixed:**
  - With `anchor` and a trigger in `children`, a press on the trigger was a press outside, so a second click reopened the
    card instead of closing it. The wrapper is now the owner of the layer (`specs/popup.md`, "The trigger of a panel placed
    at another element"); Tooltip had the same fault and takes the same fix.
  - An `anchor` with nothing that takes focus (a label) left the card with no trigger state, and `Escape` from inside the
    card left focus nowhere. The state and the focus going back now fall to the focusable element of `children`.
  - Examples: the card of the `anchor` example covered its tag and button at 320 px (no room on either side for `right`):
    it now opens below. In the hover-with-click example a tap sends the mouse events of a hover too, so the tap that closed
    the actions opened the hint; on a touch screen only the click card opens now.
  The unit tests and the site tests of these fail without the fixes.
- **Narrow screens:** the card is never wider than the screen minus 16 px and content wider than that scrolls inside it; the
  primitive keeps it inside a viewport below 400 px (`keepInNarrowWidth`). Ant Design has no maximum width; this is the 320 px
  rule of the project.
- **`autofocus` in a card that no press opened** (2026-12-24). Svelte and the browser give focus to an element with `autofocus` when it comes to
  the page, so the first opening by hover took the focus into the card; in WebKit even from a field the user was typing in. Such an
  element is `inert` until the new card has been drawn (two frames), so focus does not move (Q5). Only that element: an application may put
  the focus elsewhere in the card itself. A press works as before. A browser without `inert` (below Chrome 102, Firefox 112, Safari 15.5) still moves the focus.
  Test: `e2e/popover.spec.ts` ("autofocus in the card (Q5)").
- **Not handled / open:** a real screen reader; a real touch device; a real Safari.

## Список тестов

- `title`, `content`: string, HTML as text, number (`0`), snippets; one part only; both empty never opens and sets nothing;
  becoming empty while open; a change while open.
- `open`, `onopenchange`: initial value; parent opens and closes; once per user change, not for a parent change; a refusing
  function binding.
- `trigger`: default hover and focus with the delays; click toggles; contextMenu opens and blocks the menu; `[]` (a press outside leaves it, Escape closes it); an unknown
  value throws in development and falls back in production.
- Dialog and trigger attributes: role, name, no `aria-modal`, `tabindex`; `aria-haspopup`, `aria-expanded`, `aria-controls`
  closed and open; the consumer's value kept; on the input of a checkbox label; on a span; on `anchor`; after the trigger is
  replaced; removed with the component.
- Focus on opening: first tabbable, `autofocus`, the card; Enter; context menu; not for hover, focus or the parent; not when
  closed again before the card is shown; a refused opening.
- Tab: from the trigger into the card; left to the browser when there is nothing to reach or it is closed; Shift+Tab from the
  trigger; past the last element (focus on the trigger, no `preventDefault`); closes a click or contextMenu card, not a hover
  one; inside the card; Shift+Tab from the first element and from the card; a card with nothing to focus.
- Closing: Escape from inside (click and focus cards) gives focus back and the card stays closed; Escape on the trigger; a
  control that closes it; focus outside is not moved; press outside and inside.
- Look and parts: layer, arrow, shadow filter, arrow color, the five parts of `classNames` and `styles`, `zIndex`,
  `container` (element and function), `destroyOnHidden`, `placement`.
- Color: a preset, a custom color with the text rule, an unparsable color.
- The trigger: a text-only child warns; a Tooltip around a Popover; the wrapper has no box.
- axe closed and open; server rendering.
- Browser (`e2e/popover.spec.ts`, three engines): the real Tab order, Enter and Space, Escape, a button that closes it, a text
  card, a Select inside, hover into the card and a link, a press outside, a Tooltip on the same button, the measured look,
  the dark theme, axe with contrast in both themes, a preset and a custom color, right-to-left, layout, 320 px, touch.

## Страница на сайте

`docs/src/routes/[[lang=lang]]/components/popover/+page.svelte`, en, ru, zh; group "Data Display", after Tooltip. Examples:
basic, three ways to trigger, placement (wide), arrow, controlling the close, hover with click, content, keyboard and focus,
color (wide), behavior (delays, `anchor`, `autoAdjustOverflow`, `container`, `destroyOnHidden`, `zIndex`), parts. The page says
what is not checked: a real screen reader and a real touch device.

## Решения для владельца

All taken on 2026-12-10.

Q1. **Dependency: a shared part, not Tooltip as a whole.** The trigger mechanism of Tooltip moves into the popup primitive
on a separate branch before the Popover; Tooltip moves onto it with its tests unchanged.
Q2. **B: a non-modal dialog** (see A11y), not the tooltip role of Ant Design (A).
Q3. **Default `trigger`: `['hover', 'focus']`**, as our Tooltip; React's default is `'hover'`.
Q4. **`color`: the 13 presets** with the Tooltip text rule, on the existing `--ads-tooltip-preset-*` tokens; no new tokens.
Q5. **The new variant:** opened by click, focus goes to `autofocus`, else the first focusable element, else the card;
opened by hover or focus, focus stays and Tab enters the card (see A11y). The first proposal (always the card) was
dropped after the evidence in "For Q5".

P1 `title`, `content`: `string | number | Snippet`; both empty: never opens.
P2 `classNames`, `styles`: objects, five parts.
P3 `open` bindable, `onopenchange`, no `defaultOpen` (as Tooltip).
P4 Escape closes from inside too, focus back to the trigger.
P5 Touch as Tooltip decision 4.
P6 Angular `nzPopoverOverlayClickable` and `nzPopoverBackdrop` not taken.
P7 Title minimum width 177 px, no maximum width; tokens as listed.
P8 Screen reader row `manual pending`.

## Решения и обоснование

- API inspired by Ant Design (MIT); the implementation is original for Svelte. The text above is paraphrased from the
  public documentation and changelogs; no code and no documentation text is copied.

## Implementation notes (2026-12-24): the three views check

- `transparent` and `currentColor` are no fill for a text (`customFill` in `src/lib/internal/presetColors.ts`, shared with Tooltip and Badge): the default card stays.

## Implementation notes (2026-12-24): no room beside the trigger

A card at the left or the right with room on neither side goes above or below its trigger instead of leaving the window; an aligned one is moved along the edge (`turnSide`,
[popup.md](popup.md)). Tests: `e2e/room.spec.ts`.
