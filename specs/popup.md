# Popup specification (internal primitive)

Status: **agreed, workflow stage 2 is done** (2026-11-11). Decision 1 (approach **B**: own positioning
and a portal), 2 (browser floor: the library's own, Chrome 89, Firefox 85, Safari 15.4) and 3 (Vue docs)
were taken one by one; 4 (point anchor, RTL mirroring) and 5 (internal, not exported) were accepted with
"давай" to the proposals. The Select specification ([select.md](select.md)) is agreed too and has checked
this contract. The primitive is implemented (2026-11-11, see "Implementation notes"); no component uses it yet.

The popup is a shared internal block under `src/lib/internal/`. It is not a component of Ant Design and
has no page of its own on the documentation site; every component that sits on it is documented on its
own page. It is not exported from the package in v1.0 (see decision 5).

The comparison below uses public documentation, not implementation source code.

| Source | Page | Version / date checked |
|---|---|---|
| Ant Design (React) | <https://ant.design/components/tooltip>, `/popover`, `/dropdown`, `/select` | 6.7.0 (site navigation), 2026-11-11 |
| NG-ZORRO (Angular) | <https://ng.ant.design/components/tooltip/en>, `/dropdown/en`, `/select/en` | 22.2.0 (site header), 2026-11-11 |
| Ant Design Vue | <https://antdv.com/components/tooltip>, `/dropdown`, `/select`; the site renders client-side, so the API tables were read from the documentation markdown files of the repository (`components/<name>/index.en-US.md`, docs text only, no component code; standing permission, decision 3) | `main` branch docs, 2026-11-11; npm release 4.2.6 |
| Package manifests | `npm view` of `@rc-component/trigger` 3.10.1 (and its published README), `@rc-component/portal`, `ant-design-vue` 4.2.6, `antdv-next` 1.8.1, `@v-c/trigger` 1.1.6, `ng-zorro-antd` 22.2.0 | 2026-11-11 |
| Browser support | `@mdn/browser-compat-data` 8.1.8 (npm package, read locally) | 2026-11-11 |

The pages read have no section on ARIA, keyboard use, Escape, outside-click or focus for Tooltip,
Popover and Dropdown, and Select has only a note to add `aria-label` yourself. The a11y contract below
is therefore our own, based on the WAI-ARIA patterns, not copied from Ant Design.

## What it is, and what it is not

A **popup** is a small panel anchored to an element or to a point. It places itself next to the anchor,
moves to the other side or along the edge when there is no room, follows scroll, resize and size changes,
closes on outside click and Escape, opens on hover, focus or click, is drawn above and outside the normal
flow, and animates in and out.

It is **not** a Modal or a Drawer: those are centered or edge-attached, have a backdrop and no anchor, so
they need only the layering and the animation. It does not own the content, the role or the focus
behavior of the panel: a Tooltip, a listbox, a menu and a calendar are different things inside the same
frame.

## Who needs it

The 14 components that sit on a popup, found on 2026-11-11 from the public documentation and package
manifests of Ant Design 6.7.0 (no source code read). "Needs" is what each is expected to ask from the
primitive; each component's own specification confirms it.

| Component | Opens by | Anchor | Needs |
|---|---|---|---|
| Tooltip | hover, focus, click, context menu | trigger element | arrow, delays, never takes focus |
| Popover | as Tooltip | trigger element | the pointer can move into the panel (it holds links and buttons); built on Tooltip |
| Popconfirm | click | trigger element | built on Tooltip |
| Dropdown | hover, click, context menu | trigger element or a point | closes on item click, cascading menus, report whether the trigger or the menu closed it |
| Select, AutoComplete, Mentions | focus or click on the field | the field | width of the field, focus stays in the field, closes on blur |
| Cascader, TreeSelect | as Select | the field | as Select, wider and taller panels |
| DatePicker, TimePicker | as Select | the field | as Select, interactive panels |
| Menu | hover, click on a submenu item | the item | nested popups (a popup opened from inside a popup) |
| Tabs | click on the overflow button | the button | menu inside a popup |
| Tour | by step | a target element | no hover/click triggers |

## Requirements

What the primitive must provide. "Evidence" is where the need shows in the public documentation;
"ours" means the documentation is silent and the contract is our decision.

| # | Requirement | Evidence |
|---|---|---|
| R1 | **Placement.** 12 values: `top`, `bottom`, `left`, `right` and the aligned `topLeft`, `topRight`, `bottomLeft`, `bottomRight`, `leftTop`, `leftBottom`, `rightTop`, `rightBottom`. Consumers restrict the set (Select: 4 values, default `bottomLeft`; Tooltip default `top`; Dropdown default `bottomLeft`). | React Tooltip, Dropdown, Select; Angular Tooltip; Vue Tooltip (12 values, default `top`), Dropdown (6 values: `bottom` and `top` are the centered ones), Select (4 values, 3.3.0) |
| R2 | **Overflow.** When there is no room: move to the opposite side (`top` to `bottom`, `topLeft` to `bottomLeft`), and for a placement without alignment also shift along the edge; an aligned placement only flips. On by default, switchable (`autoAdjustOverflow`, default `true`). | React Tooltip text and props, Dropdown (5.2.0); Vue Tooltip `autoAdjustOverflow` (default `true`) |
| R3 | **Follow the layout.** Stays attached through scroll of the page and of any scrolling ancestor, window resize, size change of the anchor or the panel, and a movement of the anchor by a layout change elsewhere, with no manual call (the rectangle of the anchor is checked once per frame while the popup is open). **The page scroll needs no repositioning step** (decision 13): the panel is in the same coordinate space as its anchor, so the browser moves both together, in the same frame. | React says it does not realign after layout changes unless `forceAlign` is called; Angular says only the body scroll repositions it and a custom scroll container needs `CdkScrollable`. Both are limits we do not inherit. The Vue pages are silent. |
| R4 | **Anchor.** An element, or a point `{x, y}` (the context menu opens at the pointer). | React Dropdown `contextMenu` trigger; Angular `NzContextMenuService.create({x, y})`, `nzTooltipOrigin`; Vue lists the `contextmenu` trigger without saying where the panel opens |
| R5 | **Match the anchor width.** `boolean` or a number; the width is a **minimum**: the panel may be wider, and a number wider than the field is kept. | React Select `popupMatchSelectWidth` (5.5.0); Angular `nzDropdownMatchSelectWidth` (boolean); Vue Select `dropdownMatchSelectWidth` (`boolean \| number`, same minimum-width wording; `false` also disables virtual scroll) |
| R6 | **Arrow.** Optional, pointing at the anchor; `pointAtCenter` points at the center of the anchor instead of its aligned edge. The arrow must stay correct after a flip or a shift. | React `arrow: boolean \| {pointAtCenter}` (5.2.0; Tooltip default `true`, Dropdown `false`); Angular `nzTooltipArrowPointAtCenter`, `nzArrow`; Vue `arrow: boolean \| {pointAtCenter}` (Tooltip 4.2.0, default `true`; Dropdown 3.3.0, default `false`) and the older `arrowPointAtCenter` |
| R7 | **Open state.** Controlled by an `open` value and reported through `onopenchange(open, info)`; `info.source` tells whether the trigger or the content caused it. | React `open`/`onOpenChange` (Dropdown `info.source`, 5.11.0); Angular `nzVisible`/`nzVisibleChange`; Vue `open` (v-model) and `openChange(open)`. **Semantics differ:** the Vue Dropdown does not call `openChange` when the menu closes after an item click; React does, with `source: 'menu'`. React is the reference. |
| R8 | **Triggers and delays.** `hover`, `focus`, `click`, `contextMenu`, any combination, or none (controlled only). Delays in seconds, default 0.1 before show and 0.1 before hide in React; Angular 0.15 and 0.1. The pointer may cross the gap between the anchor and the panel without closing it. | React `trigger`, `mouseEnterDelay`, `mouseLeaveDelay`; Angular `nzTooltipTrigger` (`null` = never), delays; Vue `trigger` (a single value for Tooltip, an array for Dropdown, `contextmenu` in lower case), delays 0.1 and 0.1 seconds. The React trigger package also has `focusDelay` and `blurDelay` (README), which the Tooltip docs do not expose. |
| R9 | **Dismissal.** Outside press, Escape, and (for field-anchored popups) focus leaving the field. A press inside the panel, or inside a popup opened from it, is not outside. **On a touch screen a press is decided when the finger comes up** (decision 14): a finger that moves, a second finger, or a touch the browser takes for scrolling is not a press, so a list stays open while the page is scrolled. | ours (React Select only says it closes on lost focus) |
| R10 | **Layering.** Drawn above the page content and outside its flow, not clipped by `overflow: hidden` ancestors. Ant Design tokens order the layers: Popover 1030, Dropdown and Select 1050, Tooltip 1070. React `getPopupContainer(triggerNode)` (default `document.body`) moves it into another element. | React `zIndex`, `getPopupContainer`, tokens `zIndexPopup`. React and Vue Select: render into the trigger's parent when the panel scrolls with the page or must sit inside other popup layers. |
| R11 | **Motion.** Enter and leave animation from motion tokens; `prefers-reduced-motion: reduce` removes it. After the first opening the content stays mounted while closed; `destroyOnHidden` removes it on every close (React 5.25.0, default `false`). Before the first opening nothing is rendered (ours). `fresh` (React 5.10.0, keeps the closed content updating) is not needed: mounted Svelte content stays reactive. | React Tooltip tokens `motionDuration*`, `destroyOnHidden`, `fresh`; Vue `destroyTooltipOnHide`, `destroyPopupOnHide` (same meaning, old names) |
| R12 | **Focus.** The primitive never moves focus by itself. A field-anchored popup keeps focus in the field, so pressing inside the panel must not blur it. | React Select FAQ (stop `mousedown` to keep it open); Vue Select FAQ (a click in the `dropdownRender` area closes the dropdown unless its default is prevented); ours |
| R13 | **Nesting.** A popup opened from inside a popup (cascading Dropdown menu, a Select inside a Popover) keeps the outer one open while it is used, and closes on Escape from the inside first. | React Dropdown cascading demo; ours |
| R14 | **Wiring for a11y.** A stable `id` for the panel, so the consumer sets `aria-controls`, `aria-describedby`, `aria-expanded`. The role (`tooltip`, `listbox`, `menu`, `dialog`) belongs to the consumer. | ours |
| R15 | **RTL.** Placements mirror in right-to-left layouts, as the other components do (`left` becomes `right`). | ours, same rule as Switch |
| R16 | **Server rendering.** No DOM access while rendering on the server; a popup that has not been opened renders no panel. | ours |

## Value forms per prop (CLAUDE.md section 5.2, item 4)

| Prop | React | Angular | Our type | Narrowing |
|---|---|---|---|---|
| `placement` | string union of 12 | string union of 12, and `Array<string>` for Tooltip | string union of 12 | The array form (an ordered list of fallbacks) is Angular-only: not taken, the order of fallbacks is internal. Dropdown naming differs: React `bottom`, Angular `bottomCenter` for the same place; React names are the reference. |
| `trigger` | one value or an array | one value or `null` | array of values; an empty array means controlled only | none: both forms are covered |
| `open` | boolean | boolean | `boolean` | none |
| `arrow` | `boolean \| {pointAtCenter}` | two separate inputs | `boolean \| {pointAtCenter: boolean}` | none |
| delays | number, seconds | number, seconds | number, seconds | Unit follows the reference (React). Defaults differ (React 0.1/0.1, Angular 0.15/0.1): React's are the reference. |
| match width | `boolean \| number` | `boolean` | `boolean \| number` | none |
| container | function `(triggerNode) => HTMLElement` | not documented | depends on decision 1 | see decision 1 |
| content | `ReactNode` or function | `string \| TemplateRef` | a `Snippet` in the primitive | The primitive takes a snippet only. Tooltip and Popover take **string and snippet** (decided for Switch on 2026-11-10: both libraries accept text); check this again in their own specifications. |

Vue forms, checked against the same rows: `trigger` is a single value for Tooltip (`hover`, `focus`,
`click`, `contextmenu`) and an array for Dropdown; `title` is `string | slot`; `arrow` is
`boolean | {pointAtCenter}` plus the older boolean `arrowPointAtCenter`; delays are seconds;
`dropdownMatchSelectWidth` is `boolean | number`; `getPopupContainer` is a function; `open` is a boolean
(`v-model`). Nothing in Vue is wider than the forms in the table, so there is no new narrowing. Spelling:
Vue and Angular write `contextmenu`, React `contextMenu`: React's spelling is the reference.

## How the three libraries build it (public information only)

Asked on 2026-11-11: how does Ant Design build the popup, and does the approach fit us? The
implementation source was **not read for this section** (it was read once later, for one question: see
"Source consulted" under decision 13), so
this section rests on published package manifests, the published README of the React trigger package and
the documentation pages above. It shows the technique, not the code. The Angular CDK overlay
documentation (<https://material.angular.dev/cdk/overlay/overview>) could not be read: the page is
rendered on the client and a fetch returns only the site title.

| | React 6.7.0 | Vue | Angular 22.2.0 |
|---|---|---|---|
| Popup package | `@rc-component/trigger` 3.10.1 (MIT), a separate package shared by the components | ant-design-vue 4.2.6 (own code); antdv-next 1.8.1, a Vue 3 rewrite, depends on `@v-c/trigger` 1.1.6 | NG-ZORRO depends on `@angular/cdk` ^22 |
| Layers, from the manifests | trigger and state; `@rc-component/portal`; `@rc-component/motion`; `@rc-component/resize-observer` | ant-design-vue: `dom-align`, `resize-observer-polyfill`; `@v-c/trigger`: `@v-c/portal`, `@v-c/resize-observer` | the CDK overlay (positioning, scroll strategies, container) |
| Positioning, from the docs | measured in JavaScript: `popupAlign` is "dom-align compatible", named `builtinPlacements`, an `onPopupAlign` callback, `autoAdjustOverflow` | `align`: "settings of dom-align" | placement list; an `updatePosition()` method |
| Where the panel lives | in a portal, in `getPopupContainer`, `body` by default; `zIndex` | same | the overlay container; a `nzBackdrop` option on Select |
| Extras in the trigger layer (README) | `stretch`, `alignPoint` (anchor at the pointer), `unique` (one shared popup container), `fresh`, `forceRender`, `autoDestroy`, `mask`, `focusDelay`, `blurDelay`, `disabled` | none listed | none listed |
| Documented consequences | no realign after layout changes unless `forceAlign` is called; Select: render into the parent when it scrolls with the page or sits in other popup layers | Select: the same parent-container advice | body scroll repositions it; a custom scroll container needs `CdkScrollable` |
| Popover API, CSS anchor positioning | not mentioned in the docs, the README or the manifest | not mentioned | not mentioned |

What follows:

- All three build it the same way: **positioning measured in JavaScript, a portal outside the flow, a
  separate trigger layer shared by the components**, with a ready alignment library (dom-align) or the
  CDK doing the measuring. That is approach B below, with C as its off-the-shelf variant.
- What carries over to us is the **decomposition** (state and triggers, alignment, layer, motion as
  separate pieces) and the **public feature set** (named placements, match width, point anchor, shared
  tooltip container, `fresh`, delays in seconds). Both are already in the requirements above. The
  code is written from scratch.
- The **documented weaknesses** of the technique are the ones R3, R10 and R13 are written against:
  realign by hand, a scroll container that must be registered, and "render into the parent when popups
  sit in popups". With B all three are ours to get right: the measuring follows every scroll parent and
  every size change on its own (R3), a `container` option places the panel inside another element (R10),
  and a layer registry keeps nested popups open and orders them (R13).
- Features of the React trigger layer not yet in the requirements, to be judged in the consumers'
  specifications: `unique` (Tooltip), `mask` (Tour, unconfirmed), `focusDelay` and `blurDelay`.

## Approaches (decision 1: **B**, taken 2026-11-11)

**Chosen: B**, with the browser floor of the library itself (decision 2). A needs Firefox 147 and
Safari 26. D needs Chrome 114, Firefox 125 and Safari 17, which would drop Chrome 89 to 113, Firefox 85
to 124 and Safari 15.4 to 16.x for the sake of less code. C adds a runtime dependency that contradicts
the site's "No dependencies except Svelte 5". The table below is kept as the record of the comparison.

All four give the same public behavior to the components. They differ in what the platform does for us,
in the browser floor, and in how it is tested. Browser versions are from `@mdn/browser-compat-data`
8.1.8; "partial" entries are explained in the notes.

| | **A. Native** (excluded by decision 2) | **B. Own positioning and portal** (the technique of all three libraries) | **C. Third-party library** | **D. Hybrid** |
|---|---|---|---|---|
| Layer, light dismiss, Escape | Popover API: `popover`, `showPopover()` (top layer, no z-index) | ours: portal to `body`, z-index stack, document listeners | ours (the library does only positioning) | Popover API |
| Placement, flip, shift, width | CSS anchor positioning: `position-area`, `position-try-fallbacks`, `anchor-size()` | ours (`getBoundingClientRect`, scroll parents, `ResizeObserver`) | `@floating-ui/dom` 1.8.0 (MIT; two dependencies of its own; 174 KB unpacked, per npm) | ours, as B |
| Follows scroll and resize (R3) | by the browser, no code | ours (the scroll-container pitfall of Angular's docs) | the library's `autoUpdate` | ours, as B |
| Arrow after a flip (R6) | CSS can tell which fallback applied only through anchored container queries: Chrome 143, not in Firefox or Safari; elsewhere measured in JS | known to the JS, easy | the library has an arrow module | known to the JS, easy |
| Triggers, delays, `open` sync (R7, R8) | ours; `interestfor` (hover) is Chrome 142 only and experimental, so unusable | ours | ours | ours |
| Point anchor (R4) | CSS anchors need an element: a zero-size element placed at the point | easy | virtual element, supported | easy |
| Browser floor | Chrome/Edge 125 (`position-area` 129, `position-try-fallbacks` 128), Firefox 147, Safari 26; Popover API from Chrome 114, Firefox 125, Safari 17 | the floor of the rest of the library, measured on 2026-11-11: Chrome 89, Firefox 85, Safari 15.4 (see "Measured floor"); the popup code itself needs nothing newer | as B | Popover API only: Chrome/Edge 114, Firefox 125, Safari 17 |
| A modal in the top layer | popups are in the top layer too, so they are above a modal | a popup in `body` is **hidden behind** a `<dialog>` opened with `showModal()` if Modal ever uses it | same as B | as A |
| Scoped theme tokens | the panel stays in its place in the DOM, so tokens set on an ancestor reach it | a panel in `body` sees only tokens set on `:root` or `body` | same as B | as A |
| Unit tests (jsdom 31) | jsdom has no Popover API and no layout: needs a small shim; positioning only in a real browser | the placement math is a pure function: unit-testable with fake rectangles; real geometry in a real browser | as B | as A for the layer; the math as B |
| CI browsers | CI installs only Chromium; Firefox 147 and Safari 26 behavior would be untested unless Firefox and WebKit projects are added to CI | same: one engine in CI | same | same |
| Dependency | none | none | **adds a runtime dependency**: contradicts the site's "No dependencies except Svelte 5 (peer)" (`f6.t`, `f6.d`, `intro.f5` in en, ru, zh) | none |
| Code we write | least | most | middle | middle |
| Main risk | the floor: Firefox 147 and Safari 26 only; `position-anchor` changed its initial value across versions (partial in Chrome 125 to 150, Firefox 147 to 150, Safari 26), so it is always set explicitly | the most code to get right, and the modal conflict | supply chain and a documentation claim to rewrite | JS placement code plus a Safari behavior note below |

Notes on the table:

- `popover="hint"` is not usable: Chrome 151 (partial from 133), Firefox 153 (partial from 149), Safari
  only in preview.
- web.dev reports a light-dismiss bug in Safari before 18.3 (the browser-compat data shows Safari 17 for
  the API itself). This was read in a web.dev article and **not checked by us**.
- Motion for the native layer (`@starting-style`, `transition-behavior: allow-discrete`) works from
  Chrome 117, Firefox 129 (partial), Safari 17.5. The `overlay` property is Chrome-only and not needed.
- None of the native behavior listed under "Open questions" has been tried in a prototype yet.

### Measured floor (2026-11-11)

The floor of a library is set by its weakest part, so the popup is compared with what the library
already needs. Method: every CSS property, selector and at-rule used in `src/lib` (13 files, the
`<style>` blocks and `.css`) looked up in `@mdn/browser-compat-data` 8.1.8; JavaScript features looked up
by name. Entries marked partial are read as soft (see below).

| Part | Needs | Chrome | Firefox | Safari |
|---|---|---|---|---|
| CSS: logical corner radii (`border-start-start-radius` and the others) | hard | 89 | 66 | 15 |
| CSS: `:focus-visible` (a rule with an unknown selector is dropped, so the focus ring is lost) | hard | 86 | 85 | 15.4 |
| CSS: `appearance` without a prefix | hard for native-looking inputs | 84 | 80 | 15.4 |
| CSS: `outline` that follows `border-radius`; `color-scheme` | soft: the page works, the look degrades | 94 | 88 (`color-scheme` 96) | 16.4 |
| Svelte 5 runtime: `??=` and `\|\|=` (syntax; 21 and 4 files of its runtime) | hard, unless the consumer's bundler transpiles it | 85 | 79 | 14 |
| Svelte 5 runtime: `structuredClone`, only inside `$state.snapshot` | only for that call | 98 | 94 | 15.4 |
| `ResizeObserver` (already used by `InputTextArea`, guarded by a `typeof` check) | not above the rest | 64 | 69 | 13.1 |
| **Floor of the library today** | | **89** | **85** | **15.4** |
| D: Popover API | hard | 114 | 125 | 17 |
| A: CSS anchor positioning | hard | 125 (129) | 147 | 26 |

So the library already runs from Chrome 89, Firefox 85 and Safari 15.4. B and C keep that floor; D raises it
to 114, 125 and 17; A to 125, 147 and 26. The Svelte runtime row was measured by searching its source for
the names, not by running it; a consumer's bundler may change it.

## Contract (approach B; final after the consumers' specifications)

The approach is chosen. The exact shape is still checked against Select, Tooltip and Dropdown before the
primitive is built. A component `Popup.svelte` plus two helpers:

| Item | Svelte type | Default | Contract |
|---|---|---|---|
| `open` | `boolean` (`$bindable`) | `false` | R7. |
| `anchor` | `HTMLElement \| {x: number; y: number} \| null` | `null` | R4. `null` renders nothing. |
| `placement` | the 12 values | `'top'` | R1; mirrors in RTL (R15). |
| `autoAdjustOverflow` | `boolean` | `true` | R2. |
| `matchWidth` | `boolean \| number` | `false` | R5; a minimum width. |
| `arrow` | `boolean \| {pointAtCenter: boolean}` | `false` | R6. |
| `offset` | `number` | the arrow's reserve | Gap between anchor and panel, in px. |
| `container` | `HTMLElement \| ((anchor: HTMLElement \| null) => HTMLElement)` | `document.body` | R10. The panel is moved there when it is first shown; never on the server. A Select inside another popup passes the parent of its field. React and Vue take only the function form; the element form is wider and costs nothing. |
| `zIndex` | `number` | from the layer token | R10. Overrides the token. |
| `layer` | `'popover' \| 'dropdown' \| 'tooltip'` | `'dropdown'` | R10. Chooses the layer token: `--ads-popover-z-index` 1030, `--ads-dropdown-z-index` 1050 (Select), `--ads-tooltip-z-index` 1070. Added by the implementation: a number prop cannot name a token. |
| `preventBlur` | `boolean` | `false` | R12. A press inside the panel does not take focus from the anchor (a field-anchored popup). Inputs, textareas, selects and editable content inside the panel still take it. Select passes `true`. |
| `onplacement` | `(placement: PopupPlacement) => void` | — | Called with the placement actually used (physical names, after RTL mirroring and flipping) when it changes. The same value is on the frame as `data-placement`, and the side as `data-side`. Asked for by the Select specification. |
| `panel` | `HTMLElement \| null` (`$bindable`, read it with `bind:panel`) | `null` | The positioned element, for the trigger helper's hover bridge. |
| `onopenchange` | `(open: boolean, info: {source: 'trigger' \| 'content' \| 'dismiss'}) => void` | — | R7, R9. |
| `dismiss` | `{outsidePress?: boolean; escape?: boolean}` | both `true` | R9; Select turns the field blur on itself. |
| `destroyOnHidden` | `boolean` | `false` | R11. |
| `id` | `string` | generated | R14. |
| `class`, `style`, `children` | — | — | The panel frame and its content snippet. |

Helper 1, `popupTriggers` (an attachment for the anchor element): `trigger` list, delays, hover bridge,
`contextMenu` position (R8, R4). Helper 2, a layer registry for nesting (R13): it knows which popups are
open, which one is the topmost (Escape closes that one first), and which popup a press belongs to.

Layer tokens, ordered as the Ant Design token table orders them (checked in the React docs on
2026-11-11): `--ads-popover-z-index` 1030, `--ads-dropdown-z-index` 1050 (Dropdown, Select and the
field-anchored family), `--ads-tooltip-z-index` 1070. Popups with equal z-index stack in the order of
opening, because each panel is appended to its container when it is shown.

## Scope v1.0

- **Ядро (React ∩ Vue ∩ Angular):** R1 to R14 and R16; `autoAdjustOverflow`; `matchWidth`;
  `arrow` as `boolean | {pointAtCenter}`; `destroyOnHidden`; `container` (React and Vue
  `getPopupContainer`; Angular does not document it, but B needs it); the three layer tokens.
- **Дешёвые React-дополнения (≤ 1 день):** `zIndex` (React Tooltip; a few lines over the layer token);
  R15, RTL mirroring (ours; the other components already mirror); the point anchor (React `alignPoint`
  and the Dropdown context menu, Angular has it too, Vue lists only the trigger: on the border, so it is
  decision 4). Estimate: about a day for the three together, under B. `ConfigProvider tooltip.unique`
  (one Tooltip at a time) is not cheap and not needed by the other 13 components, so it stays out of the
  primitive and is decided in the Tooltip specification.
- **Зарезервировано на v1.1:** a public export of the primitive (additive, decision 5).
- **Не берём (React and Vue, не подходит для Svelte):** `align` (an options object of the external
  alignment library, dom-align, behind both implementations; our placement model is R1 and R2 instead,
  and exposing another library's option object would tie our API to it).
- **Не берём (React-only, не подходит для Svelte):** `forceAlign`, and Angular `updatePosition()`: R3
  makes a manual realign unnecessary; `fresh`: it exists because React does not update the content of a
  closed popup, while mounted Svelte content stays reactive, so there is nothing to refresh.
- **Не берём (deprecated names, new library):** `destroyTooltipOnHide`, `destroyPopupOnHide`,
  `onDropdownVisibleChange` and the other names that React 6.7.0 marks deprecated.
- **Не берём (Angular-only):** `Array<string>` placement (see value forms); `nzBackdrop` (a backdrop is
  not part of a popup).
- **Не берём (Vue-only):** `arrowPointAtCenter` (the older boolean next to `arrow`: React's
  `arrow: {pointAtCenter}` covers it); the lower-case `contextmenu` spelling; the Vue Dropdown rule that
  `openChange` is silent after an item click (React reports it with `source: 'menu'`, which is the
  reference); `overlayInnerStyle`, `overlayClassName`, `overlayStyle` (Vue and Angular names for what the
  React `classNames`/`styles` do: decided per component, see the Switch precedent); `Dropdown.Button`
  (a component of its own, later).
## Решения для владельца (all taken on 2026-11-11)

1. **Approach: B, taken 2026-11-11.** Own positioning and a portal: the technique of all three Ant
   Design libraries (see "How the three libraries build it"), with the browser floor of decision 2. C and
   D were weighed and not chosen (see "Approaches"); A was out by decision 2. The maintainer asked to look
   at how Ant Design does it first, and chose after the floor was measured.
2. **Browser floor: taken 2026-11-11: the library's own floor, Chrome 89, Firefox 85, Safari 15.4** (see
   "Measured floor"). The maintainer first chose "wider" between two offered levels (Chrome 125, Firefox
   147, Safari 26, or Chrome 114, Firefox 125, Safari 17), then confirmed the library's own floor, which B
   keeps. The project stated no floor before (the README and the site name no browsers; checked
   2026-11-11), so it goes into the README and the site when the first component on the primitive is
   released.
3. **Vue column: taken 2026-11-11.** Standing permission to read the Vue API from the documentation
   markdown on GitHub (docs text only, never component code), without asking each time. Done for
   Tooltip, Dropdown and Select; Popover (1 KB) was downloaded but not needed.
4. **Borderline scope items:** the point anchor for the context menu (only Dropdown needs it; React and
   Angular document it, Vue lists only the trigger) and RTL mirroring (ours). Proposed: both in v1.0,
   both cheap under B. (`fresh` was on this list and is dropped: it has no meaning in Svelte, see Scope.)
   **TAKEN, as proposed.**
5. **Internal or exported.** Proposed: internal in v1.0, not exported; exporting later is additive
   (CLAUDE.md section 5.4), changing a name after export is not. **TAKEN, as proposed.**

## Consequences of B for other components

- **Modal and Drawer.** A panel in `body` is hidden behind a `<dialog>` opened with `showModal()`, because
  that dialog sits in the browser's top layer, above every z-index. So the Modal specification must **not**
  use the native modal dialog for its layer, or must pass a `container` to the popups opened inside it.
  Modal's own layer stays below the three popup layers.
- **Scoped theme tokens.** A panel in `body` sees only the tokens set on `:root` or `body`. A consumer that
  sets tokens on a subtree passes `container` inside it. This is the remedy the Ant Design Select docs
  give for the same situation (`getPopupContainer`); it goes into the site's text for popup components.
- **Select, Cascader, TreeSelect and the like** pass the parent of their field as `container` when they
  are placed inside another popup (R10), as the React and Vue Select docs advise.

## Implementation notes (2026-11-11)

Files: `src/lib/internal/popup/` has `types.ts`, `placement.ts` (the pure placement math), `layers.ts` (the
registry), `triggers.ts` (the trigger helper) and `Popup.svelte`. Tokens `--ads-popover-z-index`,
`--ads-dropdown-z-index` and `--ads-tooltip-z-index` are in `tokens.css`. Tests:
150 unit tests in four files (`tests/popupPlacement.test.ts`, `popupLayers.test.ts`, `popupTriggers.test.ts`,
`Popup.test.ts`, with the harnesses in `tests/fixtures/`) at 100% of branches, and 48 browser tests in
`e2e/popup.spec.ts` against the lab `e2e/fixtures/PopupLab.svelte` (open at `/#popup`).

**Browsers.** The 48 browser tests pass in Chromium, Firefox 159 and WebKit 27.2 (the builds of Playwright
1.65), run with the Firefox and WebKit projects of Playwright added to the configuration. The maintainer decided
on 2026-11-11 that every browser test runs in all three engines; the Playwright configuration and CI for that
are a separate change and are not part of the commits of the primitive. These are the newest engines: the floor
versions (Firefox 85, Safari 15.4, Chrome 89) had **not** been run when this was written (see "Floor run" below). The first run in WebKit failed one
test, and the fault was the test: it clicked a point that, in WebKit, the wider "Open inner" button made the
inner panel cover.

**Floor run (2026-11-13).** `npm run test:floor` builds the e2e fixtures for the floor and drives them in the engines of
the old Playwright releases (Docker images, `scripts/floor/`): Chromium 90.0.4392.0, Firefox 85.0b5 and WebKit 15.4.
Chromium 90.0.4392.0 stands for Chrome 89: the nearest Playwright build at or above it (the one of Playwright 1.7.0,
Chromium 89.0.4344.0, is an early build of the 89 branch and lacks what shipped in 89, such as the logical border radii and
`forced-colors`). The WebKit is the Linux build of that version, the engine and not Safari. The smoke clicks and types in
the Button, Switch, Checkbox, Input and Select, opens the Select panel under the field and above it at the bottom of
the page, and checks the sizes and that nothing throws. A CSS audit asks each engine, through its own parser, whether it
understands every selector, declaration and media query of the shipped CSS. Result: everything is understood except
enhancements that are meant to be ignored by an engine that lacks them: the forced-colors block (Firefox before 89,
Safari), `color-scheme` (Firefox before 96: the native controls stay light in the dark theme) and `overscroll-behavior`
(Safari before 16: the list of a panel does not hold the scroll of the page at its end). The maintainer confirmed these
three on 2026-11-13; they are the allowlist `ENHANCEMENTS` of `scripts/floor/smoke.cjs`, and a new entry there is a
decision about the floor and goes through this document. Not run: a real Safari 15.4 on
macOS or iOS, touch, and Chrome 89 itself.

**A fourth enhancement (the maintainer, 2026-12-01).** `scrollbar-width`: the time columns of `DatePicker` have a thin scrollbar,
as the React demo has. Chromium 90 and WebKit 15.4 do not know the property (Chrome has it since 121) and show their ordinary
scrollbar; nothing else changes. The same run found that WebKit 15.4 gives a button a margin of its own, which was fixed in
`Button`: it was no enhancement.

**A fifth enhancement (the maintainer, 2026-12-05).** `overflow-anchor`: the virtual list (`specs/vlist.md`, used by `Tree`)
turns the browser's own scroll anchoring off, because it keeps the place itself. An engine without the property (WebKit
15.4) has no such anchoring, so there is nothing to turn off and nothing is lost.

**Since 2026-11-29** the CI runs `npm run test:floor` on every pushed branch (job `floor` of `.github/workflows/ci.yml`),
and a release waits for it. A local run is for reproducing a red job or for a change of the smoke.

What the implementation settled, and what it changed in this document:

- **Following the layout (R3).** Listeners for `resize` of the window, `scroll` in the capture phase of the
  document (it hears every scroll parent, although `scroll` does not bubble), `resize` and `scroll` of
  `visualViewport` when it exists, a `ResizeObserver` on the panel and on an element anchor when it exists,
  and a per-frame check of the anchor's rectangle. All of them ask for one placement per frame. **The
  per-frame check was added after a browser test showed a gap:** an anchor moved by a layout change with no
  event (nothing scrolled, resized or changed its size) left the panel behind. The React documentation
  names this as a limit of its popup ("call `forceAlign`").
- **A leak found by a test, fixed.** Svelte removes only the range of nodes it knows, and the panel had
  been moved out of it, so it stayed in the container after the component was destroyed. The panel now
  removes itself.
- **A border on the frame** shifted the arrow by its width (the arrow is positioned against the padding
  box). The placement now takes the border off, so the arrow still points at the anchor and sits on the
  outer edge of the frame. Found by a browser test with a bordered frame.
- **No flash at the origin.** The panel is `visibility: hidden` until it has been placed once
  (`data-positioned`); a browser test samples every frame.
- **Outside press** is `pointerdown` in the capture phase of the document. A press on the anchor is not
  outside, so a click trigger does not close the popup and open it again. A press in a popup opened from
  inside another one belongs to both.
- **Escape** is one `keydown` listener on the document. It closes the topmost popup only, cancels the key
  when it closed something, and ignores a key that was already handled and an IME composition.
- **Shift along the edge and the arrow after a flip or a shift** are in the pure placement function. The
  anchor's direction (its computed style) decides the RTL mirroring.
- **Motion.** The panel plays an enter and a leave animation and hides when the leave one ends (or after one
  second if it never ends); with `prefers-reduced-motion` there is none and it hides at once.

- **A panel shown again (2026-12-01).** The effect that places the panel runs before the markup takes `hidden` off a panel that
  is shown again, so the first placement measured a panel of no size and the panel stood unadjusted for a frame or two (seen
  by the CI as a range panel past the edge of the window). The placement takes the attribute off before it measures; a browser
  test records every frame of repeated openings.

Still open or not handled:

- The mobile virtual keyboard: `visualViewport` is listened to, but the flip uses the layout viewport
  (`documentElement.clientWidth` and `clientHeight`). Whether it should use the visual viewport on Safari
  15.4 and later is not decided and was not tried on a device.
- ~~A `container` with a CSS `transform`, `filter` or `contain` becomes the containing block of the
  `position: fixed` panel, so the coordinates would be off.~~ Handled since 0.5.1 (decision 13): the panel
  measures where its own containing block starts, so any container works.
- Firefox and WebKit, as above.

## Added for the Tooltip (2026-11-13)

The Tooltip ([tooltip.md](tooltip.md)) is the first component to use `popupTriggers`, and it asked for three small additive
changes (nothing public: the primitive is internal):

- `Popup` takes `rootClass` and `rootStyle` (the positioned element) and `arrowClass` and `arrowStyle` (the arrow). The root
  style is written one property at a time with `setProperty`, because a `style` attribute written by Svelte would wipe the
  transform, the z-index and the sizes that the placement writes on the same element; properties that left the object are
  removed. Since 2026-12-27 the theme of a `ConfigProvider` and the `zIndex` are written the same way, in one place. The arrow gets an outline in `forced-colors: active`, so it does not melt into the page.
- `popupTriggers`: after a tap the browser sends compatibility mouse events (`mouseenter`, then at once `mouseleave`), and
  the second closed what the focus had opened 100 ms before. A `mouseleave` that comes within 800 ms of a touch `pointerdown`
  on the anchor is ignored; a mouse or a pen press does not hold anything open. A tap elsewhere still closes the popup through
  the outside-press rule below (decision 14). Found by a browser test of the Tooltip that watched the tip half a second after
  the tap (`e2e/tooltip.spec.ts`, `e2e/tooltip-touch.chromium.spec.ts`); unit tests in `tests/popupTriggers.test.ts`.

## Added for the Menu (2026-11-17)

The Menu ([menu.md](menu.md)) draws its submenus, its "…" popup and the tips of a collapsed menu on the primitive, and asked for
two small additive changes (nothing public):

- `Popup` takes `shift`, a pair `[x, y]` in px that moves the placed panel after the placement (the Menu's `popupOffset`).
  `x` is mirrored in right-to-left layouts, `y` is not. Two tests in `tests/Popup.test.ts`.
- `Popup` takes `forceMount`: the panel is built, hidden, before the first opening (the Menu's `forceSubMenuRender`). It is
  not built on the server. The panel is moved to its container only when it is shown, so before that it stays where it is
  written, hidden.

What did **not** need a change: the hover bridge and the delays of `popupTriggers` serve the tips of a collapsed menu as they
are; the submenus use their own timer in the Menu, because a child popup is in `document.body`, not inside its parent, so the
pointer going from a popup into the popup of a submenu in it leaves the parent's panel in the DOM. The Menu keeps the chain
open while the pointer is anywhere in it (`specs/menu.md`, Implementation notes).

## Added for the Dropdown (2026-11-30)

The Dropdown ([dropdown.md](dropdown.md)) shows a Menu on the primitive and asked for four additive changes (nothing
public; no change for the other users):

- `Popup` takes `fit`: the room for the panel on its side (`placement.ts`, `room`: from the anchor to the edge of the
  window above or below it, the whole height beside it) is written to `--ads-popup-available-height`, so that a tall menu
  scrolls instead of leaving the window.
- `Popup` takes `adjustAlign`: with `autoAdjustOverflow` an aligned panel that sticks out along the edge takes the other
  alignment (`bottomLeft` to `bottomRight`) when that sticks out less, and is moved into the window if both do. Without it
  R2 stays: an aligned placement only flips. A dropdown at the right end of a header needs it; React turns its context menu
  there the same way (measured, `dropdown.md`). The `Select` takes it too since 2026-12-03 (a list of 320 px on a screen of
  320 px left it by 41 px).
- Added 2026-12-04 ([narrow-screens.md](narrow-screens.md)): `Popup` takes `keepInNarrowWidth`: on a viewport narrower than
  400 px the panel is kept inside its width, along the main axis too, so a panel that fits on neither side of its anchor lies
  over it (`placement.ts`, `keepInWidth`). The popups of the `Menu` take it. And a `matchWidth` given in numbers is not taken
  past the width of the viewport (the width of the anchor still is). Tests: `tests/popupPlacement.test.ts`, `e2e/phone.spec.ts`.
- Added 2026-12-30 for the pickers ([date-picker.md](date-picker.md), P8): `Popup` takes `keepInHeight`, a number of px. It acts only
  where the anchor stays on the screen (`data-fixed`): the room on the side of the panel is written to
  `--ads-popup-available-height`, as with `fit`, and with less than that number the panel is given the height of the window less
  the gap to its edge, and lies over the anchor if it must. The side is chosen for the whole height: what is scrolled away in
  the element marked `data-ads-popup-scroll` counts. The property goes when the panel closes. Tests: `tests/Popup.test.ts`,
  `tests/popupPlacement.test.ts`, `e2e/date-picker.spec.ts` ("a low screen").
- `Popup` takes `owner`: an element that belongs to a panel placed at a point (the area of a context menu): a press on it
  is not outside, and a popup that holds it is the parent.
- `popupTriggers` takes `within`: with the hover trigger, after the pointer left the anchor or the panel the page is
  watched, and while the pointer is on a node that `within` names (a popup opened from the panel, as a submenu) the popup
  stays (since 2026-12-27 a popup opened from the panel needs no `within`, see "Found by reading the code"); leaving it, or leaving the window from it, closes after the leave delay. The Menu keeps its own handling of its
  own submenus.

Tests: `tests/popupPlacement.test.ts`, `tests/popupTriggers.test.ts`, `tests/Dropdown*.test.ts`, `e2e/dropdown.spec.ts`.

## The trigger (2026-12-10, before the Popover)

Tooltip and Dropdown each had their own copy of the same mechanism: follow the first element of the wrapper, find what
takes focus in it, and put ARIA attributes on that element. The Popover is its third user, so it was moved into the
primitive on a separate branch first (`specs/popover.md`, Q1, the maintainer's decision of 2026-12-10). `trigger.ts`:

- **The wrapper** is a `<span>` with `display: contents` and the attribute `data-ads-trigger`.
- `firstElementIn(wrapper)`: the first element, **looking through the wrappers of other popups**. Before, a Tooltip around a
  Dropdown (or two Tooltips on one button) was placed at the inner wrapper, which has no box: the panel stood at the
  corner of the page. Now both find the button. Only wrappers are looked through: a plain `<span>` around a disabled button
  stays the trigger (the Tooltip advice for such buttons).
- `trackTrigger(component, onread)`: an attachment for the wrapper that reports the element and its focus target (the
  `focusableIn` rule of the overlay primitive) now and after every change of the children, of an `href` or of a `tabindex`;
  a text-only child warns in development with the component's name.
- `linkAttributes(target, { set, add })`: `set` puts an attribute only where the consumer set none and takes it away only if
  it still has our value (Dropdown: `aria-haspopup`, `aria-expanded`, `aria-controls`, `id`); `add` merges an id into a
  list of ids and takes away only that id (Tooltip: `aria-describedby`). Both repair a rewrite by the consumer's markup.

Changed for the Tooltip: the element that gets `aria-describedby` is now found by `focusableIn`, like the Dropdown's. The
only case that differs is a trigger whose only focusable element is disabled (a `<label>` around a disabled checkbox): the
description goes on the disabled input instead of the label, which is the element a screen reader reaches.

**The trigger of a panel placed at another element (2026-12-10, found on the Popover page).** With `anchor`, the panel of a
Tooltip or a Popover stands at that element, while its trigger stays the child of the wrapper. The layer knew only the
anchor, so a press on the trigger was a press outside: it closed the panel, and the click right after opened it again,
and a `click` trigger could never close it. A layer now also has an `owner` (`Popup` passes its `owner` prop to it), and a
press inside the owner is not outside; the Tooltip and the Popover give their wrapper as the owner when `anchor` is set.
Without an anchor the owner still stands in for it (the point of a context menu). Tests: `tests/Tooltip.test.ts`,
`tests/Popover.test.ts`.

## A popup with no triggers stays on a press outside (2026-12-11, maintainer's decision)

**The problem.** A Tooltip, a Popover or a Popconfirm with `trigger={[]}` is opened only by the page, but a press anywhere
outside still closed it: a tip given `open` for good vanished at the first press on the page, and a button of the page that
toggled it could not close it (the press closed it, the click right after opened it again). The Dropdown already had the
rule (`specs/dropdown.md`, 2026-11-30).

**The rule.** With an empty `trigger` the Tooltip, the Popover and the Popconfirm give `dismiss={{ outsidePress: false }}`.
`Escape` still closes them (WCAG 1.4.13) and is reported by `onopenchange(false)`; otherwise the parent closes them. With
any trigger nothing changes, so a button outside such a popup sets `open` to a value rather than flipping it.

**With it, the shift along the edge (R2, R3).** A panel without an alignment was moved into the viewport even when its anchor
had been scrolled out of it, and stayed at the edge of the window. A popup that no press closes would have stayed there for
good. The shift now stops at the anchor: the panel leaves the screen with it; with a part of the anchor still on the screen
nothing changed. Tests: `tests/popupPlacement.test.ts`.

A popup whose anchor stops being drawn is the next section.

## A panel whose anchor is not drawn is out of sight (2026-12-12, maintainer's decision)

**The problem.** The panel lives in the body and reads the rectangle of its anchor every frame. A Modal that closes keeps
its content with `display: none`; the anchor then reports a rectangle of zeros, and the panel went to the top left corner of
the page and stayed there: a tip with `trigger={[]}` after the Modal was closed, a Popover or the question of a Popconfirm
after a Modal that closed by itself (the answer of a server).

**The rule (R3).** While the anchor has no box (`getClientRects()` is empty: `display: none` on it or above it, or it left
the page) the panel is hidden. For a panel at a point the element it belongs to (`owner`) is asked.

- **Hidden, not closed:** `open` stays, nothing is reported, the panel comes back with the anchor. Closing would change the
  state of the parent and lose what the user had open.
- While hidden it is not in the layer stack: an `Escape` or a press is for what the user sees.
- `visibility: hidden` keeps the box, and the panel: a button of a table row is often hidden that way until the pointer is
  on the row, also while its question is open. A button hidden on the same occasion with `display: none` takes its panel along.
- An element with `display: contents` has no box and cannot carry a panel (the panel was in the corner before).
- An engine that lays nothing out (jsdom) hides nothing: the page itself has no box there.

Tests: `e2e/popup.spec.ts` ("an anchor that is not drawn"), `tests/Popover.test.ts`.

Tests: `tests/Tooltip.test.ts`, `tests/Popover.test.ts`, `tests/Popconfirm.test.ts`, the Tooltip page in
`docs/e2e/site.spec.ts`.

## Added for the Popconfirm (2026-12-10): the dialog of a card, the key that opened a popup

- **The dialog of a card** (`dialog.ts`, `specs/popconfirm.md` Q1): a component built on Popover gives the card its role,
  its name, its description and `disabled` through a context; Popover takes it and hides it from what it renders, so a
  Popover inside the content is a plain one. No prop of Popover changes.
- **An Escape older than the popup is not for it** (R9). A handler of an Escape may open a popup (the Table example: Escape in
  an edited row asks with a Popconfirm), and the same event goes on to the listener of the layers on `document`, which closed
  the new popup at once (Chromium and WebKit; the site test caught it). The registry keeps the time each popup joined and
  ignores a key whose `timeStamp` is not later, as the overlay stack does (`specs/overlay.md`, O4). The key is then not
  cancelled and closes nothing below. `tests/popupLayers.test.ts` fails without it.

## A gap from the edge of the viewport (2026-12-11, maintainer's decision)

A panel moved along the edge (an unaligned placement, `adjustAlign`, `keepInNarrowWidth`) used to stop at the edge itself: on a
phone the card of a Popconfirm next to a button near the left edge started at x = 0, its corner and shadow against the edge.
It now stops `EDGE_GAP` = 8 px from it (`placement.ts`). A panel wider than the viewport less the two gaps keeps what is left
on each side (it is centered), and one wider than the viewport starts at 0 as before (a Select list as wide as the phone). The
arrow still points at the anchor (clamped to its own margin in the corner). Every popup takes it: Tooltip, Popover,
Popconfirm, Dropdown, Select, Menu, DatePicker, TimePicker. Tests: `tests/popupPlacement.test.ts`, `e2e/popup.spec.ts`.

## The arrow (changed 2026-11-13 and 2026-11-14, after the Tooltip was looked at)

What the maintainer saw in the Tooltip, in the order it was found, and what the primitive does now:

- **The arrow was a whole rotated square behind the frame**, and a frame with a translucent background showed the other half
  through it as a darker diamond inside the box (pixel values 5 against 38).
- **An aligned arrow in the middle of a one-line tip.** The arrow of an aligned placement stood 16 px from the aligned edge,
  and a tip beside the trigger is one line high, 32 px, so `rightTop`, `right` and `rightBottom` looked the same. The placement
  math takes a second distance, `sideEdge`, for panels beside the anchor.
- **A gap between the arrow and the box at the corner.** With the arrow close to the edge a straight triangle with a flat base
  starts inside the curve of the rounded corner, where the edge of the frame curves away from it. Two fixes were tried and
  rejected by the maintainer: a square corner next to the arrow, and an arrow so far from the edge that its base stands past
  the curve (radius + 2 px), which puts it in the middle of a one-line tip again. The maintainer then showed the Ant Design
  Vue demo, where the same arrow stands near the top with round corners, and asked why that works.
- **Why it works there (measured on the public demo, 2026-11-14, Ant Design Vue 4.x).** The tip has the same radius (6 px), padding
  and height (34 px) as ours, and the arrow has the same size (16 px wide at the base, about 7 px high), 10 px from the edge
  for `rightTop` (14 px from the left for `topLeft`). What differs is the **shape**: it is not a straight triangle but a soft
  bump, with a rounded tip (radius about 2 px) and concave edges that flare out into the edge of the frame at the base. The
  flare flows into the curve of the rounded corner, so there is no notch and no flat base to leave a gap.

What the primitive does now:

- The arrow is drawn as that bump (tip radius 2 px, flare radius 3 px, 16 px at the base, 7.2 px high), once, for all four
  sides, as a `clip-path: path()` of a box of 19 x 8.5 px (Chrome 88, Firefox 71 and Safari 13.1 and later). The size
  token `--ads-popup-arrow-size` is gone: the shape is fixed.
- The middle of an aligned arrow is at **the corner radius + 8 px** from the aligned edge above or below the anchor, and at
  **the radius + 7 px** beside it (14 and 13 px at the radius 6), never closer than 8 px to the end of the edge. Above or
  below the anchor 14 px is what the Vue demo has; beside it the Vue demo has 10 px, and the maintainer saw that on a tip with a
  translucent edge the bump then sits too low or too high, close to the corner, and looks like a separate piece
  (2026-11-14, `rightBottom`): moved 3 px toward the middle, to 13 px. The popup reads the largest corner radius of the frame and of the boxes inside it (`cornerRadius()`), so a rounder
  corner moves the arrow further from the edge. The corners keep their radius.
- **A hairline of the page between the arrow and the box at a fractional pixel ratio** (125%, 150%) in Chromium, Firefox
  and WebKit: the edge of the box and the base of the shape are put on pixels by different rules and miss each other by a device
  pixel. A computed overlap did not work, because Firefox paints the box one device pixel away from where it says it is. The
  base of the shape now goes **one CSS pixel into the frame always** (only the base; beside it the frame has its rounded
  corner), which is hidden where the frame and the arrow have the same opaque color; a translucent color shows it as a slightly
  darker line. For that the default light background of the Tooltip is the opaque `#262626` (the 85% black of Ant Design over
  a white page). Tried and dropped: a straight triangle (clipped, or made of borders, which Firefox draws as two polygons and
  leaves a faint line along the axis at a fractional ratio).
- In forced colors the arrow is filled with `CanvasText`, the color of the border of the box.

Tests: `tests/Popup.test.ts` (the offset for the radii 0, 4, 6 and 8, above and beside the anchor, and a radius on the box
inside the frame), `tests/popupPlacement.test.ts` (`sideEdge`), `e2e/popup.spec.ts` (the distance from the edge, the one pixel into
the frame), `e2e/tooltip.spec.ts` (the distance for each aligned placement at the radii 4, 6 and 8, the corners keep their radius, and
"the arrow and the box are one piece": pixels at the base, in three engines at the pixel ratios 1, 1.25, 1.5, 2 and 3), and the site
test of the placement demo (the arrow of each of the 12 placements).

## Dismissal on a touch screen (decision 14, 2026-11-13)

**The problem.** The outside press was decided on `pointerdown`. A finger that goes down to scroll the page
is also a `pointerdown`, so on a phone an open Select closed at the first touch of a scroll. The maintainer
saw it ("the list disappears when I scroll; in the other libraries it stays until I choose or tap somewhere").
Reproduced on an emulated phone: a touch swipe outside the list closed it before the page moved.

**Decision (maintainer, 2026-11-13).** A mouse or a pen is unchanged: the press is decided on `pointerdown`. A touch is
decided on `pointerup`, and only if it was a tap:

- the finger comes up within 10 CSS pixels of where it went down;
- the browser did not take the touch for scrolling (`pointercancel` ends the press; a scroll gesture is a
  `pointercancel` in every engine);
- no second finger went down meanwhile (a pinch or a scroll with two fingers is not a press).

The popups that count as "outside" are fixed at `pointerdown`, not at `pointerup`, so a node that was
re-rendered under the finger is not taken for an outside one; a popup that closed in between is not asked
again. A touch inside a popup, or on its anchor, is not tracked at all. The listeners for the touch are added
when a touch goes down outside and removed when it ends, so there are still two document listeners while a
popup is open and nothing happens on a mouse move.

**Not taken:** closing on `scroll` (the list should follow the page, decision 13); a longer or shorter slop
(10 px is what the common touch UIs use, and a tap rarely moves more); waiting for `click` (a click is not sent
for a tap on a non-interactive area in every browser).

## Following the page scroll (decision 13, 2026-11-12)

**The problem.** With the panel `position: fixed` and the placement redone in JS after each `scroll` event,
the field moves with the page at once and the panel only one frame later. The maintainer saw it as a list
that jerks while the page scrolls under an open Select.

**Measured** (2026-11-12, Chromium 158, a scroll gesture driven through the DevTools protocol, so the
compositor scrolls as it does under a trackpad; every composited frame was recorded and the painted gap
between a blue "field" and a red "panel" was read from the pixels; the gap at rest is 9 px):

| Method | Frames with both visible | Frames whose gap was not 9 px | Worst error |
|---|---|---|---|
| `position: fixed`, JS placement after `scroll` (0.5.0) | 40 | 37 | 5 px |
| `position: absolute` in page coordinates | 40 | 0 | 0 px |
| CSS anchor positioning, no JS | 40 | 0 | 0 px |

The same kind of check on the public demos of the three libraries (geometry at each `scroll` event, 14
wheel steps of 50 px): the React and Vue panels were 0 px from where they belong at every event; the
Angular panel (CDK overlay, fixed container, reposition on scroll) was 50 px behind at every event and caught
up two frames later, exactly like 0.5.0. This reading of the geometry at the event is not a painted frame
(it also shows an error for CSS anchor positioning, which the compositor corrects), so only the recorded
frames above are used as proof.

**How the others do it** (public documentation and, once, source: the maintainer allowed a one-time look on
2026-11-12 for this question only; nothing was copied, the ideas are stated here in words).
React and Vue place the panel `position: absolute` in a wrapper in `body`, with coordinates that include the
scroll of the page, so a page scroll moves it for free; they re-align on `scroll` of the window and of every
scrolling ancestor of the anchor, and on resize. Angular's overlay container is fixed over the window and its
`reposition` scroll strategy re-applies the position on every scroll event, which its documentation says
costs scrolling performance.

**Decision (maintainer, 2026-11-12): do A and B, defer D.**

- **A. Same space as the anchor.** The panel is `position: absolute` and is placed with the offset between the
  anchor and where its own containing block starts. That offset is measured, not assumed: the rectangle of
  the panel minus the translation applied last. So it holds for a `body` that is positioned or has a margin,
  and for a `container` with a `transform`, `filter` or `contain` (the old note in "Still open").
- **The exception.** An anchor that does not move with the page (a point anchor with no `owner`, see decision 15, or an
  element inside a `position: fixed` ancestor, or inside one that is stuck, see decision 16) gets a `position: fixed` panel (`data-fixed`), so the panel stays with it.
- **B. Cheaper placement.** The panel stays at `left: 0; top: 0` and is moved with `transform: translate()`,
  so measuring its natural size needs no write and no forced layout; nothing is written when the placement did
  not change (a change below 0.01 px is noise); the translation is rounded to a device pixel, where a layout
  would have snapped `left` and `top` (a fractional transform blurs text). The panel is `width: max-content`
  with a `max-width` of the viewport, which is what shrink-to-fit gave a fixed panel, so a narrow positioned
  `container` does not make it wrap.
- **What it does not fix.** An anchor inside a scrolling element (or inside a fixed one that scrolls, such as a
  modal wrapper) is still followed by JS after each `scroll`, one frame behind. The same is true of the React
  and Vue popups.
- **D reserved for v1.1+ (CSS anchor positioning).** It would remove that last lag and the per-frame
  rectangle check, as an additive enhancement behind a feature test, with the JS placement staying the
  baseline. Not taken now: it needs two code paths to test in every engine, and `onplacement`, the arrow after
  a flip and the size limits are known only to the JS. Support is real in the engines of 2026 (Chrome 158,
  Firefox 159 and WebKit 27.2 all answer `CSS.supports` for it) but absent at the library's floor.
- **C (close on scroll) is not taken:** none of the three libraries does it by default.

**Source consulted** (the section the project rules ask for when the source of Ant Design was read).
Date 2026-11-12; question: how the popups of the three libraries follow the scroll of the page; allowed by the
maintainer for this question only. The technique, a panel in page coordinates, was already visible in the black-box
measurement of the public demos (a `position: absolute` panel in a wrapper in `body`) before any source was opened.
Read, by the main session (there was no separate reader), and deleted afterwards: the scroll watcher and the
collection of scrolling ancestors in the React trigger package, the key lines of its alignment hook, and the
reposition scroll strategy and the exact-position part of the connected position strategy of the Angular CDK.
Confirmed: React and Vue listen to the scroll of the window and of the scrolling ancestors of the anchor and align
again; Angular applies the position again on every scroll event. Different in ours: a `transform` with a measured
origin, no write below 0.01 px, rounding to a device pixel, a fixed panel for fixed anchors and points, and a
`max-width`. Nothing was copied.

**Select, found while checking this.** The list had `overscroll-behavior: contain` always, so with the cursor
over an open list that does not scroll the wheel did not move the page in Chromium and WebKit (Firefox did).
The property is now applied only while the list really scrolls (`data-scrollable`, measured after each
change of the options and once more in the next frame). Behavior of a list that scrolls is unchanged.

## Keeping a panel inside what its container shows (2026-12-24, agreed by the maintainer)

A panel was kept inside the window only, so in a `container` with `overflow: auto` or `hidden` it could open past what the box
shows and be clipped. Found by an outside review of the ConfigProvider page (2026-12-19, B2 and B3 of
`specs/three-views/config-provider/blocks.md`). `internal/popup/area.ts` finds the visible area, `placement.ts` places in it.

**Measured before the change** (Chromium, Firefox and WebKit agree within 2 px; a box of 260 x 160 px with
`overflow: auto`, in the middle of the window, as the `container`):

| Panel | Side taken | Cut off |
|---|---|---|
| Select, field 110 px from the top of the box | below | 60 of 74 px |
| Tooltip, button 4 px from the top | above | 40 px at the top (all of it), 27 to 29 px at the left |
| Popover with a long text | above | all of it; 53 px at the left, 125 px at the right |
| DatePicker | below | 232 px at the bottom, 44 px at the right |
| DateRangePicker | below | 189 px at the bottom, 332 px at the right |

**K1. The visible area** is the window cut by every ancestor of the panel that really clips it. It takes the place of the
window in the flip, in the shift, in the gap of 8 px (`EDGE_GAP`) and in the room for `fit`.

- The walk starts at the panel and follows containing blocks, not parents. An absolute panel is clipped by its containing
  block and by what is above that; a box between the two that has no position does not clip it. A fixed panel is clipped only
  from an ancestor that holds fixed elements (`transform`, `filter`, `perspective`, `contain`, `will-change`), if there is one.
- A box clips when its `overflow` is not `visible`, on each axis by itself (`overflow: clip` may be on one axis), or when it
  has paint containment. The area is its padding box without the scrollbars.
- The `overflow` of `html`, and of `body` when the browser hands it to the window, is the window's and clips nothing itself.
- Not counted: `clip-path`, `mask`, and a `container` scaled by a `transform` (its sizes are not converted today either).

**K2. A panel in the body does not change.** With `document.body` as the container the area is the window and no ancestor is
read: the same numbers as before, at no cost.

**K3. Neither side fits.** The side with more room is taken; when they are equal, the requested one. **One exception:** when
the box scrolls and the part that sticks out at the start (above; to the left, or to the right in right-to-left) could not be
reached by scrolling, the other side is taken: a panel past the end of a scrolling box can be scrolled to, one before its
start cannot. Without the exception a DatePicker in the lower half of a low box would open upwards and lose the header with
the month buttons for good. A box with `overflow: hidden` has no exception.

**K4. The panel follows.** The area is measured again at every placement (a scroll of any ancestor, a resize) and when a
clipping box changes its size. An open panel may therefore change its side while the box scrolls, as it does at the edge of
the window. A panel whose anchor was scrolled out of the box leaves with it (R3). A change of only the `overflow` of a box, with no
change of any size, is seen at the next placement.

**K5. Width.** The panel is not wider than the narrowest clipping box, or the window if that is narrower. The width of the
box is used, not the part of it on the screen, so a panel does not shrink while the page scrolls the box out of sight.

- The width of the anchor stays the minimum (`matchWidth`); a number is limited by the box as it is by the window.
- Content that cannot shrink keeps the width it needs, up to the window. Measured at 260 px: Tooltip, Popover, Popconfirm,
  Select, Dropdown, DatePicker and TimePicker fit; the content of DateRangePicker stuck out of its frame by 116 px. It gets
  the 376 px it needs, and the box scrolls to the rest.
- `keepInNarrowWidth` (Tabs) starts below 400 px of this width, not only of the window. `turnSide` (Tooltip, Popover, Popconfirm)
  and `keepInWidth` (Menu) have no such limit and count with the area of K1 ("Another side when neither has room").

**K6. `autoAdjustOverflow={false}`** neither flips nor shifts, in a box as in the window: the panel stays where it was asked
to be, and may be clipped. The limits of K5 and the room for `fit` still apply, as those of the window do today.

**Stays a limitation.** A panel higher than the box is still cut: a Dropdown and a Menu scroll inside (not below 120 px), the
list of a Select keeps its `listHeight`, a calendar its height.

**Tests** (`e2e/popup-box.spec.ts`, written first and red without the change, three engines; the numbers in
`tests/popupArea.test.ts` and `tests/popupPlacement.test.ts`): a Select at the bottom of a box; a Tooltip at the top; nested
boxes, the inner or the outer one clipping; a box without a position that does not clip; a fixed panel; one axis of
`overflow: clip`; `overflow` on `body` and `html`; a scroll and a resize of the box with the panel open; right-to-left;
neither side fits, with `auto` and with `hidden`; the width of a Popover and a DateRangePicker;
`autoAdjustOverflow={false}`; a panel in the body at the same coordinates as before.

## Страница на сайте

None: the primitive is internal. Each component built on it documents its popup props on its own page.

## Found by reading the code (2026-12-27)

The code of the primitive was read line by line together with its callers. Eight faults were fixed; each has a test that failed before
the fix (`e2e/popup-cases.spec.ts` in the three engines, and the unit tests named below). "Way" is which of the five ways of choosing test
cases (rules for AI assistants, 9.1) should have found it.

| Place | Fault and its root | Now | Way |
|---|---|---|---|
| A10 (H1 F2 S2 R1) | From a card opened by hover nothing could be chosen with the mouse in a `Select`, a `DatePicker` or a card opened from it: `popupTriggers` knew of popups opened from the panel only when the owner gave `within`, and only two owners did | the registry answers (`isInsidePanel`), for every owner, for the pointer and for the focus | states: one more step after the opening |
| A12 (H1 F2 S2 R3) | The same with a finger: the events of the mouse that follow a tap were ignored on the trigger, not on the panel | every close by the pointer ignores them, after a tap on the trigger, on the panel or on what was opened from it | states, with touch |
| A16 (H1 F3 S2 R1) | In a shadow root a press in a panel closed it: a listener on the document sees the host in `event.target` | the first node of `composedPath()`, and `holds`, which goes on from a shadow root to its host, so a web component inside a panel is inside too | groups of values: where the page is mounted |
| A22 (H2 F2 S1 R1) | A `Tooltip` on an `<svg>` was never shown, with no warning: `firstElementIn` took only an `HTMLElement` | any element is a trigger | groups of values: the kind of the child |
| B4 (H2 F2 S2 R1) | A change of the theme of a `ConfigProvider` moved an open card, and took the layer, the shadow and the `zIndex` from a closed one: the theme was a `style` attribute on the element that the placement writes to | one writer, one property at a time (`writeStyles`): theme, `zIndex`, `rootStyle` | pairs: theme and an open panel |
| B4 (H2 F2 S2 R1) | `trigger={['focus', 'click']}`: one press opened by its focus and closed by its click | the click of the press that opened it is left out; a click with no pointer behind it (Enter) is not | pairs of triggers |
| B7 (H2 F3 S1 R1) | A submenu of the `Menu` disappeared though the application kept its key in `openKeys`: `open` was given one way, and the panel closed itself | a function binding, as in the other owners | the chain of a controlled value |
| C1 (H2 F3 S2 R1) | With `preventBlur` an editor with `contenteditable="plaintext-only"` could not take the focus | every value but `false` | groups of values |

- **The styles are written by an attachment**, not by an effect of the component: it runs before the effects of the content, and a `Tag` reads its
  background when it is drawn to choose the color of its text.
- **Shadow roots are not a promise of the library.** The presses and what was opened from a panel are right in an open root. The rest was
  not checked: many components read `document.activeElement`, which is the host for a page inside a root.
- **The same root elsewhere:** `openOverlay` gave the focus back only to an `HTMLElement`, so a `Modal` or a modal `Drawer` opened from an `<svg>` with a `tabindex` lost
  it; fixed (`tests/overlay.test.ts`).
- Unit tests: `tests/popupTriggers.test.ts`, `tests/popupTrigger.test.ts`, `tests/popupLayers.test.ts`, `tests/Popup.test.ts`, `tests/MenuPopup.test.ts`.

## Quality matrix

| Row | Status | Where |
|---|---|---|
| WAI-ARIA | n/a | no role of its own: the component gives the role and the name (R14), and its own tests check them |
| Forced colors | test | `e2e/forced-colors.spec.ts` (the Tooltip and Popover cases): the arrow, the only thing the primitive draws; the box is the component's |
| IME | n/a | it has no text input of its own |
| Touch | test | `e2e/popup.spec.ts` and `e2e/popup-cases.spec.ts` (emulated touch, three engines) and `e2e/popup-touch.chromium.spec.ts`: a tap outside closes, a scroll does not, a tap in a popup opened from a hover card keeps the card. A real touch device is **not checked** |
| Browsers | test | `e2e/popup.spec.ts`, `e2e/popup-box.spec.ts` and `e2e/popup-cases.spec.ts` (Chromium, Firefox and WebKit) |
| Browser floor | test | `npm run test:floor`: no check of its own; the Select, Tooltip, Popover and Dropdown checks of `scripts/floor/smoke.cjs` open it, place it and close it |
| Screen reader | n/a | no speech of its own; the Orca tests of Select, Tooltip and Dropdown cover what it holds |

## Список тестов (planned)

Each item is at least one test; the test name is the item. Unit tests in jsdom where possible, the rest
in Playwright (`e2e/popup.spec.ts`).

- R1: every one of the 12 placements puts the panel on the right side and edge of the anchor (e2e).
- K1 to K6: a panel in a box that clips it ("Keeping a panel inside what its container shows").
- R2: flips at the edge on each axis; shifts along the edge for an unaligned placement; an aligned one
  only flips; `autoAdjustOverflow={false}` neither flips nor shifts (e2e).
- R3: stays attached after a page scroll, a scroll of an ancestor, a resize of the window, and a change
  of the size of the anchor and of the panel (e2e).
- R3 (decision 13): at every `scroll` event of the page the panel is where it belongs, with no repositioning
  step in between (e2e, three engines; it fails with a fixed panel); a fixed anchor and a point anchor with
  no owner keep a fixed panel; a `container` that is positioned, or has a `transform`, still gets a panel next to the anchor;
  nothing is written when the placement did not change; a change below 0.01 px is not written.
- R4: element anchor, point anchor, `null` anchor renders nothing.
- R4 (decision 15): a point with an owner moves with it (a scroll of the page and of a box, a layout change), is fixed with a
  fixed owner, keeps its place while the popup is closed; it closes once when the point leaves the window or the box, and
  not at the edge; a parent that refuses is asked once for each time.
- R5: `matchWidth` `true`, a number smaller and larger than the anchor, `false`; the width is a minimum.
- R6: arrow points at the anchor on every placement, after a flip, with `pointAtCenter`.
- R7: `open` controls; `onopenchange` is called once per change with the right `source`; no call for a
  change made by the parent.
- R8: each trigger and combinations; delays; the pointer crosses the gap to the panel; empty trigger list.
- R9 (decision 14): a touch closes a popup only as a tap, on `pointerup`: a swipe, a second finger and a
  `pointercancel` do not; a tap inside the panel or on the anchor does not; a mouse and a pen close on
  `pointerdown` as before; the touch listeners come and go with the touch (unit, in jsdom; a real swipe in
  Chromium and a tap in all three engines, e2e).
- R9: outside press, Escape, field blur close; a press inside does not; a press inside a nested popup
  does not close the outer one.
- R10: not clipped by `overflow: hidden`; above the page content; `container` as an element and as a
  function (the panel is inside it); `zIndex` overrides the token; the three layer tokens keep their
  order; popups of equal z-index stack in the order of opening; nothing is moved on the server.
- R11: enter and leave animation runs; none under `prefers-reduced-motion`; closed content stays
  mounted, and `destroyOnHidden` removes it.
- R12: opening does not move focus; a press inside the panel does not blur a field-anchored popup.
- R13: Escape from the inside closes the inner popup first; the layer registry reports the topmost popup
  and forgets a popup that closed or was destroyed.
- R14: the `id` is stable and reaches the panel; the consumer's ARIA attributes can refer to it.
- R15: placements mirror with `dir="rtl"` (e2e).
- R16: renders on the server without touching the DOM.
- Layout: opening and closing does not move the anchor or its neighbors (e2e, anchors of different
  widths).
- Axe: a popup with a labelled panel in open and closed state.
- Mutation testing: `npm run test:mutation` for the primitive's source file once it exists.

## Решения и обоснование

- The primitive is written once, before Select, because the same code would otherwise be copied into 14
  places and rewritten when Tooltip and Dropdown start. Table also needs Select (through Pagination), so
  Select comes before Table.
- **Why B** (2026-11-11): it is the technique all three Ant Design libraries use, it keeps the whole
  library on one browser floor (Chrome 89, Firefox 85, Safari 15.4) where D would raise it to Chrome 114,
  Firefox 125, Safari 17, and it adds no dependency. The price is accepted: the most code of the four
  (measuring, portal, layer registry), the Modal constraint and the scoped-token note above, and tests
  that need a real browser for geometry, in all three engines (see "Implementation notes").
- **Decision 13** (2026-11-12): the panel follows the page scroll without a repositioning step (A and B above);
  CSS anchor positioning is deferred to v1.1+ by the maintainer, who also allowed a one-time reading of the
  Ant Design source for this question; on 2026-11-13 the project rules turned it into a standing permission to
  study single mechanisms, on conditions (the decision first, nothing copied, a record in the specification).
- **Decision 14** (2026-11-13): on a touch screen an outside press is a tap, decided on `pointerup`, so a list
  stays open while the page is scrolled with a finger (see "Dismissal on a touch screen"). Public traces and a
  black-box look at their behavior only; no source was read for this.
- All code is independently authored for Svelte. Ant Design implementation source was not used for the
  requirements and the primitive's design; it was read once afterwards for one question (see "Source consulted"
  under decision 13). No code and no documentation text is copied: the requirements above are paraphrased from the public API tables and
  notes. API inspired by Ant Design (MIT); the implementation is original for Svelte.

## Implementation notes (2026-12-24): the three views check

- `arrow={null}` means the default arrow; it threw before (found with Tooltip, Popconfirm and Dropdown).

## Another side when neither has room (`turnSide`, 2026-12-24)

Decided by the maintainer for `Tooltip`, `Popover` and `Popconfirm`. A panel asked for at the left or the right, with room on neither side, was past the edge of the window (74 px
for a card at 500 px, 95 px for a tip at 390 px); below 400 px a card lay over its button. Measured as black boxes: React 6.7.4 and Vue 4.2.6 lay the panel over the button,
MUI and Mantine leave it past the edge. Ours, with `autoAdjustOverflow`, in this order:

1. the side asked for; 2. the opposite one; 3. above, else below, centered, if it fits there; 4. with room nowhere, the side of step 2, moved into the width of the window, over
the anchor.

In a `container` that clips the panel, the box takes the place of the window in every step (K1). Step 3 comes before the choice of K3: that one is left for a panel with room nowhere.

A panel that fits is not moved. `keepInWidth` is step 4 alone, at any width: the popups and the tips of the Menu take it (`specs/menu.md`); `keepInNarrowWidth` stays for the Tabs.

An aligned panel (`bottomRight`) is also moved along the edge into the window; before, it only flipped (R2). A panel leaves with an anchor that was scrolled out (R3). The Dropdown and the
fields keep their own rules. `turnSide` replaces `keepInNarrowWidth` in the Popover. Tests: `tests/popupPlacement.test.ts`, `e2e/room.spec.ts`.

## A point moves with its owner (decision 15, 2026-12-28)

**The problem.** A point was kept in the coordinates of the window, so an open context menu stayed on the screen while the
page scrolled its element away from under it.

**Decision (maintainer, 2026-12-28).** A point given together with an `owner` belongs to the owner.

- Its distance from the top left corner of the owner is taken once, when the point is given, and the place of the point is
  counted from the owner after that. Everything of R3 and decision 13 then holds for it: a page scroll moves both in the same
  frame, the rest is followed as for an element. The panel is fixed only when the owner is.
- When the point leaves the visible area of the owner (the window cut by the boxes that clip it, as in K1), the popup closes
  with `source: 'dismiss'`. This is asked for once each time the point leaves; a parent may refuse, and the panel then stays with the
  owner.
- A point with no owner stays on the screen, as before. An element anchor never closes a popup by leaving the view.

**Not taken:** closing at the first scroll, as the context menus of the three Ant Design libraries do (measured,
`specs/dropdown.md`, "Black-box observations"): a touch of the wheel would lose the menu, and our other panels follow their anchor. No
source was read for this. Only the Dropdown gives a point. Tests: `tests/Popup.test.ts` ("a point with an owner") and
`e2e/dropdown.spec.ts` ("a context menu").

## An anchor that is stuck (decision 16, 2026-12-28)

**The problem.** An anchor in a `position: sticky` header stays on the screen while the header is stuck, and its panel, in the page
since decision 13, went with the page until the next placement. **Measured** in Chromium, frames recorded while the wheel scrolls by
60 px a step: the panel was 60 px off, over its anchor, in 25 of 51 frames.

**Decision (maintainer, 2026-12-28).** While an element is stuck to the top or the bottom of the window, it counts as fixed, and the panel is fixed
too. It is asked at every placement, so the panel goes back to the page when the header is let go: before it sticks, and at the end of
the block it is in. An element that sticks inside a box that scrolls moves with the page and does not count, nor does one that
sticks only to the left or the right. A panel whose `container` is inside the stuck element moves with it already and stays `absolute`.

**What it does not fix.** In the step of the scroll in which the header sticks or is let go, the panel is off by a part of that step for
one drawn frame. The browser draws the scroll before the scripts run, and the panel is still in the space of the frame before: in the page, or on the screen.
Measured in Chromium, 24 passes over that place: every one showed one such frame, off by less than the step (4 to 56 px with 60 px a step, 4 to 6 px with 10 px).
The step is not known before it is drawn, and a wrong guess would move a panel that stands right, so nothing is done about it. A panel put inside the header (`container`) had none, because
the browser moves both; what clips the header then clips the panel. CSS anchor positioning (D of decision 13) would remove it for all.

**A header moved by a script** (a `Table` with both `sticky` and a horizontal scroll) needs nothing: its scroll listener moves the header, and the
panel is placed after it in the same frame. The gap between them was the same right after every scroll of the page and at the end of every frame, in three engines. The same holds sideways, by the wheel
over the table and by the bar at its bottom: at the end of every frame in three engines, and in all 89 frames drawn by Chromium.

No source was read for this. Tests: `tests/popupOnScreen.test.ts` and `e2e/popup.spec.ts` ("an anchor in a sticky header"),
`e2e/table.spec.ts` ("the filter menu stays at the header of a wide table").
