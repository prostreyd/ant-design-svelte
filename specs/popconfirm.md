# Popconfirm specification

Status: **agreed, workflow stage 2 is done** (2026-12-10). The maintainer answered "1А 2 да 3А 4 да, остальное принять":
Q1 A, Q2 yes, Q3 A, Q4 yes, P1 to P10 accepted; see "Решения для владельца".

**Source.** The source code of Ant Design (React, Vue, Angular) was **not read** for this component. The comparison uses
documentation, changelogs, the issue tracker and black-box observation of the public demos (CLAUDE.md sections 2, 5.3
and 9.2). The component is a [Popover](popover.md) with fixed content: everything the Popover specification settled
(trigger wrapper, placement, arrow, colors, the non-modal dialog, focus on opening, Tab into and out of the card, Escape,
outside press, touch, server rendering) is not repeated here.

| Source | Page | Version / date checked |
|---|---|---|
| Ant Design (React) | <https://ant.design/components/popconfirm> and the shared API in `components/tooltip/shared/sharedProps.en-US.md` | 6.7.3, 2026-12-10 |
| Ant Design Vue | `components/popconfirm/index.en-US.md` (docs text only) | `main` branch, 2026-12-10; npm 4.2.6 |
| NG-ZORRO (Angular) | `components/popconfirm/doc/index.en-US.md` and <https://ng.ant.design/components/popconfirm/en> | 22.2.1, 2026-12-10 |
| Changelogs | `ant-design/ant-design` `CHANGELOG.en-US.md`, `vueComponent/ant-design-vue` `CHANGELOG.en-US.md` (no Popconfirm line), `NG-ZORRO/ng-zorro-antd` `CHANGELOG.md` | 2026-12-10 |
| Issue tracker | React 57333 (open), PR 57343 (open), 30839 and PR 30871 (Promise), 18532, 56492 (GitHub API, code removed) | 2026-12-10 |
| Black-box | the public demos of the three libraries, Chromium under Playwright, 2026-12-10 (results below) | |

## What it is

A **Popconfirm** asks the user to confirm an action next to the control that starts it: a warning icon, a question
(`title`), an optional explanation (`description`) and two small buttons, Cancel and OK. It is lighter than
`modal.confirm`: the page is not covered and stays usable. Typical use: "Delete this row?" next to a Delete button.

## Parts and elements

```
<span class="ads-popover-trigger" style="display: contents">{children}</span>   the wrapper of Popover
<!-- in the container, after the first opening -->
<div class="ads-popup ads-popup-popover ads-popconfirm">                         root (Popover's root)
  <div class="ads-popup-frame ads-popover" role=… id=…>                          container (Popover's card)
    <div class="ads-popover-content">                                            (Popover's content part)
      <div class="ads-popconfirm-message">
        <span class="ads-popconfirm-icon">{icon}</span>                           icon
        <div class="ads-popconfirm-text">
          <div class="ads-popconfirm-title" id=…>{title}</div>                    title
          <div class="ads-popconfirm-description" id=…>{description}</div>        content (description)
        </div>
      </div>
      <div class="ads-popconfirm-buttons">
        <Button size="small">Cancel</Button> <Button size="small" type="primary">OK</Button>
      </div>
    </div>
    <div class="ads-popup-arrow"><span></span></div>                             arrow
  </div>
</div>
```

