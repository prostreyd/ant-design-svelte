# Drawer specification

Status: **implemented 2026-12-02 on `feat/drawer` (decisions D1 to D5 answered, tests, the page on the site and the Orca test done); nothing is committed yet.** The maintainer answered D1 **A**, D2 **as in React** (`resizable` is in v1.0), D3 first **as React and Vue** (every Drawer draws its own mask), then, after the maintainer saw the nested Drawers on the page and found the page darker, **changed to A: one dimming for any stack of layers (2026-12-02)**, D4 **as in React** (focus goes to the container, not to the close button), D5 **Orca needed**; P1 to P22 were not objected to and stand as written (with the changes marked "after the answers"). The Drawer is built on the
shared parts that are already in `main` (`internal/portal`, `internal/anim`, `internal/overlay`, `internal/icons`), so step 0 of the workflow found nothing missing.

**Source.** The source code of Ant Design (React, Vue, Angular) was **not read** for this component. The comparison uses the documentation, the changelogs, the trackers
and the black-box observation of the public demos (CLAUDE.md sections 2, 5.3 and 9.2). There is no section "Исходник, консультации" because nothing was consulted.

| Source | Page | Version / date checked |
|---|---|---|
| Ant Design (React) | `components/drawer/index.en-US.md` in the repository (docs text only), and the public demos on <https://ant.design/components/drawer> | docs of 6.x; demos 2026-12-02 |
| Ant Design Vue | `components/drawer/index.en-US.md` in the repository (docs text only; standing permission), the demos on <https://antdv.com/components/drawer> | `main`, 2026-12-02 |
| NG-ZORRO (Angular) | `components/drawer/doc/index.en-US.md` (docs text only), the demos on <https://ng.ant.design/components/drawer/en> | `master`, 2026-12-02 |
| Changelogs | React `CHANGELOG.en-US.md` (the 6.x line: 24 lines mention Drawer), Vue `next/CHANGELOG.en-US.md` (7), Angular `CHANGELOG.md` (44) | 2026-12-02 |
| Trackers | GitHub search of the three repositories (titles and counts; the text of four issues with code removed) | 2026-12-02 |
| Black-box | the demos of the three libraries, Chromium under Playwright, 1280 x 800 (results below) | 2026-12-02 |
| WAI-ARIA Authoring Practices | the pattern "Dialog (Modal)" | to be re-read at stage 4 |

## What it is

A **Drawer** is a panel that slides in from one edge of the screen over the page. It holds a form, a list of details, a set of actions: a task that is too heavy for a
Popover and that the user should do without leaving the page. It is written into the markup (`<Drawer bind:open>`, the content is yours). It has a header (title, extra
actions, a close button), a body that scrolls, an optional footer, and a dimmed mask. It is **not** a Modal (a centered dialog that asks for an answer: `specs/modal.md`), not a
Popover and not a Sider of a Layout (a part of the page). Its mechanism (the layer in the body, the leave animation, the scroll lock, the page behind it, focus) is the shared
parts `internal/portal`, `internal/anim/leave` and `internal/overlay` (`specs/overlay.md`); the Modal is their first user and the Drawer is the second.

All three libraries have it with the same shape (`placement`, `size`, `mask`, `closable`, `title`, `extra`, `footer`, `keyboard`, `open`). Only React has an API that differs much
(`resizable`, `loading`, `drawerRender`, `focusable`); only Angular has a service that opens a Drawer from code.

## Parts and elements

```
<div class="ads-drawer-root" data-state data-placement>      root: the fixed layer in the container (absolute with container={false}), z-index 1000, pointer-events: none
  <div class="ads-drawer-mask">                              mask: the dimmed backdrop, the only part that takes the pointer outside the panel
  <div class="ads-drawer-wrapper">                           wrapper: the box that slides (sides, size, transform, shadow)
    <div class="ads-drawer-section" role="dialog">           section: the panel: role, aria-modal, aria-labelledby, tabindex="-1"
      <div class="ads-drawer-header">                        header: only when there is a title, an extra or a close button
        <div class="ads-drawer-header-title">                  the row of the close button (start) and the title
          <button class="ads-drawer-close">                    close: 24 px
          <div class="ads-drawer-title" id>                    title
        <div class="ads-drawer-extra">                       extra: the actions at the end of the header
      <div class="ads-drawer-body">                          body: the content, scrolls
      <div class="ads-drawer-footer">                        footer: only when `footer` is given
      <div class="ads-drawer-dragger" role="separator">       dragger: only with `resizable`, on the inner edge (D2, R16)
```

The eleven names (`root`, `mask`, `wrapper`, `section`, `header`, `title`, `close`, `extra`, `body`, `footer`, `dragger`) are the semantic parts that `classNames` and `styles` address. React's names for
them are not verified (its list is a demo, not text); these are ours. The `dragger` is the resize strip (D2): a child of the `section`, drawn only with `resizable`, on the inner edge.

## What the three libraries do (black-box, Chromium, 1280 x 800, 2026-12-02)

The first demo of each page ("Basic", a button "Open"). The first `.ant-drawer` on the React page is an always-open block of the "Semantic DOM" section, not a real Drawer: measurements were taken on the fixed one.

