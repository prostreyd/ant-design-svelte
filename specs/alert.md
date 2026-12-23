# Alert specification

Status: **agreed** (2026-12-23), implemented. The decisions are at the end of the file.

**Source.** The source code of Ant Design (React, Vue, Angular) was **not read** for this component. The comparison uses
documentation, public traces (changelogs, issues) and black-box observation of the public demos of all three (CLAUDE.md
sections 2 and 5.3; see "Black-box observations").

| Source | Page | Checked |
|---|---|---|
| Ant Design (React) | <https://ant.design/components/alert>, docs text `components/alert/index.en-US.md` and the demo descriptions | 6.x, `master` branch, 2026-12-18 |
| Ant Design Vue | `components/alert/index.en-US.md` (docs text only) | `main` branch, 2026-12-18 |
| NG-ZORRO (Angular) | `components/alert/doc/index.en-US.md` (docs text only) | `master` branch, 2026-12-18 |

## What it is

A box in the page that tells the reader something about the state of things: success, information, a warning or an
error. Optional icon, a title and a longer description, an action (buttons), a close button. `banner` makes it a full-width
strip without border for the top of a page.

## Расхождения React / Vue / Angular

| Level | React (6) | Vue (4) | Angular | Difference | Proposal |
|---|---|---|---|---|---|
| Presence | `Alert`, `Alert.ErrorBoundary` | `Alert` | `nz-alert`, `nz-alert-marquee` | ErrorBoundary React-only, marquee Angular-only | **Core** `Alert` and `AlertErrorBoundary` (Q5); marquee not taken |
| Type | `type`: `success` / `info` / `warning` / `error`, default `info`, banner `warning` | same | `nzType`, same | — | **Core** |
| Title | `title` (6.x); `message` deprecated | `message` (string or slot) | `nzMessage` (string or template) | name: React renamed `message` to `title` | **Core**, React name `title` |
| Description | `description` | `description` | `nzDescription` | — | **Core** |
| Icon | `showIcon` (banner default `true`), `icon` | `showIcon`, `icon` | `nzShowIcon`, `nzIcon`, `nzIconType` (name string) | `nzIconType` Angular-only | **Core** `showIcon`, `icon`; `nzIconType` not taken |
| Banner | `banner` | `banner` | `nzBanner` | — | **Core** |
| Action | `action` (node) | `action` slot (4.0) | `nzAction` (string or template) | — | **Core** |
| Close: show | `closable: boolean \| { closeIcon, disabled, onClose, afterClose, aria-* }` | `closable: boolean` | `nzCloseable` | object form React-only | **Core** boolean; object Q1 |
| Close: icon or text | `closable.closeIcon`; `closeIcon` and `closeText` deprecated | `closeIcon` slot, `closeText` (string or slot) | `nzCloseText` | React folded both into `closable.closeIcon` | `closable.closeIcon`, snippet or text (Q1, Q3) |
| Close: callbacks | `closable.onClose`, `closable.afterClose`; `onClose`, `afterClose` deprecated | `close` event, `afterClose` prop | `nzOnClose` | React moved them into the object in 6.0 | Q1 |
| Close: disabled | `closable.disabled` (fixed in 6.6.6, #59432) | none | none | React-only | **Cheap React addition** |
| `variant` | `outlined` / `filled` (6.4) | none | none | React-only | **Cheap React addition** |
| `classNames`, `styles` | parts `root`, `icon`, `section`, `title`, `description`, `actions`, `close`; object or function | none | none | React-only | **Cheap React addition**, object form (as our other components) |
| Global config | ConfigProvider: `closeIcon`, `successIcon`, `infoIcon`, `warningIcon`, `errorIcon`, `variant` | none | `nzCloseable`, `nzShowIcon` | | **Taken now** (maintainer, 2026-12-23), see "Global settings" |
| Loop text | demo with third-party packages (not an Alert prop) | none | `nz-alert-marquee` (21.2) | | **Not taken** (Angular-only; moving text needs a pause, WCAG 2.2.2) |
| a11y: role | `role="alert"` on every Alert, every type (observed) | `role="alert"` on every Alert (observed) | no role (observed) | | Q2 |
| a11y: icon | `role="img"` named by the file name ("check-circle", observed) | same (observed) | same (observed) | the name is not the type | decorative (Q2) |
| a11y: close | `<button>` without its own name, named "close" by the icon (observed; #60104, 2026-12-14, adds a localized name, not yet on the site); focus ring since 6.3.7 (#57695) | `<button>`, named "close" by the icon (observed) | `<button>`, named "close" by the icon or by the close text (observed) | | `<button>` named `Close` (Q1) |
| a11y: focus after close | goes to `body` (observed) | `body` (observed) | `body` (observed) | | not moved (A10) |
| Tokens | `containerBorderRadius` (6.7, replaced `borderRadius` of 6.6), `defaultPadding`, `withDescriptionIconSize`, `withDescriptionPadding`; global status colors, `colorIcon`, `fontSizeIcon`, `fontSizeLG` | | | | `--ads-alert-*` (see Tokens) |

## Value forms per prop (rule 5.2, item 4)

| Prop | React | Vue | Angular | Ours | Narrowing |
|---|---|---|---|---|---|
| `type` | 4 strings | same | same | same | none |
| `title` | node (`0` drawn, #59117) | string / slot | string / template | `string \| number \| Snippet` | none |
| `description` | node | string / slot | string / template | `string \| number \| Snippet` | none |
| `action` | node | slot | string / template | `string \| number \| Snippet` | none |
| `icon` | node | vnode / slot | string / template; `nzIconType` string name | `string \| number \| Snippet` | a string is drawn as text; the name of an icon is not looked up (Angular-only) |
| `showIcon`, `banner` | `boolean` | same | same | same | none |
| `closable` | `boolean \| { closeIcon, disabled, onClose, afterClose, aria-* }` | `boolean` | `boolean` | `boolean \| { closeIcon, disabled, 'aria-label' }` | callbacks outside (Q1); only `aria-label` of the aria attributes (as Tag, Modal, Drawer) |
| `closable.closeIcon` | node | `closeIcon` slot; `closeText` string / slot | `nzCloseText` string / template | `string \| number \| Snippet` | none (Q3) |
| `variant` | `'outlined' \| 'filled'` | — | — | same | none |
| `classNames`, `styles` | object or function | — | — | object | function form not taken (as our other components) |

## Deprecation check (rule 5.3)

- `message` → `title` (6.x). Not taken; `title` is.
- `onClose` → `closable.onClose`, `afterClose` → `closable.afterClose` (6.0, #54735). See Q1.
- `closeIcon`, `closeText` → `closable.closeIcon`. Not taken as props of their own; `closable.closeIcon` is.
- Global `closeIcon` is a ConfigProvider-only entry, not deprecated: taken in the `alert` key.
- `Alert.ErrorBoundary`: `message` → `title`. Our `AlertErrorBoundary` has `title`.
- Component token `borderRadius` (6.6.0) → `containerBorderRadius` (6.7.0): our token is `--ads-alert-radius`.

## API

| Prop | Type | Default | Notes |
|---|---|---|---|
| `type` | `'success' \| 'info' \| 'warning' \| 'error'` | `'info'`, with `banner` `'warning'` | |
| `title` | `string \| number \| Snippet` | — | |
| `description` | `string \| number \| Snippet` | — | switches to the large layout |
| `showIcon` | `boolean` | `false`, with `banner` `true` | |
| `icon` | `string \| number \| Snippet` | the filled mark of the type | drawn only with `showIcon` |
| `action` | `string \| number \| Snippet` | — | the `actions` part, before the close button |
| `banner` | `boolean` | `false` | no border, no radius |
| `variant` | `'outlined' \| 'filled'` | `'outlined'` | `filled` hides the border |
| `closable` | `boolean \| AlertClosable` | `false` | `AlertClosable = { closeIcon?: string \| number \| Snippet; disabled?: boolean; 'aria-label'?: string }` (Q1) |
| `onclose` | `(event: MouseEvent) => void` | — | Q1; `event.preventDefault()` keeps the alert |
| `onafterclose` | `() => void` | — | Q1; after the leave animation, when the alert is gone |
| `labels` | `Partial<Record<AlertType, string>>` | the language of the provider, else English | the hidden type word (Q2); `''` removes it |
| `class`, `style`, `classNames`, `styles` | | | parts `root`, `icon`, `section`, `title`, `description`, `actions`, `close` |
| rest | HTML attributes of the root | | a `role` given by the owner wins (Q2) |

Exported types: `AlertProps`, `AlertType`, `AlertVariant`, `AlertClosable`, `AlertContent`, `AlertLabels`,
`AlertSemanticName`, `AlertClassNames`, `AlertStyles`, `AlertGlobalConfig`, `AlertErrorBoundaryProps`.

### AlertErrorBoundary

| Prop | Type | Default | Notes |
|---|---|---|---|
| `title` | `string \| number \| Snippet` | the message of the error | |
| `description` | `string \| number \| Snippet` | the stack of the error outside production, nothing in production | React shows the stack always; how ours is drawn: E3 |
| `onerror` | `(error: unknown, reset: () => void) => void` | — | ours: the hook of `<svelte:boundary>`; not in the React API table |
| `children` | `Snippet` | — | the content that is watched |

## Global settings (ConfigProvider, rule 5.6)

- **Key `alert`:** `class`, `style`, `classNames`, `styles`, `variant`, `closable`, `closeIcon`, `successIcon`,
  `infoIcon`, `warningIcon`, `errorIcon` (the set React marks "Global Config"). The own prop wins: `variant` over the
  global one, `icon` over the icon of the type, `closable.closeIcon` over the global `closeIcon`.
- `closeIcon` and the four type icons exist only in the key; they change the look and never show a cross or an icon by
  themselves (`closable` and `showIcon` do). The icons take `string | number | Snippet`.
- `closable` in the key takes no callbacks (React #59100).
- **Texts:** a section `alert` (`info`, `success`, `warning`, `error`, `close`) in the languages `en`, `ru`, `zh-cn`;
  `labels` and `closable['aria-label']` win.
- **Not taken:** `componentSize` and `componentDisabled` (an alert has neither), the provider's top-level `variant` (it
  is for fields, C8a; the look of alerts is `alert.variant`), `container` (nothing is moved to `body`).

## Behavior

Each item will have a test; the names of the tests start with the number.

- **A1.** A `div.ads-alert.ads-alert-{type}` with the parts in this order: icon, section (title, description), actions,
  close. A flex row, `8px 12px` padding, 1 px border and background of the type, radius 8 px, text 14/22 px in the text
  color, long words break (`overflow-wrap`). It fills the width of its container.
- **A2.** `type` sets the background, the border and the icon color. A wrong value throws outside production and is
  `info` in production (`warning` with `banner`).
- **A3.** `showIcon` draws the filled mark of the type (`CheckCircleFilled`, `InfoCircleFilled`, `ExclamationCircleFilled`,
  `CloseCircleFilled`, as observed), 14 px, 8 px before the text; `icon` replaces it. Without `showIcon` no icon, also with
  `icon` (as the three references).
- **A4.** `description` switches to the large layout: padding `20px 24px`, the icon 24 px with a 12 px gap, the title
  16 px with 8 px below it, the description 14/22; icon, actions and close stand at the top.
- **A5.** Without a description: icon, title, actions and close share the baseline of the first line, also when the title
  wraps (Q4): on a phone the cross stays in the corner.
- **A6.** `action` stands after the section with an 8 px gap, before the close button; it may hold several buttons.
  The part takes at most half of the width and its buttons wrap; so does a long text in `icon` or `closable.closeIcon`.
- **A7.** `banner`: no border and no radius; `showIcon` and `type` default to `true` and `warning` (an explicit value wins).
- **A8.** `variant="filled"`: the border is transparent (the box keeps its size); a wrong value throws outside production
  and is `outlined` in production.
- **A9.** `closable` (or an object) draws the close button after everything else: a `<button type="button">`, the 12 px
  cross (`CloseOutlined`) in the icon color, darker on hover, a focus ring on keyboard focus; its press area is 24 × 24 px
  (inside the padding, the cross does not move). `closable.closeIcon` replaces the cross; a string or a number is drawn as text; `disabled`
  shows it and makes it do nothing (also for a click sent by a script, React #59432).
- **A10.** A press calls `onclose` once with the event; unless `event.preventDefault()` was called, the alert plays its
  leave animation (height, vertical padding and opacity to 0 in `--ads-motion-duration-slow`, as observed), is removed,
  then `onafterclose` is called once. With `prefers-reduced-motion` it is removed at once. Focus is not moved (as Tag
  T7): the owner who knows where it belongs moves it in `onafterclose`. A press during the leave does nothing.
- **A11.** A title or description of `0` is drawn (React #59117). Empty `title` and no description: the section stays
  (the hidden type word is in it), no empty title part is drawn.
- **A12.** `classNames` and `styles` address the seven parts; `class` and `style` go to the root, `styles.root` after
  `style`.
- **A13.** Changing any prop updates the alert in place (type, texts, icon, closable, banner, variant).
- **A14.** The settings of a ConfigProvider apply as in "Global settings", also when they change or are removed.

### AlertErrorBoundary

- **E1.** Content that throws while it is drawn or updated is replaced by `<Alert type="error">`; the rest of the page
  stays, and the settings of a ConfigProvider reach that alert. Event handlers, timers and promises are not caught: that
  is how `<svelte:boundary>` works, and React's boundary too.
- **E2.** The default title is the message of the error, or the thrown value as text; an own `title` wins.
- **E3.** The default description is the stack outside production and nothing in production: a visitor has no use for it
  and it shows the inside of the application. An own `description` wins. How the stack is drawn:
  - one line per call, not wrapped (as in React's demo, observed 2026-12-23); the box scrolls sideways, and after 12
    lines down as well (React's grows with the stack, 1420 px in its demo); in a flex row it does not push the alert out;
  - the message is left out where the title says it already; under an own title it is the first line, also in Firefox and
    Safari, whose stacks do not hold it;
  - it is not a `<pre>`, so the styles a page has for its code blocks do not reach it; it reads from the left in RTL;
  - `role="group"` named "Stack trace" with `tabindex="0"`: a box that scrolls has to be reachable from the keyboard
    (WCAG 2.1.1). The name is English only, because only a developer meets it.
- **E4.** `onerror(error, reset)` is called once per failure; `reset()` draws the content again.
- **E5.** On the server the boundary draws the content; a failure there is thrown out of `render`, unless the application
  gives Svelte's `transformError` to `render`.
- **E6.** The alert has the icon of an error, in production too: a single line of text on a pale background hardly looks
  like a failure. React shows none. `errorIcon` of a ConfigProvider replaces it.

## A11y (Q2)

The pattern is a status message (WCAG 2.2 success criterion 4.1.3) with the `alert` and `status` roles of WAI-ARIA 1.2;
there is no APG pattern for a box like this other than "Alert".

- **Role (as Message D3 and Notification):** `error` and `warning` have `role="alert"` (assertive), `success`
  and `info` have `role="status"` (polite). A `role` given by the owner wins (for example `role="note"` for a static
  remark that should not be a live region). A live region present at page load is not announced; one inserted later is.
- **Type word:** a visually hidden word before the title ("Error: " … ) from `labels` (English by default), so the type
  is not only a color and a shape (WCAG 1.4.1); `''` removes it.
- **Icon:** decorative (`aria-hidden`), the type is said by the word. React, Vue and Angular expose it as an image named
  after its file ("check-circle", observed).
- **Close button:** a real `<button>` named `Close` (or `closable['aria-label']`); Tab reaches it, Enter and Space press
  it. When `closeIcon` is a string or a number, that text is the name (WCAG 2.5.3), unless `'aria-label'` is given; a word
  inside a snippet has to be repeated in `'aria-label'`, the page says so.
- **Never takes focus** when it appears; only the close button and the owner's action are focusable.
- **Target size:** the cross is 12 px; its press area is 24 × 24 px (WCAG 2.5.8 without the spacing exception).
- **Forced colors:** the box keeps a visible border (also `filled` and `banner`), the icon and the cross in `CanvasText`.
- **Contrast:** the text color on the four light backgrounds reaches 4.5:1. The icon colors of the light theme are Ant
  Design's and do not all reach 3:1 on their background (warning about 1.8:1); `tokens-accessible.css` darkens success
  (`#389e0d`), warning (`#ad6800`), error (`#f5222d`) and the cross; the dark theme keeps the ratios.

## Tokens

| Token | Light | Dark | Notes |
|---|---|---|---|
| `--ads-alert-padding` | `8px 12px` | — | `defaultPadding` |
| `--ads-alert-with-description-padding` | `20px 24px` | — | `withDescriptionPadding` |
| `--ads-alert-radius` | `8px` | — | `containerBorderRadius` |
| `--ads-alert-text-color` | text color | text color | |
| `--ads-alert-icon-size` | `14px` | — | |
| `--ads-alert-icon-gap` | `8px` | — | |
| `--ads-alert-with-description-icon-size` | `24px` | — | `withDescriptionIconSize` |
| `--ads-alert-with-description-icon-gap` | `12px` | — | |
| `--ads-alert-title-size` | `16px` | — | with a description |
| `--ads-alert-title-gap` | `8px` | — | below the title, with a description |
| `--ads-alert-actions-gap` | `8px` | — | before the actions and before the close button |
| `--ads-alert-close-size` | `12px` | — | |
| `--ads-alert-close-color`, `-hover` | `rgba(0,0,0,.45)`, `rgba(0,0,0,.88)` | dark values | |
| `--ads-alert-{type}-bg`, `-border`, `-icon` | `#f6ffed` `#b7eb8f` `#52c41a`; `#e6f4ff` `#91caff` `#1677ff`; `#fffbe6` `#ffe58f` `#faad14`; `#fff2f0` `#ffccc7` `#ff4d4f` | the dark values of Ant Design (as Tag) | success; info; warning; error |

The light values are the observed ones.

## Dependencies

- **Whole (public components):** **Icon** (`CheckCircleFilled`, `InfoCircleFilled`, `ExclamationCircleFilled`,
  `CloseCircleFilled`, `CloseOutlined` from `src/lib/Icon/icons/`). Planned in `ai/dependencies.md` (the row of
  `@ant-design/icons-svg`) and `specs/icon.md`: a component that needs an icon identical to Ant Design's takes it from the
  public family, not from the private `internal/icons/`. The entry in `DEPENDENCIES` of
  `scripts/check-architecture.mjs` is approved (Q7).
- **Part or primitive (`internal/`):** `semantic.ts` (classNames / styles), `env.ts` (`isProduction`), `anim`
  (`motionAllowed` and `motionTiming` for the leave animation), `config` (`merge.ts`, `look.ts`, `locale.ts`). All exist in `origin/main`.
- **Shared state:** none.
- Not a dependency: the buttons of the site examples (`Button`) are the owner's content in `action`.

## Scope v1.0 (section 5.4)

- **Core:** `type`, `title`, `description`, `showIcon`, `icon`, `banner`, `action`, `closable` (boolean), close callbacks
  (Q1).
- **Cheap React additions (≤ 1 day together):** `closable` object (`closeIcon`, `disabled`, `'aria-label'`), `variant`,
  `classNames` / `styles`.
- **Global settings:** the `alert` key and texts of ConfigProvider (maintainer, 2026-12-23).
- **React-only, taken:** `AlertErrorBoundary` (Q5, maintainer, 2026-12-23).
- **Not taken (Vue/Angular-only):** `nzIconType` (an icon by its name: our icons are components), `nz-alert-marquee`
  (moving text; WCAG 2.2.2 asks for a pause). Focus is not moved after closing, as in all three references (A10).
- **Not taken (React-only):** function form of `classNames` / `styles`; deprecated `message`, `closeIcon`, `closeText`,
  `onClose`, `afterClose` (see Q1).

## Black-box observations

The public demos, Chromium under Playwright, 1440 px, light theme, 2026-12-18.

React (6.x, ant.design):

- Root `div role="alert"` for every type, also a banner; children in order `span.icon`, `div.section` (`div.title`,
  `div.description`), `div.actions`, `button.close-icon`.
- No description: `display: flex`, `align-items: center`, padding `8px 12px`, border 1 px of the type, radius 8 px,
  14/22 px text `rgba(0,0,0,.88)`, `overflow-wrap: break-word`; 40 px high with one line. Icon 14 px, margin end 8 px.
- Description: padding `20px 24px`, items at the top, icon 24 px with margin end 12 px, title 16 px (line 25.14 px)
  with 8 px below, description 14/22.
- Colors: success `#f6ffed` / `#b7eb8f` / icon `#52c41a`; info `#e6f4ff` / `#91caff` / `#1677ff`; warning `#fffbe6` /
  `#ffe58f` / `#faad14`; error `#fff2f0` / `#ffccc7` / `#ff4d4f`. Icons are the filled drawings for every type, with and
  without description (matched against `@ant-design/icons-svg`).
- `filled`: the border is `1px solid transparent`, same background. Banner: no border, no radius, no margin.
- Actions: margin start 8 px. Close: `<button type="button">` without a name of its own, 12 px cross, margin start 8 px,
  `rgba(0,0,0,.45)`, hover `rgba(0,0,0,.88)`, keyboard focus `3px solid #91caff` with 1 px offset; press area 12 × 12.5 px.
- Closing: classes of a leave motion; height, vertical padding and opacity go to 0 in about 300 ms (ease), then the node is
  removed. Focus after closing by Enter: `body`.
- A wrapped title without a description (the "Custom title alignment" demo, which sets `styles` on purpose): its text says
  the default is the group centered vertically, and first-line alignment is left to `styles`.

Vue (antdv.com): `div role="alert"` on all 38 alerts; icon and close as React; focus after closing: `body`.
Angular (ng.ant.design): no role on any of 27 alerts; close text drawn in `span.ant-alert-close-text`; focus after closing:
`body`.

## Quality matrix

| Row | Status | Where |
|---|---|---|
| WAI-ARIA | test | `tests/Alert.test.ts` (roles by type, owner role, hidden type word, decorative icon, close button name, axe), against WAI-ARIA 1.2 `alert` and `status` and WCAG 4.1.3, 1.4.1, 2.5.8 |
| Forced colors | test | `e2e/forced-colors.spec.ts` (Forced colors: Alert) |
| IME | n/a | the alert takes no text input |
| Touch | test | `e2e/alert.spec.ts` (Alert: touch): a tap on the close button closes it, its 24 px press area |
| Browsers | test | `e2e/alert.spec.ts` (Chromium, Firefox, WebKit) |
| Browser floor | test | `npm run test:floor` |
| Screen reader | manual pending | a status or an alert and a close button speak (Q6); no Orca test before 1.0 (rule 9.2) |

## Решения для владельца

- **Q1. Decided: A** (2026-12-23). `onclose(event)` (cancellable with `preventDefault`) and `onafterclose()` are props;
  `closable: boolean | { closeIcon, disabled, 'aria-label' }`, the shape of Tag, Modal and Drawer.
- **Q2. Decided: A** (2026-12-23). As Message and Notification: `alert` for error and warning, `status` for success and
  info, a hidden type word from `labels`, a decorative icon; the owner's `role` wins.
- **Q3. Decided: B** (2026-12-23). `icon` and `closable.closeIcon` take a string or a number as well as a snippet.
- **Q4. Decided: B** (2026-12-23). With a wrapped title and no description, icon, actions and close stand at the first
  line; React centers them on the whole block.
- **Q5. Decided: B** (2026-12-23). `AlertErrorBoundary` is made now, with `onerror` and without the stack in production.
  Decided after a comparison with React's demo (2026-12-23): the drawing of the stack in E3 and the icon of E6.
- **Q6. Decided** (2026-12-23). The `Screen reader` row is `manual pending`.
- **Q7. Decided: yes** (2026-12-23). The edge Alert → Icon goes into `DEPENDENCIES`.
- **Global settings. Decided: in this release** (2026-12-23).

## Список тестов

- `tests/Alert.test.ts` (with `tests/fixtures/AlertBoundaryHarness.svelte`): A1–A14, E1–E4, E6, roles, type word, axe.
- `tests/AlertServer.test.ts`: server render and E5.
- `tests/commonProps.test.ts`: Alert in its table.
- `tests/ConfigProviderCoverage.test.ts`, `ConfigProviderKeys.test.ts`, `ConfigProviderLocale.test.ts`: rows for A14.
- `tests/docs/alert-page.test.ts`: the tables of the page against the sources, the examples.
- `e2e/alert.spec.ts` (`e2e/fixtures/AlertLab.svelte`, three engines): geometry of A1, A4, A5 (one line and a wrapped title,
  Q4), A6, A7, A9 (sizes, press area, focus ring, hover), A10 (frames of the leave, the neighbours slide up, reduced motion),
  RTL, touch; the stack of E3 (foreign styles, one line per call, 12 lines, the keyboard, RTL).
- `e2e/forced-colors.spec.ts`: Alert.