The semantic parts follow the React "Semantic DOM" section (read from the page on 2026-12-10): `root`, `container`,
`icon` (React 6.4.0, #57528), `title`, `content` (the description), `arrow`. Ours adds `buttons` (P6).

## API

Names follow React (the reference). Props marked "Popover" are passed to the Popover unchanged (same type, default
check and behavior), except the defaults given here.

| Prop | Svelte type | Default | Notes |
|---|---|---|---|
| `title` | `string \| number \| Snippet \| null` | — | The question. Names the dialog. `0` is shown (React #58296). |
| `description` | `string \| number \| Snippet \| null` | — | The explanation under the title (React 5.1.0, Vue 4.0). |
| `icon` | `Snippet \| null` | the filled warning circle, warning color | `null` hides it (Angular #9569; React accepts `null` as a node). |
| `okText` | `string \| number \| Snippet` | `'OK'` | As Modal. |
| `cancelText` | `string \| number \| Snippet` | `'Cancel'` | As Modal. |
| `okType` | `ButtonType` | `'primary'` | As Modal. |
| `okButtonProps`, `cancelButtonProps` | `ComponentProps<typeof Button>` | — | As Modal; `loading` and `disabled` work. |
| `showCancel` | `boolean` | `true` | React 4.18.0, Vue 3.0. |
| `closeWhilePending` | `boolean` | `true` | Q5: whether a press outside, Escape, Tab out and the trigger close it while OK waits. Ours. |
| `disabled` | `boolean` | `false` | The user cannot open it (trigger does nothing); the parent still can with `open`. |
| `onconfirm` | `(event: MouseEvent) => unknown` | — | OK was pressed. Q2: a returned Promise keeps OK loading. |
| `oncancel` | `(event: MouseEvent) => void` | — | Cancel was pressed. Q3: Escape and an outside press do not call it. |
| `children` | `Snippet` | — | The trigger: one element (Popover). |
| `open` | `boolean`, `$bindable` | `false` | Popover. |
| `onopenchange` | `(open: boolean) => void` | — | Popover: once per change by the user, including OK and Cancel. |
| `trigger` | as Popover | **`'click'`** | P1: the default of all three libraries (measured). |
| `placement` | the 12 placements | `'top'` | Popover. |
| `mouseEnterDelay`, `mouseLeaveDelay` | `number`, seconds | `0.1`, `0.1` | Popover. |
| `arrow` | `boolean \| { pointAtCenter: boolean }` | `true` | Popover. |
| `autoAdjustOverflow` | `boolean` | `true` | Popover. |
| `color` | `string` | — | Popover (13 presets or any CSS color). |
| `zIndex` | `number` | the popconfirm layer, 1060 | React token `zIndexPopup` 1060 (page); Vue measured 1060. Popover is 1030. |
| `container` | as Popover | `document.body` | Popover. |
| `destroyOnHidden` | `boolean` | `false` | Popover. |
| `anchor` | `HTMLElement \| null` | — | Popover. |
| `classNames`, `styles` | objects with `root`, `container`, `icon`, `title`, `content`, `buttons`, `arrow` | — | Objects only (Popover P2). P6. |

Methods: none.

## Behavior

- **Opening.** By default a click (or Enter / Space) on the trigger opens it, as in all three libraries (measured: hover does
  not open React and Vue; Angular's default is `'click'`). Other triggers as Popover. `disabled`: the trigger does nothing;
  the trigger gets no `aria-expanded` and no `aria-haspopup` while disabled.
- **OK.** Calls `okButtonProps.onclick`, then `onconfirm`, then closes (`onopenchange(false)`). React #59294: a custom
  `onclick` in `okButtonProps` must not stop `onconfirm`; tested. If `onconfirm` returns a Promise (Q2): OK shows loading
  until it settles; a resolve closes; a reject keeps it open and OK stops loading (as our Modal). Cancel stays usable while
  waiting (React, measured).
- **Cancel.** Calls `cancelButtonProps.onclick`, then `oncancel`, then closes.
- **Escape, outside press, Tab out:** close it as Popover (Escape from the trigger and from inside); `oncancel` is not called
  (Q3); `onopenchange(false)` is. With `trigger={[]}` a press outside does not close it (`specs/popup.md`, 2026-12-11).
- **Focus.** Opening by a press moves focus into the card (Popover Q5): an element with `autofocus` (for example
  `okButtonProps={{ autofocus: true }}`), else the first focusable element, which is **Cancel**: the least destructive answer,
  as the WAI-ARIA alert dialog pattern asks. Without Cancel it is OK. After OK, Cancel or Escape with focus inside, focus goes
  back to the trigger (React leaves it on the hidden OK button and Vue on `<body>`, measured).
- **Empty.** Without `title` and `description` it still opens (the buttons are content); the page asks for a `title`, which
  names the dialog.
- **Loading from outside:** `okButtonProps.loading` shows loading without a Promise (React demo "Asynchronously close").
- **Layout, server rendering, motion, content change while open, narrow screens:** as Popover.

## A11y

None of the three documentations has an accessibility section. Public record: React 57333 (open) and PR 57343 (open): focus is
not moved on open, the buttons are unreachable by keyboard after Enter (measured in React and Vue). Popover already fixes that
for us.

- **The card (Q1, proposal A):** `role="alertdialog"` (as our `modal.confirm`, `specs/modal.md`), `aria-labelledby` the title,
  `aria-describedby` the description when there is one; not modal (no `aria-modal`, no focus trap, no `inert`). React and Vue
  give the card `role="tooltip"`; Angular gives it no role but traps focus in it (measured).
- **The trigger:** as Popover, with `aria-haspopup="dialog"` (`alertdialog` is not an allowed value of `aria-haspopup`).
- **The icon** is decorative (`aria-hidden`): the question is said by the title. React and Vue give it `role="img"` and the
  name "exclamation-circle" (measured), which a screen reader reads before the question.
- **Buttons** are our Button: names from their text, `aria-busy` while loading as Button does.
- **Contrast:** title and description `rgba(0,0,0,0.88)` on white; the warning icon is decorative (no contrast rule). Checks on
  `tokens-accessible.css` and the dark theme.
- **Forced colors:** Popover's border; the buttons are Button's.

## Colors, tokens and sizes

Measured on the React demo, 2026-12-10, Chromium, light theme: card as Popover (padding 12 px, radius 8 px, white); title
weight 600, 14 px, `rgba(0,0,0,0.88)`; description the same color, 4 px below the title; icon 14 px, `rgb(250,173,20)`
(warning), left of the text; buttons small (24 px high), aligned to the end, 8 px apart, Cancel default and OK primary.
Vertical gap between the message and the buttons, the icon gap and the dark theme: measured at stage 3.

New tokens: `--ads-popconfirm-z-index` (1060), `--ads-popconfirm-icon-color` (the warning color), `--ads-popconfirm-gap`
(message to buttons), `--ads-popconfirm-description-gap` (4 px). The rest comes from Popover and Button tokens.

## Расхождения React / Vue / Angular

| Level | React 6.7.3 | Vue (docs, 4.2.6) | Angular 22.2.1 | Proposal |
|---|---|---|---|---|
| Presence | `Popconfirm` | `a-popconfirm` | `nz-popconfirm` directive | component `Popconfirm` |
| Built on | Popover (classes `ant-popover ant-popconfirm`, measured) | the same | Popover markup (`ant-popover`, measured) | our Popover as a whole |
| Question | `title`, `description`: node or function | `title`, `description`: string or slot | `nzPopconfirmTitle`: string or template; no description | `string \| number \| Snippet` |
| Icon | `icon`: node, default filled exclamation circle | `icon`: VNode or slot | `nzIcon`: string, template or `null` | `Snippet \| null` (P3) |
| Button texts | `okText`, `cancelText`: string; `OK`, `Cancel` | string or slot; `Confirm`, `Cancel` | deprecated `nzOkText`, `nzCancelText`; `Confirm`, `Cancel` (demo shows OK) | `string \| number \| Snippet`, `OK`, `Cancel` (P4) |
| Button setup | `okType`, `okButtonProps`, `cancelButtonProps` | the same, plus `okButton` and `cancelButton` slots | `nzOkButtonProps`, `nzCancelButtonProps` (20.0.0); `nzOkType`, `nzOkDanger`, `nzOkDisabled` deprecated | React names (P5) |
| Cancel shown | `showCancel` | `showCancel` | always | `showCancel` |
| Disabled | `disabled` | `disabled` | `nzCondition`: confirm at once without asking | `disabled` |
| Callbacks | `onConfirm(e)`, `onCancel(e)`, `onOpenChange`, `onPopupClick` (5.5.0) | `confirm`, `cancel`, `openChange` | `nzOnConfirm`, `nzOnCancel`, `nzPopconfirmVisibleChange`, `nzBeforeConfirm` | `onconfirm`, `oncancel`, `onopenchange` |
| Async | `onConfirm` may return a Promise: OK loading (measured), PR 30871 | not in the docs | `nzBeforeConfirm` (sync, Promise, Observable); "async close" #7533 | Q2 |
| Default trigger | `click` (hover does not open, measured; the shared table says `hover`) | `click` (measured) | `'click'` | `'click'` (P1) |
| Escape | closes from the trigger and from inside (measured) | closes from the trigger, not from inside (measured) | closes (measured) | closes from both (Popover) |
| `onCancel` on Escape and outside press | not called (measured) | not measured | not measured | Q3 |
| Focus on open | stays on the trigger; Tab skips the card (measured; 57333) | the same (measured) | stays; a focus trap around the card; `nzAutoFocus: 'ok' \| 'cancel'` | Popover Q5: Cancel |
| Focus after OK | on the hidden OK button (measured) | `<body>` (measured) | not measured | the trigger |
| a11y role | `role="tooltip"` with an `id`, trigger `aria-describedby` (measured) | `role="tooltip"` (measured) | none (measured) | Q1 |
| Icon a11y | `role="img"`, `aria-label="exclamation-circle"` | the same | the same | decorative |
| Customization | `classNames`, `styles`: root, container, icon, title, content, arrow; objects or functions | `overlayClassName`, `overlayStyle` | `nzPopconfirmOverlayClassName`, `nzPopconfirmOverlayStyle` | objects, plus `buttons` (P6) |
| Backdrop | none | none | `nzPopconfirmBackdrop` | not taken |
| z-index | `zIndexPopup` 1060 | 1060 (measured) | not measured | 1060 |
| Global | `ConfigProvider` `popconfirm` (arrow, trigger, delays, semantic) | — | `nzAutoFocus` global | reserved for v1.1 |

## Value forms per prop (rule 5.2, item 4)

| Prop | React | Vue | Angular | Our type | Narrowing |
|---|---|---|---|---|---|
| `title`, `description` | node or function | string or slot | string or template | `string \| number \| Snippet \| null` | none: a function is a lazy snippet |
| `icon` | node | VNode or slot | string (icon name), template, `null` | `Snippet \| null` | the Angular icon name is not taken: our icons are components, not names (P3) |
| `okText`, `cancelText` | string (TS: node) | string or slot | string | `string \| number \| Snippet` | none |
| `okType` | string (a Button `type`) | string | five values incl. `danger` | `ButtonType` | `danger` is `okButtonProps={{ danger: true }}` (as Modal) (P5) |
| `okButtonProps`, `cancelButtonProps` | ButtonProps | ButtonProps | a subset | Button props | none |
| `onconfirm` | function, may return a Promise | event | event plus `nzBeforeConfirm` | function, may return a Promise | Q2 |
| `classNames`, `styles` | object or function | — | — | object | the function form is not taken (Popover) |

## Deprecation check (rule 5.3)

| Old name | Where | Current name |
|---|---|---|
| `visible`, `onVisibleChange` | React before 4.23.0, Vue `visible (v-model)` in its table | `open`, `onOpenChange` |
| `overlayClassName`, `overlayStyle`, `overlayInnerStyle` | React (struck through), Vue, Angular | `classNames.root`, `styles.root`, `styles.container` |
| `destroyTooltipOnHide` | React (struck through) | `destroyOnHidden` |
| `nzOkText`, `nzCancelText`, `nzOkType`, `nzOkDanger`, `nzOkDisabled` | Angular, deprecated in 20.0.0 | `nzOkButtonProps`, `nzCancelButtonProps` (our `okButtonProps`) |
| `arrowPointAtCenter` | Vue, Angular | `arrow: { pointAtCenter }` |

## Public traces turned into items (rule 9.2)

| Trace | Item here |
|---|---|
| React 57333 (open), PR 57343 (open): buttons unreachable by keyboard after Enter | focus goes to Cancel on a press opening; test |
| React 56492 (6.2.0): Escape closes | Escape closes; test |
| React #59294: a custom button `onClick` stopped `onConfirm` / `onCancel` | both run; test |
| React #58429: buttons misaligned during async confirm | layout test: the buttons do not move when OK starts loading |
| React #58296: `0` as title not rendered | test: `0` is shown |
| React #58157: icon color overridden by a global icon reset | the icon color is set on the icon part; test reads the computed color |
| React #59549: preset `color` did not reach the panel | Popover covers it; one test here |
| React #59440: `onPopupClick` fired twice | not taken (P7) |
| React 18532: skip the question with a modifier key | not taken: the app can check the key in its own `onclick` and set `disabled` (as the React "Conditional trigger" demo) |
| NG-ZORRO #9881: hover after touch | Popover / Tooltip decision 4 |
| NG-ZORRO #8512: hydration error | server rendering test |

## Black-box observations (2026-12-10)

| What | React | Vue | Angular |
|---|---|---|---|
| Hover on the trigger | does not open | does not open | does not open |
| Enter on the trigger | opens; focus stays; Tab goes to the next element of the page | the same | trigger is an `<a>` without `href`: not focusable |
| Card | `.ant-popover.ant-popconfirm` > `[role=tooltip][id]` > message (icon, title, description) + buttons | `.ant-popover.ant-popconfirm` > `[role=tooltip]` | `.ant-popover` with CDK focus-trap anchors, no role |
| Escape, focus on trigger | closes | closes | closes |
| Escape, focus on Cancel inside | closes; focus stays on the hidden Cancel | stays open | — |
| OK | closes; focus stays on the hidden OK | closes; focus on `<body>` | — |
| `onCancel` on Escape / outside press | not called (the demo's "Click on No" message did not appear; it does appear on Cancel) | not measured | not measured |
| Promise demo | OK gets the loading class, not `disabled`; Cancel enabled; Escape closes while loading | — | — |
| Sizes | buttons 24 px high, end-aligned, 8 px apart; icon 14 px warning; title 600 | the same sizes; z-index 1060 | small buttons |

## Dependencies

| Needs | Kind | Why |
|---|---|---|
| `Popover` | as a whole (plan: `ai/dependencies.md`) | The user sees a Popover card and sets it with the same props (placement, trigger, arrow, color, container). All three libraries build it on their Popover. |
| `Button` | as a whole (plan) | OK and Cancel are the Button the user sees elsewhere, set with `okButtonProps`, `cancelButtonProps` (as Modal). |
| `internal/icons` | primitive | The filled warning icon (`warning`), the one `modal.confirm` shows. |
| A way to give the Popover card the alert dialog role, the name and the description (Q1, A) | small additive change in `internal/popup/` read by Popover; no public API | Without it the card is a `dialog` with no name (the title lives in Popover's content). |

`scripts/check-architecture.mjs` gets two entries: Popconfirm → Popover, Popconfirm → Button.
- **`internal/config`** (2026-12-18, with ConfigProvider): the `popconfirm` key of the providers above gives `class`, `style`,
  `classNames`, `styles` and the defaults of the table of keys (`specs/config-provider.md`, Q10, C13).

## Scope v1.0 (section 5.4)

- **Ядро (React ∩ Vue):** `title`, `description`, `icon`, `okText`, `cancelText`, `okType`, `okButtonProps`,
  `cancelButtonProps`, `showCancel`, `disabled`, `onconfirm`, `oncancel`, `open` with `onopenchange`, and every Popover prop.
- **Дешёвые React-дополнения:** the Promise from `onconfirm` (Q2, about half a day: Modal has the same logic); `classNames`
  and `styles` with the `icon` part (half a day).
- **Зарезервировано на v1.1:** `ConfigProvider` settings for Popconfirm; texts from a global locale.
- **Не берём (React-only):** `onPopupClick` (P7: React needs it because its events bubble from the portal to the row of the
  trigger; our card is in `document.body` and DOM events do not), `defaultOpen`, `fresh`, `align`, the function form of
  `classNames` and `styles` (Popover reasons).
- **Не берём (Vue/Angular-only):** Vue `okButton` and `cancelButton` slots (`okButtonProps` covers them; the texts take
  snippets); Angular `nzCondition`, `nzBeforeConfirm` (Q2 covers waiting), `nzAutoFocus` (`autofocus` in the button props),
  `nzPopconfirmBackdrop`, the icon by name; deprecated names.

## Quality matrix

| Row | Status | Where |
|---|---|---|
| WAI-ARIA | test | `tests/Popconfirm.test.ts` and `e2e/popconfirm.spec.ts`: `role="alertdialog"` named by the title and described by the description, no `aria-modal`; `aria-haspopup="dialog"`, `aria-expanded`, `aria-controls` on the trigger, none while `disabled`; the icon `aria-hidden`; focus on Cancel on a press opening (OK without Cancel or with `autofocus`), back to the trigger after OK, Cancel and Escape; Tab past OK goes on after the trigger. Checked against the alert dialog pattern of the WAI-ARIA Authoring Practices (read on 2026-12-10: focus on the least destructive action, name and description, Escape closes, focus returns to the invoking element); not modal, as the Popover card (popover.md, Q2) |
| Forced colors | test | `e2e/forced-colors.spec.ts` (the Popconfirm case, three engines): the card has a border and the warning mark takes a system color (WebKit only matches the media query, so the rule is written in the component) |
| IME | n/a | the Popconfirm has no text input; a field in a snippet is that field's matter, and the layer registry ignores an Escape during composition (`tests/Popup.test.ts`) |
| Touch | test | `e2e/popconfirm.spec.ts` (emulated touch, three engines): a tap opens it, a tap on OK answers, a tap elsewhere closes it. A real touch device is **not checked**; the page and the README say so |
| Browsers | test | `e2e/popconfirm.spec.ts` (Chromium, Firefox and WebKit) |
| Browser floor | test | `npm run test:floor`: two Popconfirm checks in `scripts/floor/smoke.cjs` (the layout of the mark, the text and the buttons without moving the trigger; Enter, Cancel first, Tab to OK, Enter, focus back) |
| Screen reader | manual pending | It has speech (an alert dialog, its name and description, two buttons). Orca tests are not written before 1.0 (rule 9.2, P10 accepted on 2026-12-10); NVDA, JAWS, VoiceOver and Orca are not checked, and the page and the README say so |

## Implementation notes (2026-12-10)

Files: `src/lib/Popconfirm/` (`Popconfirm.svelte`, `types.ts`, `README.md`); `src/lib/internal/popup/dialog.ts` (Q1: the role, the
name, the description and `disabled` that Popover reads from its parent through a context, then hides from what it renders);
Popover reads it (`role`, `aria-labelledby`, `aria-describedby`, and with `disabled` its trigger does nothing and gets no state);
6 tokens in `tokens.css` (one again in the dark theme and one in `tokens-accessible.css`).

- **The layer.** The popconfirm root sets `--ads-popover-z-index: var(--ads-popconfirm-z-index)` through Popover's `styles.root`,
  so the scoped rule of the popup reads 1060 without a new layer in the primitive.
- **Measured against the React demo (2026-12-10, Chromium):** the mark at 12 px from the card edge, 14 px wide; the title at
  34 px; the description 4 px under it; the buttons 8 px under the description and 12 px from the end of the card; 24 px high.
  The same in `e2e/popconfirm.spec.ts`.
- **A Promise of an earlier opening** does not close a later one: each opening and closing starts a new round, and a closing
  clears the loading of OK.
- **Found by a browser test, fixed:** WebKit's forced-colors emulation leaves the warning color as it is, so the mark keeps a
  `CanvasText` rule of its own; the e2e test failed in WebKit without it.
- **Table examples (Q4):** "Editable cells" asks with a Popconfirm on Delete; "Editable rows" asks with a Popconfirm on Cancel,
  and Escape in a field presses Cancel, so the question opens with the focus on "Keep editing", which gives the focus back to
  that field.
- **Not checked:** a real screen reader, a real touch device, a real Safari.

## Список тестов

- Content: title and description as text (HTML stays text), `0`, snippets for both and for the button texts; no
  description; empty title and description still open with the buttons; the default and given texts; `showCancel`; the
  icon by default, a snippet, `null`; a change while open.
- Buttons: `okType`, small size, `okButtonProps` and `cancelButtonProps` (danger, disabled, a class), `loading` from outside.
- OK and Cancel: the callbacks, the close and one `onopenchange(false)`; the button's own `onclick` first, never stopping the
  answer (React #59294); Escape and a press outside close without `oncancel` (Q3).
- `closeWhilePending` (Q5): `false` refuses Escape, a press outside, the trigger and Tab out while waiting and reports nothing;
  Cancel still closes; after a reject and with nothing to wait for it closes as usual; `true` by default closes.
- Promise (Q2): loading while waiting, Cancel usable, resolve closes, a second press does nothing, reject keeps it open and
  stops loading, closing while waiting and a later resolve.
- Opening: click by default, not hover or focus; another trigger; `disabled` (no opening, no state, the parent can), turned off.
- Alert dialog: role, name, description, none without text; trigger attributes; the icon hidden; a Popover inside stays a
  plain dialog.
- Focus: Cancel, OK without Cancel, `autofocus`; back after OK, Cancel and Escape; Tab past OK.
- Look: root class and layer variable, `zIndex`, the seven parts of `classNames` and `styles`, `styles.root` over the layer,
  `color`, `placement`, `arrow` passed on. axe closed and open; server rendering.
- Browser (`e2e/popconfirm.spec.ts`, three engines): the keyboard path, Space, Escape, Tab past OK, no Cancel, no hover
  opening; the Promise with the buttons not moving (React #58429); the measured look, the dark theme, axe with contrast in
  both themes; the layout rule; 320 px; touch. Forced colors in `e2e/forced-colors.spec.ts`.

## Страница на сайте

`docs/src/routes/[[lang=lang]]/components/popconfirm/+page.svelte`, en, ru, zh; group "Feedback", after Modal (as in React).
Examples: basic, buttons, placement (wide), conditional question, icon, waiting for the answer (Promise), the card is a
Popover, open from the parent, behavior, parts. The page says what is not checked: a real screen reader and a real touch
device.

## Решения для владельца

All taken on 2026-12-10: Q1 A, Q2 take, Q3 A, Q4 yes, P1 to P10 accepted.


Q1. **Role of the card.** A: `alertdialog` named by the title and described by the description, as our `modal.confirm`;
needs a small internal channel so Popconfirm can tell its Popover the role and the ids (no public prop). B: keep Popover's
`dialog`; Popconfirm then passes its title as the Popover title, the icon has to be laid out across Popover's two parts, and
the description is not linked. Proposal: A.
Q2. **`onconfirm` returning a Promise** (React; Angular has its own async hook; our Modal has it): take now. OK loads until it
settles; resolve closes; reject keeps it open. Escape and an outside press still close while waiting (React, measured).
Proposal: take.
Q3. **`oncancel` on Escape and an outside press.** A: only the Cancel button calls it (React, measured); closing in other ways is
seen in `onopenchange(false)`. B: also Escape and outside press (as our Modal's `oncancel`). Proposal: A.
Q4. **Table examples.** The examples "Editable cells" (Delete) and "Editable rows" (Cancel, Escape) of the Table page move from
`modal.confirm` to Popconfirm on this branch, as decided on 2026-12-09. Proposal: yes.

P1 Default `trigger` `'click'` (all three).
P2 Focus on a press opening goes to Cancel (Popover Q5 + the alert dialog pattern); back to the trigger after closing.
P3 `icon`: `Snippet | null`; the Angular icon name is not taken.
P4 Default texts `OK` and `Cancel` (React, as Modal); no locale object now.
P5 `okType` is `ButtonType`; danger through `okButtonProps`.
P6 `classNames` and `styles`: the React parts plus `buttons`.
P7 `onPopupClick` not taken (reason above).
P8 z-index 1060 (React token, Vue measured), a token of its own.
P9 The icon is decorative (`aria-hidden`).
P10 Screen reader row `manual pending`.
Q5. **`closeWhilePending`** (asked by the maintainer after stage 3, decided 2026-12-10, "да, делай"). Measured on the React demos
the same day: "Asynchronously close" never closes on a press outside or Escape (its `open` is controlled and the demo does not
listen to the closing), "Promise" always does. Ant Design has no prop for it. Ours: `closeWhilePending`, default `true` (as React,
the Promise demo); `false` refuses the closing by a press outside, Escape, Tab out and the trigger only while OK waits; Cancel
still closes it, and so does the end of the wait. One example shows both with a switch. Additive, no Ant Design name to follow.
Also on 2026-12-10: the buttons stay small (as Ant Design; measured equal to React: 24 px, 7 px padding), the maintainer chose
to keep them.

## Решения и обоснование

- API inspired by Ant Design (MIT); the implementation is original for Svelte. The text above is paraphrased from the
  public documentation and changelogs; no code and no documentation text is copied.