| | React (ant.design) | Vue (antdv.com) | Angular (ng.ant.design) |
|---|---|---|---|
| Structure | root fixed 1280 x 800, `z-index: 1000`, `pointer-events: none`, `tabindex="-1"`; mask; wrapper; the panel `section` has `role="dialog"`, `aria-modal="true"`, `aria-labelledby` to the title | the same root, mask, wrapper, content; **no** role, `aria-modal` or label anywhere | the same, in the CDK overlay container; **no** role, `aria-modal` or label |
| Focus on open | the **root** (an element with no role: nothing is announced), not the close button | the root | **not moved** (the page keeps it) |
| Tab | close button, then one stop on the page `body`, then the close button again (a sentinel) | close button, then **out into the page** behind (no trap) | out into the page (no trap) |
| Page behind | not `inert`, not `aria-hidden` | two body-level elements already carried `aria-hidden="true"` before opening (not the Drawer's) | not hidden |
| Scroll | locked (`overflow: hidden` on the body, scrollbar 10 px gone, wheel does nothing) | locked | locked (`overflow` set on `html`) |
| Escape | closes; focus returns to the opener | closes **only while focus is inside**: after Tab left it, Escape did nothing | closes; focus returns to the opener |
| Mask | `rgba(0,0,0,.45)`, no blur; a press on it closes | the same colour; a press closes | the same colour |
| Motion | the panel `transform` from its own size to 0, 0.3 s `ease`; the mask `opacity` 0.3 s `ease`; the same reversed on leave | wrapper transition 0.3 s `ease` | wrapper transition 0.3 s `ease` |
| Close button | at the **start** of the header, `aria-label` (the demo's), 24 x 24, the icon inside is `role="img" aria-label="close"` (not hidden) | the same, `aria-label="Close"` | the same, `aria-label="Close"` |

**Geometry of the React panel** (desktop): `right` 378 wide and the full height, `top` and `bottom` the full width and 378 high; `size` large 736, a number is px, a string is any CSS length (`500px`, `50%` measured 640 of 1280, `20vw` 256).
Header `padding: 16px 24px`, `border-bottom: 1px solid rgba(5,5,5,.06)`, 57 high with a title (16/24, weight 600, `rgba(0,0,0,.88)`), 65 high with an `extra` of 32 px buttons; the close button 24 x 24, radius 4, icon 16, colour
`rgba(0,0,0,.45)`, hover `rgba(0,0,0,.88)` on `rgba(0,0,0,.06)`, 8 px before the title; `extra` at the end; body `padding: 24px`, `overflow: auto`, grows; footer (seen 39 px high with one line of text, so `padding: 8px 16px` and a top border).
The panel is white, the text 14/22 `rgba(0,0,0,.88)`, no radius. Shadow of `right`: `-6px 0 16px 0 rgba(0,0,0,.08), -3px 0 6px -4px rgba(0,0,0,.12), -9px 0 28px 8px rgba(0,0,0,.05)`; the other three sides flip the offsets (the same three layers).
`closable={{ placement: 'end' }}` puts the close button at the end of the header (class `-close-end`, 24 px from the edge).

**Variants measured in React.**

- **No mask** ("No mask" demo): there is no mask element, the root still has `pointer-events: none`, so a press on the page behind **reaches the page**; the body is **not locked** (the scrollbar stays); focus still moves to the root and Escape still closes. Vue and Angular have no demo without a mask, so it was not measured there; Angular's changelog has the same intent (5438, "don't prevent events when nzMask is false").
- **Nested** ("Multi-level drawer"): when the second Drawer opens, the first moves by `-180px` (`push.distance`, default 180) along its own axis; **both masks are drawn** (two `rgba(0,0,0,.45)`: the page gets darker); Escape closes the upper one only and focus goes back to the button in the lower one. **Vue measured the same** (first Drawer at `-180px`, two masks, Escape closes the upper one). **Angular, measured 2026-12-02** (the demo "Multi-level drawer": the plus tag of the first panel opens the second): both panels carry a mask of `rgba(0,0,0,.45)`, so the page darkens twice there too, and the first panel moved by 180 px (`left` 960 to 780, no `transform`). Its docs have no `push` prop, only `nzOffsetX`, so the demo most likely sets the shift itself (not checked). Nothing in the three libraries dims a stack once.
- **Render in current dom** (`getContainer={false}`): the root is `position: absolute` and takes the size of its container (337 x 198 in the demo); the mask covers only the container; the body is **not locked**; a press outside the container reaches the page and Tab leaves the Drawer; `aria-modal` stays `true`; Escape closes while focus is inside. **Vue measured the same** (`position: absolute` in its container, the body not locked, a press outside reaches the page). Angular has no equivalent (the CDK overlay only).
- **Resizable** (6.0): a 4 px strip on the inner edge (`cursor: col-resize`, `row-resize` for top and bottom), no role, no `tabindex`: **no keyboard**; dragging works and writes `width: Npx` on the wrapper; the strip turns the primary colour (`rgb(22,119,255)`) from the hover to the end of the drag; the transition is off during the drag; a plain click on it does nothing; **the dragged size is kept after a close and a reopen**; with no `maxSize` a drag reached 1277 of 1280 px and shrank the panel to **7 px** (no minimum). Vue and Angular have no resizing.

## Public record (changelogs and trackers)

Turned into requirements below (rule 9.2: only public traces).

| Trace | What it says | Where it goes |
|---|---|---|
| React 6.7, PR 59882 | a Drawer waited for a timeout after its closing animation ended | R2: hidden at the end of the leave animation, nothing waited for |
| React 59118, 59517, 59437 | numeric `0` content was not shown in List, Divider and Drawer | R4, R5: `0` is shown |
| React 59089 | the header actions did not render when only `extra` was given | R4: the header exists with an extra alone |
| React 58853 | the close button stayed interactive with `closable.disabled` | R3: a disabled button |
| React 59233 | a press on the mask misbehaved when the same `mask` object was reused | R3: option objects are read each time and never changed |
| React 6.2.0, 56463, 57314 | `focusable` (a trap inside the container, focus back after close) | R9 |
| React 6.3, 56739 | `ConfigProvider` default for `maskClosable` | deferred with `ConfigProvider` (v1.1) |
| React 6.3, 56781; 6.0 (54707) | the mask blur was added, then turned off by default because it was slow | `mask.blur` reserved |
| React 55816 | the close button is a semantic part | `close` part |
| React 56693 | the resize strip was on the wrong side in right-to-left | notes for `resizable` (D2) |
| Tracker (React) 55682, closed | the Drawer had no accessible name (axe `aria-dialog-name`) | R9, A11y: named by its title; a development warning without a name |
| Tracker (React) 56782, closed | with a mask, a Dropdown that holds an input, opened inside the Drawer, showed focus on the input but took no typing | R9: a popup opened from inside the Drawer takes focus and typing (a browser test with a Select that has a search) |
| Tracker (React) 42779, 43327 (open) | the scroll lock did not work with `getContainer` set; the page scrolled under a Modal or Drawer | R10: the lock is on the page for any layer in a container; only `container={false}` is local, on purpose (D1) |
| Tracker (React) 21382, 18781, closed | a nested Drawer pushed the first one: wanted off, and not for another side | R7: `push={false}`; the parent moves only for a child of the same side |
| Tracker (React) 29892, closed | Escape closed every dialog, not the top one | R9: Escape goes to the topmost layer |
| Changelog (Vue) 5096 | the page could not scroll again when a Modal and a Drawer were mixed | R10: one lock counted for both (a test with a Modal over a Drawer, closed in either order) |
| Changelog (Vue) 3148 | the Drawer took no focus and could not be closed with Escape | R9: focus moves in |
| Changelog (Angular) 8893, 3203 | the previous focus was kept and could be stale; a trap failed when the Drawer was open at the start | R9: focus goes back only to an element still in the page; R14: open at mount |
| Changelog (Angular) 8804 | a popup inside a scrolled Drawer did not scroll with it | R9: a Select inside a scrolling Drawer (a browser test) |
| Changelog (Angular) 4609, 4423, 2334 | a change of placement animated badly; content overflowed with top and bottom; a percent unit broke the style | R6: a change of `placement` while open does not animate; top and bottom scroll the body; `size` in `%` |

## Differences React / Vue / Angular (CLAUDE.md section 5.2)

| Level | React 6.x | Vue | Angular | Ours |
|---|---|---|---|---|
| Presence | `Drawer` (and an internal `PurePanel`) | `Drawer` | `nz-drawer` and `NzDrawerService.create` returning `NzDrawerRef` | `Drawer`; **no service** (D6 below: not taken) |
| Open state | `open`, controlled: the parent closes it on `onClose` | `v-model:open`, `close` event | `[(nzVisible)]`, `nzOnClose` | `bind:open`, `onclose` then it closes unless prevented (P1) |
| Side and size | `placement`; `size: 'default' \| 'large' \| number \| string` (`width`, `height` deprecated) | `placement`; `size: 'default' \| 'large'`, `width`, `height` | `nzPlacement`; `nzSize`, `nzWidth`, `nzHeight`, `nzOffsetX`, `nzOffsetY` | `placement`, `size` (React's) |
| Header | `title`, `extra`, `closable: boolean \| { closeIcon, disabled, placement }` | `title`, `extra`, `closable`, `closeIcon` | `nzTitle`, `nzExtra`, `nzClosable`, `nzCloseIcon` | `title`, `extra`, `closable`, `closeIcon` |
| Footer | `footer` | `footer` | `nzFooter` and a `nzDrawerFooter` template directive | `footer` |
| Mask | `mask: boolean \| { enabled, blur, closable }`, `maskClosable` deprecated | `mask`, `maskClosable` | `nzMask`, `nzMaskClosable` | `mask: boolean \| { enabled, closable }` (`blur` reserved) |
| Keyboard | `keyboard` | `keyboard` | `nzKeyboard` | `keyboard` |
| Nested | `push: boolean \| { distance }` (default 180) | `push` | none | `push` |
| Lifecycle | `destroyOnHidden` (`destroyOnClose` deprecated), `forceRender`, `afterOpenChange`, `loading` (Skeleton) | `destroyOnClose`, `forceRender`, `afterOpenChange` | `afterOpen`, `afterClose` of the ref | `destroyOnHidden`, `forceRender`, `onafteropenchange` |
| Container | `getContainer`: element, function, selector, `false` | `getContainer`: element, function, selector | none (CDK overlay) | `container`: element, function, selector, `false` |
| Focus | `focusable: { trap, focusTriggerAfterClose }` | `autofocus` | none | `focusable: { trap, focusTriggerAfterClose }` |
| Resize | `resizable: boolean \| { onResizeStart, onResize, onResizeEnd }`, `maxSize` | none | none | `resizable` as React (callbacks lowercase), `maxSize`, and `minSize` (D2, R16) |
| Customization | `className`, `style`, `rootStyle`, `classNames`, `styles`, `drawerRender` | `class`, `style`, `rootClassName`, `rootStyle`, `bodyStyle`, `headerStyle`, `footerStyle`, `maskStyle`, `contentWrapperStyle` | `nzWrapClassName`, `nzBodyStyle`, `nzMaskStyle` | `class`, `style`, `rootClassName`, `rootStyle`, `classNames`, `styles`, `drawerRender` |
| Global config | many props through `ConfigProvider` | none | `nz-config` for a few | v1.1 |

Not taken, with the reason:

- **Vue and Angular only:** `autofocus` (Vue: focus always moves in, a panel that takes no focus fails the dialog pattern; additive later as `focusable.autoFocus`); Angular `nzOffsetX`, `nzOffsetY` (a shift of the panel: `style` and `styles.wrapper` do it), `nzCloseOnNavigation`
  (the router is the app's: it sets `open`), `nzDirection`, `nzData`, `nzContent` as a component, `NzDrawerRef` and `NzDrawerService` (a service is Angular's dependency injection; React and Vue have no call from code for the Drawer), `[nzDrawerFooter]`, `afterClose` (it is `onafteropenchange(false)`), `afterOpen`; Vue `bodyStyle`,
  `headerStyle`, `footerStyle`, `maskStyle`, `contentWrapperStyle` (React replaced them by `styles.*`).
- **React, deprecated, replaced** (rule 5.3): `width`, `height` -> `size`; `destroyOnClose` -> `destroyOnHidden` (5.25); `maskClosable` -> `mask.closable` (6.3.0); `bodyStyle` -> `styles.body`; `contentWrapperStyle` -> `styles.wrapper`; `drawerStyle` -> `styles.section`; `footerStyle` -> `styles.footer`;
  `headerStyle` -> `styles.header`; `maskStyle` -> `styles.mask`; old `visible` -> `open`. The names of a chain are taken at their last link.
- **React, not suited to Svelte:** the function form of `classNames` and `styles` (compute the object in `$derived`, as in Modal and Message); `ConfigProvider` (v1.1); `getContainer` as a name (the library says `container`, as Popup, Message and Modal do); `Drawer.PurePanel` (an internal piece of their docs).

## API (proposed)

`import { Drawer } from 'svelte-ant-design'`.

### Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `open` | `boolean`, `bind:open` | `false` | P1 |
| `title` | `string \| number \| Snippet` | none | `0` is shown (React 59118) |
| `extra` | `string \| number \| Snippet` | none | the actions at the end of the header |
| `children` | `Snippet` | none | the body |
| `footer` | `string \| number \| Snippet` | none | no footer without it |
| `placement` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'right'` | physical sides, as in all three libraries (P12) |
| `size` | `'default' \| 'large' \| number \| string` | `'default'` | `default` 378 px, `large` 736 px (tokens); a number is px; a string is a CSS length. It is the width for `left` and `right` and the height for `top` and `bottom` |
| `closable` | `boolean \| { closeIcon?: Snippet; disabled?: boolean; placement?: 'start' \| 'end'; 'aria-label'?: string }` | `true` | `disabled` shows the button but it does nothing; `placement` is logical (mirrors in right-to-left) |
| `closeIcon` | `Snippet` | a cross | hiding is `closable={false}` (P3) |
| `mask` | `boolean \| { enabled?: boolean; closable?: boolean }` | `true` | `closable` default `true`; `blur` reserved; **no mask makes the Drawer non-modal (D1 A)** |
| `keyboard` | `boolean` | `true` | Escape closes |
| `push` | `boolean \| { distance?: string \| number }` | `{ distance: 180 }` | on the **parent**: how it moves when a nested Drawer of the same side opens; `false` keeps it still (R7) |
| `zIndex` | `number` | `1000` (`--ads-drawer-z-index`) | |
| `container` | `HTMLElement \| (() => HTMLElement) \| string \| false` | `document.body` | `string` is a selector; **`false` leaves the Drawer in place and makes it local (D1, R8)** |
| `resizable` | `boolean \| { onresizestart?: () => void; onresize?: (size: number) => void; onresizeend?: () => void; 'aria-label'?: string }` | `false` | D2, R16: a strip on the inner edge that the pointer or the arrow keys move; `size` is the starting size |
| `maxSize` | `number` | the size of the container | px, the largest the panel gets while resizing (React `maxSize`) |
| `minSize` | `number` | `100` | px, the smallest it gets while resizing; **ours**: React has none and the panel shrank to 7 px |
| `destroyOnHidden` | `boolean` | `false` | the content is removed on every close |
| `forceRender` | `boolean` | `false` | the Drawer is in the page, hidden, before the first opening |
| `focusable` | `{ trap?: boolean; focusTriggerAfterClose?: boolean }` | both `true` | R9 |
| `drawerRender` | `Snippet<[Snippet]>` | none | gets the content of the panel (header, body, footer) as a snippet and may wrap it (React 5.18) |
| `class`, `style` | `string` | none | on the `section` (the panel), as React's `className` and `style` |
| `rootClassName`, `rootStyle` | `string` | none | on the `root` (the part with the mask), as React and Vue; Angular's `nzWrapClassName` is the same part |
| `classNames`, `styles` | `Partial<Record<DrawerSemanticName, string>>`, `Partial<Record<DrawerSemanticName, SemanticStyle>>` | none | the eleven parts above; the object form only |
| `onclose` | `(event: MouseEvent \| KeyboardEvent) => void` | none | the close button, the mask, Escape; the Drawer closes after it unless `event.preventDefault()` (P1) |
| `onafteropenchange` | `(open: boolean) => void` | none | after the enter animation (`true`) or the leave animation (`false`) ends |
| `...rest` | HTML attributes of the `section` | | `id`, `aria-label` (needed when there is no title), `data-*` |

### Value forms per prop (rule 5.2, item 4)

| Prop | React | Vue | Angular | Ours | Narrowing |
|---|---|---|---|---|---|
| `title`, `extra`, `footer` | `ReactNode` | `string \| slot` (`VNode`) | `string \| TemplateRef` (`extra` also `null`) | `string \| number \| Snippet` | Angular's `null` is `undefined` here |
| `closeIcon` | in `closable`; `ReactNode` | `VNode \| slot` | `string \| TemplateRef \| null` | `Snippet` | `null` and `false` hide in React and Angular: use `closable={false}` (P3) |
| `closable` | `boolean \| { closeIcon, disabled, placement }` | `boolean` | `boolean` | `boolean \| { closeIcon, disabled, placement, 'aria-label' }` | none |
| `size` | `'default' \| 'large' \| number \| string` | `'default' \| 'large'` (and `width`, `height`) | `'default' \| 'large'` (and `nzWidth`, `nzHeight`) | React's | none (the three widths and heights are `size`) |
| `mask` | `boolean \| { enabled, blur, closable }` | `boolean` | `boolean` | `boolean \| { enabled, closable }` | `blur` reserved (P15) |
| `resizable` | `boolean \| { onResizeStart, onResize, onResizeEnd }` | none | none | `boolean \| { onresizestart, onresize, onresizeend, 'aria-label' }` | only the case of the callbacks (P2) |
| `push` | `boolean \| { distance: string \| number }` | the same | none | the same | none |
| `container` | element, function, selector, `false` | element, function, selector | none | element, function, selector, `false` | none |

## Behavior

**R1. Rendering.** Nothing is in the page until the first opening (unless `forceRender`); then the layer is in the container and stays, hidden, after a close, unless `destroyOnHidden` removes the content. The server renders nothing. The portal places the layer when it mounts (`specs/overlay.md`, P1).
**R2. Opening and closing.** The mask fades in (0.3 s, `ease`) and the panel slides in from its own edge by its own size (0.3 s, `ease`); leaving is the reverse; the layer is hidden when the animation ends (`waitForLeave`), at once under `prefers-reduced-motion`. `onafteropenchange(true)` after the enter, `onafteropenchange(false)` after the leave.
Opening again during the leave cancels the hiding. Open, close and open again quickly leaves the page free, reachable and with one lock held.
**R3. Dismissal.** Three ways: the close button, Escape (`keyboard`), the mask (`mask.closable`). Each calls `onclose(event)` (a mouse event, or the keyboard event for Escape); after it the Drawer closes unless the handler called `event.preventDefault()` (P1). A press on the mask counts only when it **started** and **ended** on the mask: selecting text
inside and letting go outside does not close. `closable.disabled` stops the close button and nothing else (it is a `disabled` button). The options of `mask` are read each time and never changed (React 59233).
**R4. Header.** The header exists when there is a title, an `extra` or a close button, so `extra` alone gets a header (React 59089); with `closable={false}` and nothing else there is none. Order: the close button first with `closable.placement` `'start'` (the default), then the title, then the `extra` at the end; with `'end'` the close button is the outermost one at the end side
(after the `extra`). Measured in React 6.7.5 on 2027-01-02: with `'start'` the order is close, title, extra, and with `'end'` without an `extra` the button is at the end edge; **`'end'` together with an `extra` is in no demo**, so that order is ours. The title is a `div` and carries the id of `aria-labelledby`; `0` is shown. The close button is 24 px, has an accessible name (default `Close`) and a cross that is hidden from assistive technology.
**R5. Body and footer.** The body takes the room between the header and the footer and scrolls on its own; the header and the footer stay in place. The footer exists only with `footer` (a string, a number or a snippet; `0` is shown), at the bottom of the panel.
**R6. Placement and size.** `right` and `left`: the full height of the container, the width is `size`; `top` and `bottom`: the full width, the height is `size`. `default` is `var(--ads-drawer-size)` (378 px), `large` is `var(--ads-drawer-size-lg)` (736 px), a number is px, a string is any CSS length (`50%`, `20vw`); the panel is never larger than its container (`max-width`, `max-height` 100%). A number that is not above 0 throws while developing and means `default` in production.
A change of `placement` while the Drawer is open puts it on the new side **without** an animation (Angular 4609); the content of a top or bottom panel scrolls (Angular 4423).
**R7. Push.** A Drawer written inside the markup of another one (found through a context) is a nested one. While it is open and has **the same `placement`** as its parent, the parent moves by the `distance` of its own `push` (180 px by default; a number is px, a string a CSS length) away from the edge the child comes from, with the same transition; when the child closes the parent
goes back. `push={false}` on the parent keeps it still; a nested Drawer of another side moves nothing (React 18781, 21382). The parent is the page behind the child, so it is out of reach while the child is open (R10).
**R8. Layers and containers.** `z-index` 1000 (`--ads-drawer-z-index`), the level of the Modal, **below** the three popup layers of `Popup` (1030, 1050, 1070), so a Select or a Dropdown inside opens above it. A layer opened later is above an earlier one (the portal appends it last): a Drawer from a Drawer, a Modal from a Drawer and a Drawer from a Modal each stand on top. **One dimming for the page** (D3 A, which differs from React, Vue and Angular: all three dim once for every Drawer): the masks of the open modal layers are one list (`internal/overlay/masks.svelte.ts`, which the Modal used alone before, P21 of `specs/modal.md`); only the lowest one is drawn, and a Drawer over it (or over a Modal) keeps a clear mask that still takes the press outside its panel; a Modal over a Drawer draws no mask of its own.
The default container is the body; an element, a function or a selector puts the layer there. The layer is `position: fixed` and covers the window (inside a container with a `transform`, a `filter` or `contain: layout` it is fixed to that container, as for the Modal). **`container={false}`** leaves the layer where the Drawer is written and makes it
`position: absolute; inset: 0`, so it covers the nearest positioned ancestor: the app gives that parent `position: relative` and the Drawer is a panel of that region. Such a Drawer is local and non-modal (D1, R15).
**R9. Focus and keyboard** (modal Drawer: all of it comes from `openOverlay`). On open focus goes to the **container of the panel** (the `section`, `tabindex="-1"`, named by the title) and not to the close button: as in React and Vue (D4). The one difference from React is that the role `dialog` is on **that same element**, so what gets focus is announced (in React the focused root has no role); Tab and Shift+Tab stay inside (`focusable.trap`), and what they wrap to is scrolled into view (O3 of `specs/overlay.md`); on close focus goes back to what had it (`focusable.focusTriggerAfterClose`), without scrolling, and only if that element is still in the page (Angular 8893).
Escape closes the topmost layer only (React 29892); an open Select inside closes its list first. A popup opened from inside the Drawer (a Select with a search, a Dropdown with an input) takes focus and typing (React 56782) and a Select inside a scrolling Drawer keeps its list under the field (Angular 8804).
There are no `tabindex="0"` sentinel elements; the only `tabindex` is `-1` on the panel. A Drawer open at mount takes focus when the page is ready (Angular 3203).
**R10. Scroll and the page behind** (modal Drawer). The page does not scroll and does not jump sideways from the opening **to the end of the leave animation** (the lesson of the Modal, P23 of `specs/modal.md`); the page behind is `inert` (and `aria-hidden` where the engine does not know `inert`); `aria-modal="true"`. The lock is counted per container, so a Modal and a Drawer together hold it once, and
the page is free only when the last one is gone, closed in either order (Vue 5096).
**R11. Customization.** `class` and `style` on the `section`; `rootClassName` and `rootStyle` on the `root`; `classNames` and `styles` on the ten parts; `drawerRender` wraps the content of the panel; the rest of the attributes on the `section`.
**R12. Server.** Nothing is rendered and the DOM is not touched.
**R13. Looks.** Light, dark and accessible tokens; the shadow flips with the side; forced colors: the panel has a border on its inner edge (the shadow is gone), the cross and the close button stay visible; `prefers-reduced-motion`: no animation. Right-to-left mirrors the header (`start` and `end`, the extra) and **not** the side: `right` stays on the right (P12).
**R14. Edge cases.** Open at mount; destroyed while open (the page is let go and the layer is removed); two Drawers closed in either order; a Drawer in a Drawer; a Modal opened from a Drawer; no title (the close button alone); a long title; no header; no footer; a very long body; `size` in `%` and `vw`; a phone (the panel is never wider than the screen).
**R15. Non-modal Drawer (D1 A).** A Drawer with **no mask** (`mask={false}` or `{ enabled: false }`), or with `container={false}`, is a side panel and not a modal one (D1): the page is **not** locked, **not** `inert` and reachable by pointer and by Tab; Tab is **not** trapped; the root and the layer do not catch presses outside the panel; `aria-modal` is `false`. It still takes focus
when it opens (the panel), gives it back when it closes, and Escape closes it **while focus is inside it** (not from the page, where a widget may use Escape itself). The non-modal Drawer is **not** in the stack of layers of `internal/overlay` (the stack gives Escape to its topmost layer only, and a layer that ignores Escape would keep a Modal below it from closing): it moves focus in and gives it back itself, and its own `Escape` handler runs after the popups' and the stack's (so an open Select closes first, and a Modal below keeps its Escape). A Modal opened over it is modal and covers it.
**R16. Resizable (D2, as React 6.0, with a keyboard and a minimum).** `resizable` draws the `dragger`, a strip on the inner edge (the edge that faces the page: the left one for `right`, the right one for `left`, the upper one for `bottom`, the lower one for `top`). **Pointer:** pressing it with the primary button and moving drags the edge: the size follows the pointer (measured from the opposite edge of the container),
clamped to `minSize` (100 px by default) and `maxSize` (the container by default); the transition of the panel and the page's text selection are off during the drag; the strip is the primary colour from the hover to the end of the drag (rgb(22,119,255) in light); a plain click does nothing; a pointer that leaves the window, a `pointercancel` and a lost capture end the drag. **Touch:** the same, `touch-action: none` on the strip, with a hit area wider than the visible 4 px (8 px, the extra 4 px outside the panel). **Keyboard (ours; React has none):** the strip is focusable and is a `separator` with `aria-orientation`
(`vertical` for `left` and `right`), `aria-valuenow` (the size in px), `aria-valuemin`, `aria-valuemax` and a name (`aria-label`, `Resize`); the arrow keys along the axis move the edge by 10 px (Shift: 50 px), Home goes to the minimum and End to the maximum; the arrows are physical (for `right`, Left grows the panel). **Callbacks:** `onresizestart()` when a drag starts, `onresize(size)` with each new size in px, `onresizeend()` when it ends; a key press is one gesture (start, resize, end). **Size kept:** the dragged size stays after a close and a reopen, and goes away when `size` or `placement` changes or the Drawer is destroyed (React keeps it after a reopen: measured).
The strip is in the focus order and in the trap of a modal Drawer (it is inside the `section`); `container={false}` measures against the container. A Drawer that is not `resizable` has no strip and nothing else changes.

## A11y (the contract is ours; the pages of the three libraries do not describe it)

Against the WAI-ARIA Authoring Practices "Dialog (Modal)", and "Dialog (Non-Modal)" for R15: `role="dialog"` **on the element that has focus** (the `section`; React puts the role on the same element but moves focus to its root, which has no role, so nothing is announced), `aria-modal="true"` for a modal Drawer, `aria-labelledby` to the title (when there is one; otherwise the app
gives `aria-label` and a development warning says so, as in Modal), focus moves in and returns, Tab and Shift+Tab stay inside a modal Drawer, Escape closes, the page behind a modal Drawer is out of reach. This is more than the three libraries do: only React has the role and `aria-modal`, none hides the page, and Vue and Angular give no role or name at all (observed). The close button has a name and its icon is hidden from
assistive technology (in the three libraries the icon is `role="img"` with a second name). The title is a `div` (no heading level is imposed, as in Modal). The mask is not in the tab order and has no role. The resize strip (`resizable`) is a focusable `separator` with its value, the "Window Splitter" pattern of the APG; React's strip has no role and no keyboard.

## Colors, tokens and sizes

New tokens `--ads-drawer-*` in `tokens.css` (light and dark; `tokens-accessible.css` only where a colour is below 4.5:1): `z-index`, `mask-bg`, `bg`, `shadow-right`, `shadow-left`, `shadow-top`, `shadow-bottom`, `size` (378), `size-large` (736), `header-padding`, `header-border`, `title-color`, `title-font-size`, `title-line-height`, `title-font-weight`,
`close-size` (24), `close-color`, `close-hover-color`, `close-hover-bg`, `close-gap` (8), `body-padding` (24), `footer-padding`, `footer-border`, `motion-duration` (0.3 s), `motion-ease` (`ease`), `dragger-size` (4), `dragger-hit` (8), `dragger-hover-bg` (the primary colour). The default sizes are the tokens: a Drawer without `size` is `var(--ads-drawer-size)` wide, so a theme changes them without a prop.

## Scope v1.0 (CLAUDE.md section 5.4)

- **Core (in all three or in React and Vue with the same meaning):** `open`, `title`, `extra`, `children`, `footer`, `placement`, `size` (the replacement of `width`, `height`, `nzSize`), `closable`, `closeIcon`, `mask` and its `closable`, `keyboard`, `push`, `zIndex`, `container`, `destroyOnHidden`, `forceRender`, `rootClassName`, `rootStyle`, `onclose`, `onafteropenchange`.
- **Cheap React additions (<= 1 day each):** `classNames`, `styles`, `class`, `style`, `focusable`, `drawerRender`, `closable.placement`, `closable.disabled`, `size` as a number or a CSS string.
- **Expensive React feature, taken into v1.0 by the maintainer (D2):** `resizable`, `maxSize`, with the keyboard and the minimum that React lacks.
- **Ours, additive:** the role and the name on the focused panel, the hidden icon, the non-modal mode (D1), one dimming for a stack of layers (D3 A), `minSize`, the keyboard and the ARIA of the resize strip.
- **Deferred to v1.1+ (names and contracts reserved, additive):** `loading: boolean` (see "Reserved: `loading`" below); `mask.blur` (`backdrop-filter` is prefixed in Safari before 18 and React turned it off by default for speed); `ConfigProvider` defaults and locale (`maskClosable`, `focusable`, `closable.placement`, the close label);
  `focusable.autoFocus`; `scrollLock` (no library has it on the Drawer: a Drawer without a mask does not lock, and the Modal's name is reserved for symmetry).
- **Not taken:** the list above under "Not taken".

### Reserved: `loading`

Not implemented. It waited for `Skeleton`, which is released since 0.30.0, so nothing blocks it.

- **Contract:** `loading?: boolean`, default `false`. While it is `true`, a `Skeleton` stands in the place of the content; the title
  stays. An additive prop, no major version.
- **React** (docs and demo of 6.x, checked 2026-12-17): `loading` since 5.17.0 with a Spin, since 5.18.0 with a Skeleton and only a
  boolean. The demo shows an active skeleton of 5 lines with no title. Vue and Angular have no such prop.
- **Dependency:** `Skeleton`, whole (rule 5.5): a new entry in `DEPENDENCIES` of `scripts/check-architecture.mjs`.
- **To decide before the work:** `aria-busy` on the content; the footer, `extra` and the focus while it loads. The same answers as for
  the Modal.
- **Until then:** a `Skeleton` with `loading` inside the Drawer gives the same look.

## Dependencies

Rule 5.5, step 0 of the workflow, done on 2026-12-02 against `origin/main` (88aa260, 0.19.1) and `ai/dependencies.md` (the row "Drawer, Image: no components, portal and anim").

- **Components, whole: none.** The plan lists none and none is needed: the header and the footer are snippets of the user, not buttons of ours. `Button` is **not** imported (there is no OK and Cancel, unlike the Modal). The Drawer imports no public component, so nothing is added to `DEPENDENCIES` of `scripts/check-architecture.mjs`.
- **Primitives (`src/lib/internal/`), all in `origin/main`:** `portal` (the layer in the body), `anim` (`leave.ts`: hide when the leave animation ends), `overlay` (scroll lock, the page behind, focus, Escape and Tab: the same `openOverlay` the Modal uses, and the registry of the masks), `icons` (the cross of the close button), and `compact` (a Drawer written inside a `SpaceCompact` is not part of the block:
  `setCompact(undefined)`, as the Modal does). Helpers: `semantic`, `options`, `env`.
- **Not taken as components:** `Popup` (the Drawer is not anchored), `Spin` and `Skeleton` (`loading` is deferred), `Button` (see above), `Modal` (no import: the two share primitives, not code).
- **A released component is touched, once (D3 A):** `src/lib/Modal/masks.svelte.ts` (the registry of the open masks, used only by `Modal.svelte`) moved to `src/lib/internal/overlay/masks.svelte.ts` with `git mv`, and `Modal.svelte` changes one import. No behavior of a Modal alone changes; `tests/ModalMask.test.ts` is untouched and green. A Modal over a Drawer, and a Drawer over a Modal, now dim once.
- **Between components:** none. No cycle is possible: the Drawer imports no component and no component imports the Drawer (a `Form` in a Drawer is the app's composition, shown on the page).
- **Nested Drawers** are linked by a context inside `Drawer/` (`context.ts`: how a child tells its parent to move), not by a primitive: only the Drawer needs it.
- **`internal/status`** (2027-01-02): cuts the status of a `FormItem` off from what stands in the panel ([form.md](form.md), Revision S, S4).
- **`internal/config`** (2026-12-18, with ConfigProvider): the layer moved to the body carries the direction and the
  palette of the providers above it (`specs/config-provider.md`, C5).

## Решения для владельца

**All taken on 2026-12-02.** The options stay as the record; what each library does is in the black-box section above.

1. **D1. A Drawer with no mask, or rendered in place (`container={false}`): modal or not? Taken: A** (the recommendation): non-modal, R15. React and Vue measured the same for `container={false}` (local, no lock, the page reachable); the mask-less case was measured in React only.
   - B (not taken): always modal, as the Modal.
2. **D2. `resizable` in v1.0 or v1.1? Taken: "as in React"**: in v1.0, with React's API (`resizable: boolean | { callbacks }`, `maxSize`). **Two additions that the maintainer did not name, flagged here so that they can be removed:** the keyboard and ARIA of the strip, and a `minSize` (100 px by default), because rule 7 makes the keyboard and ARIA mandatory for an interactive part and a strip that shrinks the panel to 7 px is a defect. Both are additive; React's callbacks keep their meaning.
3. **D3. Nested layers: one mask or two? Taken first: as React and Vue** (measured: two masks, the page darkens twice). **Changed the same day, after the maintainer saw it on the page ("the nested Drawer darkens the background even more"): A.** The registry of the masks (`masks.svelte.ts`, P21 of `specs/modal.md`) moved from `Modal/` to `internal/overlay/`; a modal Drawer claims its place in it while it is shown, and **only the lowest layer of any stack, Drawers and Modals mixed, dims the page**. A layer above keeps its mask element, clear (`data-covered`), so that a press outside its panel still closes it. A mask-less and a local Drawer take no part (a local one dims only its region, a Modal over it dims the page). Differs from React, Vue and Angular (all three draw a mask for every layer, measured), as P21 does.
   - B (the first answer, replaced): each Drawer draws its own mask.
4. **D4. Where focus goes when a modal Drawer opens. Taken: as in React**: to the container of the panel, not to the close button or the first control (Vue does the same; the Modal differs, P5 of `specs/modal.md`). **One difference from the letter of React, flagged:** React focuses its root, which has no role, so a screen reader says nothing; here the focused element is the `section`, which carries `role="dialog"` and the title as its name, so that "Title, dialog" is announced. What a sighted keyboard user sees is the same.
5. **D5. Screen reader test (Orca): needed. Taken: yes.** `screen-reader/drawer.spec.ts`, written with the other tests (stage 4) and run in Docker until green; the README and the page say that NVDA, JAWS, VoiceOver and a phone are not checked.
6. **D6 (stated, not objected to).** No service or call from code: only Angular has one.

**Proposals P1 to P22 (not objected to, so accepted on 2026-12-02; changed after the answers: P2, P8, P15, P17):**

- **P1.** `open` is `$bindable`; `onclose(event)` runs, then the Drawer closes unless `event.preventDefault()` (the Modal's D1 C; setting `open = false` in the handler is harmless, so React code ports). The prop is removed from the inherited attribute type (`onclose` is also the HTML `close` event) and typed as ours.
- **P2.** Callbacks are lowercase (`onclose`, `onafteropenchange`, and `onresizestart`, `onresize`, `onresizeend` in the `resizable` object). No `onafterclose`: React and Vue have only `afterOpenChange`, and `onafteropenchange(false)` is the same moment.
- **P3.** Narrowings: `closeIcon` is a `Snippet` (hide with `closable={false}`); `closable` takes no `onClose` or `afterClose`; `footer` has no render form (React's Drawer `footer` is a plain node, unlike the Modal's).
- **P4.** Defaults as React: `placement` `right`, `size` `default`, mask on and closing, `keyboard` true, `closable` true at the start, `push` 180, z-index 1000.
- **P5.** `size` replaces `width`, `height` (deprecated) and Angular's `nzWidth`, `nzHeight`; it is the width for the vertical sides and the height for the horizontal ones; the panel is limited to its container.
- **P6.** The sizes `default` 378 and `large` 736 are tokens, so a theme changes them.
- **P7.** `class` and `style` go to the panel (the `section`), `rootClassName` and `rootStyle` to the root, as React and Vue (React's `className` and `style` are the panel; Angular's `nzWrapClassName` is the root).
- **P8.** The semantic parts are our eleven (with the `dragger`); React's names are not verified.
- **P9.** `drawerRender` is a snippet that gets the content of the panel (header, body, footer) as a snippet (React 5.18).
- **P10.** The name of the Drawer is its title; with none, the app gives `aria-label` or `aria-labelledby`, and a development warning says so (React 55682).
- **P11.** The close button has the default name `Close` (English until the locale of v1.1; `closable['aria-label']` replaces it); its icon is hidden from assistive technology.
- **P12.** `placement` is physical (all three libraries name the sides `left` and `right`); right-to-left mirrors only the header (`start`, `end`, the extra), not the side the panel comes from. Measured on the React demos on 2027-01-02 (6.7.5, the page switched to right-to-left): the same, `right` stays on the right, `left` on the left, and the header is mirrored.
- **P13.** A change of `placement` while open moves the panel without an animation (Angular 4609).
- **P14.** The press that closes by the mask must start and end on the mask (Modal R3; Angular tracker 5376 for its Modal).
- **P15.** Reserved, not in v1.0: `loading`, `mask.blur`, `ConfigProvider` defaults, `focusable.autoFocus`, `scrollLock`. (`resizable`, `maxSize` and `minSize` are in v1.0 after D2.)
- **P16.** The scroll lock is held to the end of the leave animation (the lesson P23 of the Modal) and is counted per container with the Modal's.
- **P17.** Push moves the parent only for a child of the same side, by the parent's own `push.distance`; the parent is `inert` while the child is open, as any page behind a layer (a **modal** child: a non-modal one leaves the page and its parent reachable, D1).
- **P18.** A Drawer inside a Drawer is found through a context of the Drawer, not through the DOM (the portal moves the child out of the parent).
- **P19.** `container` given as an element, a function or a selector puts a `position: fixed` layer there that covers the window, as for the Modal and the Message; only `container={false}` makes the Drawer local (R8). The three libraries say the same in different words (React: `getContainer={false}` is the "render in current dom" case).
- **P20.** A Drawer opened from inside a popup is a known limit as for the Modal (the press in the Drawer is outside the popup and closes it); `container` is the remedy; the page says so.
- **P21.** The motion is 0.3 s `ease` as measured (the Modal uses `cubic-bezier(0.08, 0.82, 0.17, 1)` for its zoom: a different motion, a different token).
- **P22.** The compensation for the scrollbar and the iOS limit are those of the primitive (`specs/overlay.md`, O1); the page says iOS before 16 is not handled.

## Quality matrix

| Row | Status | Where |
|---|---|---|
| WAI-ARIA | test | `tests/DrawerA11y.test.ts` (axe-core: no critical or serious violation for an open Drawer, with no title and an `aria-label`, no footer, with an extra, each side, and the non-modal Drawer; a guard test shows that an unnamed Drawer is reported), `tests/DrawerBehavior.test.ts` and `e2e/drawer.spec.ts`: compared with the APG patterns Dialog (Modal) and Dialog (Non-Modal): `role="dialog"`, `aria-modal`, `aria-labelledby`, focus on the panel and back, Tab and Shift+Tab that wrap, Escape, the page behind `inert` (`aria-hidden` where `inert` is unknown) |
| Forced colors | test | `e2e/drawer.spec.ts` (the forced-colors case, three engines): the panel has a border on its inner edge because the shadow is gone, the close button, the cross and the resize strip (on focus and while dragged) stay visible |
| IME | n/a | the Drawer has no text input of its own; Escape during a composition in an input inside it is ignored by the stack of layers (`tests/overlayStack.test.ts`, `event.isComposing`) |
| Touch | test | `e2e/drawer-touch.chromium.spec.ts` (emulated touch, Chromium): a tap on the mask closes and a tap inside does not, the close button is a target of at least 24 px with room around it, a swipe on the layer does not scroll the page, a touch drag of the resize strip resizes the panel and does not scroll. A real touch device is **not checked**; the page and the README say so |
| Browsers | test | `npm run test:e2e` (Chromium, Firefox and WebKit): `e2e/drawer.spec.ts` |
| Browser floor | test | `npm run test:floor`: the Drawer checks (`drawerPage` in `scripts/floor/smoke.cjs`: the layer and the geometry of each side, focus and Tab, the scroll lock, the page behind, a non-modal Drawer) in Chromium 90, Firefox 85 and WebKit 15.4; run by CI (the `floor` job), not locally |
| Screen reader | test | `screen-reader/drawer.spec.ts` (Orca with Firefox through Guidepup, run in Docker before "ready", D5): what Orca says on open, in the panel, on the resize strip (name, orientation and value) and after Escape; NVDA, JAWS, VoiceOver and a phone are **not checked**; the page and the README say so |

(The files named in this matrix are written at stage 4; until then `npm run check:docs` reports them as missing.)

## Список тестов

Each item is at least one test. Unit in jsdom (`tests/Drawer.test.ts`, `DrawerBehavior.test.ts`, `DrawerPush.test.ts`, `DrawerA11y.test.ts`); geometry, focus, scroll and the engines in `e2e/drawer.spec.ts`; touch in `e2e/drawer-touch.chromium.spec.ts`; the page of the site in `tests/docs/drawer-page.test.ts` and `docs/e2e/site.spec.ts`.

- R1: nothing before the first open; stays after a close; `destroyOnHidden`; `forceRender`; the server renders nothing; the layer is in the container, `false` leaves it in place.
- R2: enter and leave play, `onafteropenchange` fires once with the right argument after the animation (no extra wait: React 59882); reduced motion; open during the leave; open, close, open quickly.
- R3: each way calls `onclose` with the right event; `preventDefault` keeps it open; `keyboard` false; `mask.closable` false and `mask` false; a press that starts inside and ends on the mask does not close; `closable.disabled` (a disabled button); the options object is not changed.
- R4: header with a title, with an extra alone, with a close button alone, with none; the order for `start` and `end`; `0` shown; the name and the hidden icon of the close button.
- R5: the body scrolls and the header and the footer stay; the footer only with `footer`; `0` shown.
- R6: 378 and 736, a number, `px`, `%`, `vw`; each side (geometry in e2e); never larger than the container (a phone); a change of `placement` while open does not animate; a top panel scrolls its body.
- R7: a child of the same side moves the parent by 180 px, by `push.distance` (number and string), not with `push={false}`, not for another side; the parent comes back when the child closes; the parent is `inert` meanwhile.
- R8: the layer order against Popup layers (a Select in a Drawer), two Drawers, a Modal from a Drawer and a Drawer from a Modal, `zIndex`, `container`; `container={false}` is absolute and covers its parent (geometry in e2e).
- R9: focus on the panel on open and its name, Tab and Shift+Tab, return, `focusable.trap` false, `focusable.focusTriggerAfterClose` false, a stale opener, Escape in a closed Select, Escape order, a Select with a search inside takes typing, a Select in a scrolling Drawer, no sentinels, open at mount.
- R10: the scroll lock and the compensation, held to the end of the leave, the page `inert`, `aria-modal`, `aria-hidden` where `inert` is missing (floor), a Modal and a Drawer closed in either order.
- R11: `class`, `style`, `rootClassName`, `rootStyle`, `classNames`, `styles`, `drawerRender`, the rest attributes.
- R13: tokens (light, dark, accessible), the shadow of each side, forced colors, reduced motion, right-to-left (the header mirrors, the side does not).
- R14: open at mount; destroyed while open; two Drawers closed in either order; a Drawer in a Drawer; a Modal from a Drawer; no title; a long title; no footer; a long body.
- R15: no mask or `container={false}`: the page is not locked, not `inert`, a press and Tab reach it; no trap; `aria-modal="false"`; focus in and back; Escape closes from inside and does not from the page.
- D3 A: nested Drawers dim once (the mask of the upper one is clear and takes the press); a Modal over a Drawer draws none, a Drawer over a Modal keeps a clear one; closing the lowest hands the dimming up; a mask-less and a local Drawer take no part; `tests/ModalMask.test.ts` is unchanged and green (the `D3` block of `tests/DrawerBehavior.test.ts`, and a browser test of the colours of the two masks in `e2e/drawer.spec.ts`).
- R16: no strip without `resizable`; the strip on the right edge for each side; a pointer drag sets the size (and the callbacks with their sizes); `minSize` and `maxSize` clamp; the default minimum is 100 and the default maximum the container; a drag ends on `pointerup`, `pointercancel` and a lost capture; a plain click changes nothing; the size is kept after a reopen and reset by `size` and `placement`; the keys (arrows, Shift, Home, End, physical for `left` and `right`, `top`, `bottom`), the ARIA value, orientation and name, the strip in the Tab order and in the trap; callbacks fire once per gesture; `container={false}` measures against the container; touch in e2e; the panel and the page do not move sideways during a drag.
- Layout: opening and closing do not move anything behind the layer; a long title and a short one do not change the header height; `closable.placement` does not change the header height.
- Mutation testing: `npm run test:mutation -- --target=Drawer`.

## Страница на сайте (done, stage 6)

Seventeen examples in the two-column order (`docs/src/docs/examples/drawer/`): basic; placement; size; header; footer; a form in a Drawer; mask and keys (with a control of the page that works beside a mask-less Drawer); nested Drawers and `push`; render in place (`container={false}`,
with a control outside the region, because the mask of a local Drawer covers its region); keep or remove the content (`destroyOnHidden`, `forceRender`); custom semantic styling (`class`, `style`, `rootClassName`, `rootStyle`, `classNames`, `styles`, `zIndex`); `drawerRender`; focus (`focusable`); a Select inside; a long body; resizable; a field below a long list (Tab around the end scrolls to it). The table of props (29) and of tokens (29) in
English, Russian and Chinese; there is no methods table (the Drawer has no method). The page names the limits: iOS before 16, a Drawer opened from a popup, the English default texts of the close button and the strip, NVDA, JAWS, VoiceOver and a phone not checked. Tests: `tests/docs/drawer-page.test.ts` (tables against the sources, every prop used in an example, three languages) and
`Drawer page` in `docs/e2e/site.spec.ts` (every example shows its own source; each example opens a panel that does what it says; the groups of the destroy example do not touch each other).

## Implementation notes (2026-12-02)

- **Where the strip lives.** The resize strip is a child of the `section`, so it is inside the element that has `role="dialog"` and inside the focus trap (a Tab from the last element goes to the first, the strip being the last). That is why the `section` has `overflow: visible` and the **body** is the part that scrolls: a scrolling `section` would clip a strip whose hit area is half outside the panel.
- **Motion on the panel, push on the wrapper.** The slide is a CSS animation on the `section` (so `waitForLeave` waits for its `animationend`), and the push is a `transform` with a transition on the `wrapper`: the two never fight over one property. The enter animation is a state (`data-motion="enter"`) that goes away when it ends, so a change of `placement` while open does not replay it; it is removed under `prefers-reduced-motion`.
- **Non-modal Drawer is not in the stack of layers.** The stack gives Escape to its topmost layer only; a layer that ignored Escape would keep a Modal below it from closing. The Drawer keeps its own `window` listener (after the popups' and the stack's) and its own focus in and back (R15).
- **An effect that reads a prop runs again when a parent sets all props anew** (the `rerender` of the test library does it): the reset of the dragged size reads a `$derived` key of `size` and `placement`, so it runs only when they really change.
- **Svelte puts its own prefix on a keyframes name** (`svelte-xxxx-ads-drawer-in-right`), so the browser tests match the end of the name and measure the duration, the curve and the fill from the style. jsdom writes `calc(-1 * 180px)` as `calc(-180px)`; the unit tests normalize it and the browser tests measure the position.
- **Found by the maintainer after the first report (2026-12-02): the nested Drawer's close button did nothing, and a Select in a Drawer could not change its value the next time.** One cause, in the shared primitive (and the same Select bug was in the Modal since 0.12.0): when a layer opens, `hideOutside` made every element outside it `inert`, **including layers that were already in the page**: the hidden root of a nested Drawer (made when the parent was last opened) and the kept layer of the Select's popup. Opened later from inside the layer, they were still inert, so a click went nowhere. My tests had closed the nested Drawer with Escape only, and changed a Select once. Fix (`specs/overlay.md`, O2): a layer that opens is given back to itself, and its ancestors, unless a newer layer holds them; the layer of a popup carries `data-ads-overlay-keep`. Tests: six unit tests and four browser tests that fail without the fix (checked by switching it off), also for the Modal.
- **The header example's Cancel** first only wrote to the log and closed nothing (the maintainer found it); in Ant Design's demo it closes. A unit test of the example now clicks Cancel and OK and expects the Drawer closed.
- **A local Drawer with a mask covers its region**, so a control inside the region is covered like the page behind a modal one; the example puts the control that proves "the page works" outside the region.
- **What Orca says** (Firefox, Docker, 2026-12-02): the document of an open modal Drawer starts "Close. button. Basic Drawer", then the body lines, "Focus mode. Field. entry. Open nested. button. Resize. vertical splitter. 378. 23 percent."; Tab goes Field, Open nested, Resize, Close, Field; after an arrow key on the strip Orca says the new value (388); a Drawer with no mask leaves the page readable from its heading ("Drawer lab", then its buttons). Whether it announces the Drawer at the moment it opens is not shown (a focus move by a script is not spoken in this setup).
- **Floor.** `drawerPage` of `scripts/floor/smoke.cjs` was written but **not run locally** (the rule: the job `floor` of CI runs it on every pushed branch). It uses only what the older engines have (`inset`, `inset-block`, `overflow-wrap: anywhere`, the logical borders, `touch-action`).
- **Source of Ant Design:** not read for this component, so there is no section "Исходник, консультации"; the public record above and the black-box measurements are the only traces used.

## Implementation notes (2026-12-24): the three views check

- `extra` shrinks to the width of its buttons and its text wraps; the title keeps at least 5em (30 % on a narrow panel). A long word in `footer` breaks.
- A `maxSize` that is not a number above 0 is ignored. A `container` text that is no selector throws while developing and means the body in production.

## Implementation notes (2027-01-02): the status of a form item

A field inside does not take the status of the `FormItem` the panel stands in ([form.md](form.md), Revision S: S4, S5).
