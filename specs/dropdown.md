# Dropdown specification

Status: **implemented (2026-11-30).** The workflow stage 2 was done the same day: The maintainer chose that the Dropdown draws the public `Menu`
("Dependencies"), then answered D1 to D6: D1 **B** (the object and a snippet with a `<Menu>`), D3 **A** (`href` on a Menu
item), the rest as recommended; P1 to P13 were accepted in the same answer ("Решения для владельца").

| Source | Page | Version / date checked |
|---|---|---|
| Ant Design (React) | <https://ant.design/components/dropdown> (`components/dropdown/index.en-US.md`, its demo descriptions and demo usage examples; the "Semantic DOM" and "Design Token" blocks of the page) | 6.7.2 (changelog head), 2026-11-30 |
| Ant Design Vue | `components/dropdown/index.en-US.md` in the repository (docs text only; standing permission) | `main` branch, 2026-11-30; npm release 4.2.6 |
| NG-ZORRO (Angular) | `components/dropdown/doc/index.en-US.md` | 22.2.1 (site header), 2026-11-30 |
| Changelogs and migration guides | React `CHANGELOG.en-US.md` (6.x, 5.x, 4.x), v5 and v6 migration guides; Vue `next/CHANGELOG.en-US.md`; Angular `CHANGELOG.md` | 2026-11-30 |
| Issue trackers | the issues and pull requests in "Public traces" (GitHub API, code removed from the text) | 2026-11-30 |
| Package manifests | `antd` 6.7.1, `@rc-component/dropdown` 2.0.x, `ant-design-vue` 4.2.6, `ng-zorro-antd` 22.2.0 | 2026-11-30 |
| Black-box | the public demos of React, Vue and Angular, Chromium 158 under Playwright (results below) | 2026-11-30 |
| WAI-ARIA Authoring Practices | "Menu Button" and "Menu and Menubar" patterns | 2026-11-30 |

## Исходник, консультации

- **2026-11-17** (before this specification, main session, script). Question: which components each Ant Design component
  draws. Read: **import lines only** of the working files of every component folder (React 6.7.0, Vue 4.2.6, Angular
  22.2.0), the Dropdown folder among them; no function bodies; the files were deleted. Result used here: the Dropdown of
  React and of Angular imports Menu; in Vue the user puts Menu into a slot.
- **2026-11-30.** No source code of the three libraries was read for this specification. Their documentation, demo usage
  examples, changelogs, trackers, manifests and the behavior of the public demos were.

## What it is

A **Dropdown** is one element of the page (the trigger) and a **Menu** in a panel next to it, opened by hover, by a
click or by a right click. Choosing an item acts and closes the panel. It is not a `Select` (a value in a field), not a
Menu (a visible list for navigation) and not a Popover (any content next to an element; a later component; here
`popupRender` can add content around the menu).

## Parts and elements

```
<span class="ads-dropdown-trigger" style="display: contents">     wrapper: no box of its own (P1)
  {children}                                                      the trigger: one element
</span>
<!-- created on the first opening, moved to the container -->
<div class="ads-popup ads-popup-dropdown ads-dropdown">           classNames.root, styles.root
  <div class="ads-popup-frame ads-dropdown-panel">                the surface: background, radius, shadow
    <ul class="ads-menu ads-menu-vertical ads-menu-hosted" role="menu" aria-labelledby="{trigger id}">…</ul>   the Menu
  </div>
</div>
```

With `popupRender` the snippet decides what stands around the Menu inside the panel.

## API

| Prop | Type | Default | Meaning |
|---|---|---|---|
| `menu` | `DropdownMenuProps \| Snippet` | — | The menu of the panel: the props of a Menu, or a snippet that writes a `<Menu>` (D1, P2) |
| `children` | `Snippet` | — | The trigger: **one element** (P1) |
| `open` | `boolean`, bindable | `false` | Whether the panel is shown. A plain value is the initial value |
| `onopenchange` | `(open: boolean, info: { source: 'trigger' \| 'menu' }) => void` | — | A change made by the user (P5) |
| `trigger` | `DropdownTrigger \| readonly DropdownTrigger[]`, where `DropdownTrigger = 'click' \| 'hover' \| 'contextMenu'` | `['hover']` | What opens the panel with a pointer. An empty array: only `open`. The keyboard: see D2 |
| `placement` | `PopupPlacement` (12) | `'bottomLeft'` | Side and alignment; mirrored in right-to-left, flipped at the screen edge |
| `arrow` | `boolean \| { pointAtCenter: boolean }` | `false` | An arrow that points at the trigger (or at the pointer for a context menu) |
| `disabled` | `boolean` | `false` | Nothing opens; an open panel closes |
| `autoAdjustOverflow` | `boolean` | `true` | Flip at the screen edge |
| `mouseEnterDelay` | `number` (s) | `0.15` | Hover: delay before opening (P6) |
| `mouseLeaveDelay` | `number` (s) | `0.1` | Hover: delay before closing |
| `container` | `HTMLElement \| ((anchor) => HTMLElement)` | `document.body` | Where the panel is moved (React and Vue `getPopupContainer`) |
| `destroyOnHidden` | `boolean` | `false` | Remove the panel from the page after closing |
| `popupRender` | `Snippet<[{ menu: Snippet }]>` | — | Wraps or extends the content of the panel; `menu` draws the menu, given in either form (D4) |
| `classNames`, `styles` | objects with `root`, `menu`, `item`, `itemTitle`, `itemContent`, `itemIcon` | — | The six parts of the React "Semantic DOM" list (D4): `item`, `itemContent`, `itemIcon` go to the items in the menu and in its submenus, `itemTitle` to the titles of submenus and groups |

`DropdownMenuProps` is the props of `Menu` (the type is taken from the component, rule 5.5) **without** `mode`,
`inlineCollapsed`, `inlineIndent`, `overflowedIndicator`, `overflowLabel` and `tooltip` (the menu of a Dropdown is
always vertical, so they would do nothing). Items, submenus, groups, dividers, `extra`, `danger`, icons, `expandIcon`,
the delays of submenus, `onclick`, `onselect`, `ondeselect`, `onopenchange` (of submenus) and the markup components
(`menu.children`) work as in [menu.md](menu.md) and are not repeated here.

**The two forms of `menu` (D1).** The object, as in React: `<Dropdown menu={{ items, onclick }}>`. The snippet, as in Vue
and Angular:

```svelte
<Dropdown>
  <Button>Actions</Button>
  {#snippet menu()}
    <Menu onclick={act}>
      <MenuItem key="copy">Copy</MenuItem>
      <MenuItem key="docs" href="/docs">Documentation</MenuItem>
    </Menu>
  {/snippet}
</Dropdown>
```

The snippet takes the same name as the object (Vue calls it `overlay`, a name React has deprecated). Both forms give the
same menu: a Menu in the panel of a Dropdown knows where it is. Its mode is vertical (another `mode` is ignored, with a
development warning), it is not selectable unless `selectable` is set, a choice closes the panel, it takes the focus when
the panel opens, its submenus close with the panel, it takes the compact look, it is named by the trigger unless it has
an `aria-label` or `aria-labelledby` of its own, and the `classNames` and `styles` of the Dropdown reach it. A Menu in
the trigger, or in a panel opened from inside the panel, is not affected. Several menus in one panel all behave so; the
focus goes to the first.

Methods: none.

## Behavior

- **Opening with a pointer.** `hover`: after `mouseEnterDelay` on the trigger; the panel closes `mouseLeaveDelay` after
  the pointer left the trigger, the panel and the popups of its submenus (the pointer may cross the gaps). `click`: a
  click opens, a second click closes. `contextMenu`: a right click opens the panel **at the pointer** and suppresses the
  menu of the browser; a second right click elsewhere in the trigger moves it, a left click closes it. Several triggers
  combine. A trigger element that is disabled (`disabled`, `aria-disabled="true"`) opens nothing (React 5.19.0).
- **Choosing.** A click or `Enter` / `Space` on an enabled item calls `menu.onclick` once and closes the panel; the title
  of a submenu does not close it. With `menu.selectable` and `menu.multiple` the panel **stays open** (React, #45513).
  After a choice the panel stays closed under a resting pointer: it opens again after the pointer left the trigger and
  came back (P4).
- **Selection.** The menu is **not selectable** unless `selectable` is set (React, Vue, Angular). With the object the
  Dropdown keeps the selection while it lives, also when `destroyOnHidden` removes the menu: `menu.selectedKeys` is the
  value shown, a choice changes it, other keys from the parent replace it (P3); the parent reads it from `menu.onselect`.
  With the snippet the selection is the written Menu's own (`bind:selectedKeys` keeps it through `destroyOnHidden`).
- **Closing.** A choice, `Escape` (a submenu first), a press outside, `Tab`, the second click on a click trigger, the
  pointer leaving (hover), `disabled` becoming `true`, the menu becoming empty. A hover leave does **not** close a panel
  that the user entered with the keyboard (P7). With `trigger={[]}` a press outside does **not** close it (decided by
  the maintainer, 2026-11-30): only the page controls it, so a button of the page can open and close it; otherwise the
  press on that button would close the panel and its click open it again.
- **Controlled.** With `open` bound the parent decides; a function binding may refuse a change. `onopenchange` is called
  once for a change made by the user and not for a change made by the parent. `source` is `'menu'` for a choice and
  `'trigger'` for everything else, `Escape` and a press outside included (P5). Keeping the panel open after a choice:
  with `bind:open`, set it back to `true` in `onopenchange` when `source` is `'menu'`; the focus goes back to the chosen
  item.
- **Empty menu.** No `menu`, or an object with no items and no markup children, and no `popupRender`: nothing opens and
  the trigger carries no menu attributes (React 5.14.1). A snippet is not looked into: it opens.
- **Context menu.** The panel is placed at the point by `placement`. The point belongs to the trigger: the panel moves with
  the trigger when the page or a box around it scrolls, or when the layout moves it, and it stays on the screen only with
  a trigger that is `position: fixed`. When the point itself is scrolled out of the window, or out of a box that clips the
  trigger, the menu closes (`source: 'trigger'`); the focus goes back to the trigger and the page does not jump to it. A
  menu opened by the keyboard stands at the element and, like every panel there, leaves with it and stays open. Decided by
  the maintainer on 2026-12-28 instead of the first half of P9; Ant Design closes the menu on any scroll (see "Black-box
  observations"). Content that scrolls inside the trigger does not move the menu. An iPad or iPhone sends no `contextmenu` event on a long press (React 36864), so it does not
  open there: a known limit, named on the page and in the README (P9).
- **Size and place.** The panel is at least as wide as the trigger and grows with its content up to the window; long
  labels are cut with an ellipsis. With `autoAdjustOverflow` it flips to the other side, takes the other alignment when
  it sticks out along the edge, and is moved into the window if both stick out. A menu taller than the room beside the
  trigger scrolls (at least 120px high) and every item can be reached (React 5.21.3, 6.4.5). The gap is 4px, 12px with
  an arrow.
- **Layers.** The panel is on the dropdown layer (1050); the popups of submenus stack above it. It works inside a Modal.
  An item that opens a Modal or moves the focus keeps the focus there (P10).
- **Layout.** Opening and closing move nothing on the page; the trigger does not change size.
- **Motion** is the primitive's; nothing moves under `prefers-reduced-motion`.
- **Server rendering:** the wrapper and the trigger render, no panel; the attributes of the trigger are added in the
  browser, also for an `open` that is `true` from the start.
- **Right-to-left:** the placement, the submenus and the arrows mirror.

## A11y

The reference is the WAI-ARIA "Menu Button" pattern (D2). It requires the button role, `aria-haspopup`,
`aria-expanded` true and false, a named `menu`, and that `Enter` and `Space` open the menu with the focus on its first
item; `ArrowDown` (first item) and `ArrowUp` (last item) are optional there and included here.

- **The trigger.** The attributes go to the element of the trigger that can take focus: `aria-haspopup="menu"`,
  `aria-expanded` (`false` while closed), `aria-controls` only while the menu exists, and an `id` if it has none (the
  menu is named by it with `aria-labelledby`). Values the consumer set are kept. Removed while `disabled` or empty.
- **A trigger that cannot take focus** (a `<span>`, an `<a>` without `href`) gets a development warning; its semantics
  are not changed (P12). **A trigger that is only a context menu** (an area) gets none of the attributes above, because
  it is not a menu button; the menu needs `menu['aria-label']` there, and a development warning says so.
- **Keys on the trigger** (a click or hover trigger, in any trigger mode): `Enter`, `Space`, `ArrowDown` open and focus
  the first item, `ArrowUp` the last. On a link (`a[href]`) `Enter` follows the link and the arrows open (P13). On a
  button `Enter` and `Space` act through the click the browser makes (so a screen reader activating the button opens it
  too, and a button with an action of its own does both); an element with `role="button"` is opened on the key. In a
  text field the arrows keep moving the caret and open nothing. Keys with `Ctrl`, `Alt` or `Meta`, and keys during a
  composition, open nothing.
- **Context menu by keyboard:** `Shift+F10` and the menu key send the `contextmenu` event; the panel opens at the element
  and the first item is focused. The trigger must be able to take focus. Checked with the real keys in Chromium (both),
  and `Shift+F10` in Firefox with Orca (`screen-reader/dropdown.spec.ts`); under Playwright automation Firefox and WebKit
  send no `contextmenu` event for these keys (2026-11-30). Not checked: Safari.
- **In the menu:** the keys of the Menu (arrows, `Home`, `End`, typing a character, `Enter`, `Space`, `ArrowRight` into a
  submenu). `Escape` closes the topmost popup; closing the Dropdown returns the focus to the trigger. `Tab` and
  `Shift+Tab` close the panel and move to the next or previous element after the trigger. With extra controls from
  `popupRender` they walk through the panel first and close it when they leave it (P11).
- **Focus.** Opening by click, right click or keyboard focuses an item without scrolling the page (React 6.7.0, #59786);
  opening by hover or by the parent leaves the focus where it is. On closing, the focus returns to the trigger if it was
  in the panel; for a choice it is there **before** `menu.onclick` runs, so a dialog opened by the callback returns it to
  the trigger (P10).
- Roles, disabled items, selected state and names inside the menu are the Menu's.

## Colors, tokens and sizes

Measured on the React demos (2026-11-30). The colors, the shadow (`--ads-menu-popup-shadow`, measured equal) and the
dark theme are the Menu's tokens (`menu.theme` works). A Menu in the panel applies the sizes below itself (its own
styles read them when it is hosted; no `:global` into another component, rule 5.5).

| Token | Value |
|---|---|
| `--ads-dropdown-z-index` | 1050 (exists) |
| `--ads-dropdown-radius` | 8px |
| `--ads-dropdown-padding` | 4px |
| `--ads-dropdown-item-height` | 32px (30px below 400 px, [narrow-screens.md](narrow-screens.md)) |
| `--ads-dropdown-item-padding-inline` | 12px |
| `--ads-dropdown-item-radius` | 4px |
| `--ads-dropdown-item-hover-bg` | `rgba(0, 0, 0, 0.04)` (the Menu uses 0.06); dark page `rgba(255, 255, 255, 0.08)` |
| `--ads-dropdown-item-icon-size` | 12px |
| `--ads-dropdown-item-icon-gap` | 8px |
| `--ads-dropdown-item-extra-gap` | 16px |
| `--ads-dropdown-item-extra-font-size` | 12px |
| `--ads-dropdown-group-item-indent` | 20px (the items of a group stand 8px in) |

The arrow has the color of the surface and a shadow (a white arrow on a white page would not be seen).

Contrast: the accessible token set and the dark theme reach WCAG AA, as for the Menu. Forced colors: the panel has a
border, the focus and the selected item stay visible.

## Scope v1.0 (CLAUDE.md section 5.4)

- **Ядро (React ∩ Vue, same semantics):** the menu with its items; `trigger` (`hover`, `click`, `contextMenu`, several
  at once), default hover; the six placements both have; `open` with its change callback; `disabled`; `arrow`;
  `container`; `destroyOnHidden` (Vue `destroyPopupOnHide`); the menu unselectable by default; closing on a choice.
- **Дешёвые React-дополнения (≤ 1 день каждое, оценки):** the six side placements (6.5.0; the primitive has them);
  `autoAdjustOverflow` (the primitive); `info.source` (0.1 day); `mouseEnterDelay`, `mouseLeaveDelay` (4.15.5 changelog,
  not in the API table; the primitive); `popupRender` (0.3 day) and `classNames` / `styles` (0.5 day), both under D4.
- **Ours:** a single `trigger` value as well as an array (as Tooltip); the keyboard and focus rules of D2.
- **Taken with the Dropdown (D3, 2026-11-30):** `href`, `target` and `rel` on a Menu item, which `menu.md` had reserved
  for v1.1 (about a day, additive to the released Menu).
- **Зарезервировано на v1.1:** a `trigger` snippet with spread props instead of the wrapper (as Tooltip); `anchor` (an
  element to place the panel at); `zIndex`; ConfigProvider settings.
- **Не берём (deprecated):** see the deprecation table. `Dropdown.Button` among them (D5).
- **Не берём (React-only, не подходит или заменено):** `autoFocus` (4.21.0: replaced by the focus rules of D2); the
  function form of `classNames` and `styles` (as in the Menu).
- **Не берём (Vue/Angular-only):** Vue `align` (an options object of an external positioning library); Angular
  `nzClickHide` (control `open` and ignore `source: 'menu'`); `NzContextMenuService` (the `contextMenu` trigger; opening
  at a point from code is not offered); the names `bottomCenter`, `topCenter` (React `bottom`, `top`).

## Расхождения React / Vue / Angular

| Level | React 6.7.2 | Vue (docs, `main`) | Angular 22.2 | Our decision |
|---|---|---|---|---|
| **Presence** | `Dropdown` (`Dropdown.Button` deprecated) | `a-dropdown`, `a-dropdown-button` | `nz-dropdown` directive, `nz-dropdown-menu`, `NzContextMenuService` | `Dropdown` |
| **API: content** | `menu`: the Menu props, drawn by the Dropdown | `overlay` slot with `a-menu` | `nzDropdownMenu`: a template with `nz-menu` | `menu`: object or snippet (D1) |
| **API: trigger** | array of `click`, `hover`, `contextMenu`; default hover | array with `contextmenu`; default hover | `'click' \| 'hover'`; context menu through a service | React names, value or array |
| **API: placement** | 12 (side ones since 6.5.0) | 6 | 6, with `bottomCenter`, `topCenter` | the 12 React names |
| **API: open** | `open`, `onOpenChange(open, { source })` | `open` (`v-model`), `openChange`, **not called for a choice** | `nzVisible`, `nzVisibleChange` | React (also called for a choice) |
| **API: arrow** | boolean or `{ pointAtCenter }` | the same (3.3.0) | boolean (20.2.0) | React |
| **API: custom content** | `popupRender(menu)` | anything in `overlay` | anything in the template | `popupRender` snippet |
| **Behavior: choice** | closes; stays open for a multiple selectable menu (#45513) | closes | closes unless `nzClickHide` is false | React |
| **Behavior: choice under a resting pointer** | the panel starts to close and shows again (measured, hover) | stays closed (measured) | not measured | stays closed (P4) |
| **Behavior: selectable** | off by default (demo) | off by default (docs) | off by default; only vertical (docs) | off by default |
| **a11y: trigger** | no `aria-haspopup`, `aria-expanded`, `aria-controls` (measured) | the same (measured) | the same (measured) | all three (APG) |
| **a11y: roles** | `menu` (`tabindex=0`), `menuitem`; no selected state (measured) | `menu`, `menuitem` (measured) | no roles (measured) | the Menu's roles |
| **a11y: keyboard** | a hover trigger does not open by keyboard (measured); focus does not enter the opened menu (#58980) | a hover trigger does not open by keyboard (measured) | the same (measured; #4864) | D2 |
| **Customization** | `classNames`, `styles` (6.0.0; the `menu` part added later, #58979) | `overlayClassName`, `overlayStyle` | `nzOverlayClassName`, `nzOverlayStyle` | `classNames`, `styles` (D4) |

## Value forms per prop (CLAUDE.md section 5.2, item 4)

| Prop | React | Vue | Angular | Our type | Narrowing |
|---|---|---|---|---|---|
| menu | object (Menu props) | slot with a Menu | template reference | object or Snippet | none (D1). The object leaves out six Menu props without effect in vertical mode (P2) |
| children | one node that takes mouse, focus and click handlers | default slot | host element of the directive | Snippet, one element | none |
| trigger | array | array | one string | string or array | none (wider) |
| placement | 12 strings | 6 strings | 6 strings | 12 strings | Angular names not taken |
| arrow | boolean, object | boolean, object | boolean | boolean, object | none |
| open | boolean | boolean | boolean | boolean | none |
| disabled | boolean | boolean | boolean | boolean | none |
| mouseEnterDelay, mouseLeaveDelay | number (s) | not in the API table | not in the API table | number (s) | none |
| container | function | function | — | element or function | none (wider) |
| destroyOnHidden | boolean | boolean (`destroyPopupOnHide`) | — | boolean | none |
| popupRender | function of the menu node | — | — | Snippet that receives the menu | none |
| classNames, styles | object or function | strings and objects of the root only | the same | object | the function form (as in the Menu) |

## Deprecation check (rule 5.3)

| Name not taken | Replaced by | Record |
|---|---|---|
| `overlay` | `menu` | React 4.24.0 |
| `visible`, `onVisibleChange` | `open`, `onOpenChange` | React 4.23.0, v5 migration guide |
| `dropdownRender` | `popupRender` | added 4.24.0, deprecated 5.25.0 |
| `overlayClassName`, `overlayStyle` | `classNames.root`, `styles.root` | struck through in the 6.x API table |
| `destroyPopupOnHide` | `destroyOnHidden` | struck through in the 6.x API table |
| `Dropdown.Button` | `Space.Compact` with Button and Dropdown | deprecated in the v6 migration guide (#53793) |

## Public traces turned into items (rule 9.2)

| Trace | What it says | Item here |
|---|---|---|
| React 58980 (open), 48132 (open) | the trigger has no menu attributes; the focus never enters the open menu; a hover trigger cannot be opened by keyboard | A11y: attributes, keys, focus |
| React 31284 (open), 24173, 21357; Angular 4864 (open) | the menu cannot be used with a keyboard | keyboard tests for every trigger |
| React 57766 (open) | a link inside an item is not followed with the keyboard | D3 |
| React 50320 (open) | content wrapped around the menu breaks its keyboard focus | focus and arrows with `popupRender` |
| React 45367 | focus does not enter the menu when its first entry is a group | first item focused behind a group, a divider, a disabled item |
| React 56141 | `Tab` moves into the closed or open menu | `Tab` tests |
| React 36864 | no context menu on a long press on iPad | known limit (P9) |
| React 37289 (open) | no arrow with a context menu | arrow with a context menu |
| React 4.20.0, 4.21.0, 6.7.0 (#59786) | keyboard choice; `autoFocus`; focusing the menu scrolled the page | focus without scrolling |
| React 6.7.1 (#59826), 5.2.0 (#39904) | items of a disabled submenu did not look disabled; danger against disabled styles | tests of both looks |
| React 6.4.5 (#58214), 5.21.3 (#51112) | a tall menu left the window; no scroll bar | tall menu test |
| React 5.20.6, 5.19.3 | items wrapped badly at the screen edge | width at the edge |
| React 5.19.0 (#47363) | a disabled Button as a trigger still opened | disabled trigger test |
| React 5.14.1 (#47375) | an empty menu showed a panel | empty menu test |
| React 5.11.0 (#45378), 5.10.3 (#45513) | no change callback on a choice; a multiple menu closed on every choice | callback and `multiple` tests |
| React 5.8.4 (#44204) | a Modal opened from an item let the panel reopen | Modal from an item |
| React 5.24.2 (#52885) | wrong arrow of submenus in right-to-left | right-to-left test |
| Vue 5259, 4198; Angular 6353 | right click while open; a click did not close the panel | repeat click and right click |
| Vue 5139 | a Modal was not shown above the Dropdown | Modal from an item |
| Vue 5002 | two click events | `onclick` once |
| Vue 4618, 4351, 4205, 5127 | danger style, submenu style and errors of a Menu inside the Dropdown | submenu, danger, console without errors |
| Angular 7915 | the context menu did not close on `Escape` | `Escape` test |
| Angular 8.0.0 changelog | the panel stayed open when `disabled` was set | `disabled` while open |
| Angular 3971, 4684 | a second "ghost" context menu | one panel after repeated right clicks |

## Black-box observations (2026-11-30)

Chromium 158, Playwright. "Tabindex added" means the probe made a demo trigger focusable to be able to press keys.

| What | React | Vue | Angular |
|---|---|---|---|
| Trigger attributes, open and closed | only classes | only classes | only classes |
| Panel | `ul role=menu tabindex=0`, items `menuitem tabindex=-1`, disabled ones `aria-disabled` | `menu`, `menuitem`, no tabindex on the list | `ul` and `li` without roles |
| Gap trigger to panel | 4px; 12px with an arrow (16px square) | not measured | 4px |
| Size | at least the trigger's width; padding 4, radius 8, items 32px high, padding 5px 12px, radius 4, font 14/22 | not measured | not measured |
| Hover timing | opens after about 167 ms, starts to close about 100 ms after leaving, leave about 245 ms | not measured | not measured |
| `Enter`, `Space`, `ArrowDown` on a hover trigger | nothing (a Button demo) | nothing (tabindex added) | nothing (tabindex added) |
| Click trigger with the mouse | opens, focus stays on the page; second click, outside click, `Escape` and a choice close it | not measured | not measured |
| A demo trigger written as `<a>` without `href` (the Trigger mode demo) | not in the Tab order | not checked | not checked |
| Choice with the pointer resting on the panel (hover) | the panel starts to close and shows again | stays closed | not measured |
| Context menu | at the pointer, 4px below; a second right click moves it; `Escape` and a left click close it; flips at the right edge; focus does not move; `Shift+F10` and the menu key open it in the middle of the area (tabindex added) | not measured | not measured (the probe did not open it) |
| Selectable menu | `menuitem` without `aria-checked`; selected text `#1677ff` on `#e6f4ff` | not measured | not measured |
| Submenu (focus put into the menu by script) | `aria-haspopup`, `aria-expanded`; `ArrowRight` opens and focuses its first item; `Escape` closes it, a second one closes the Dropdown and the focus falls to the page | not measured | not measured |
| Page scroll while open | the panel moves with the page | not measured | not measured |
| Page scroll of 70px and 600px with a context menu open (2026-12-28, Chromium, the wheel and a script) | moves with the page while it fades: closed within a second | the same | stays on the screen while it fades: closed within a second |

## Dependencies

Step 0 against `origin/main` at `4c77b3a` (0.16.2).

- **Menu: taken whole** (public `src/lib/Menu/Menu.svelte`). **Decision of the maintainer, 2026-11-30**, a change of the
  plan, which had given the Dropdown the list of the menu moved into `internal/`. Reasons: the user sees the same element
  and sets it with the same props (rule 5.5, "whole"); selection, submenus, hover timing and keyboard live in
  `Menu.svelte`, so a second owner of the list would repeat them; React and Angular draw their Menu too, Vue lets the user
  put it into a slot. `DEPENDENCIES` gets `Dropdown -> Menu` with the code.
- **Button: not taken** (D5). The plan listed it for `Dropdown.Button`, which is deprecated. The trigger is the
  consumer's element.
- **Primitive `popup`: used and extended** (`Popup.svelte`, `popupTriggers`, `layers`). **`portal`** and **`anim`** come
  with it.
- **Primitive `overlay`: its focus helpers** (`focusQuietly`, `tabbables`, and the added `focusableIn`).
- **New: `internal/menuHost.ts`,** the context through which the Dropdown and the Menu in its panel talk.
- **Shared:** `internal/semantic.ts`, `internal/options.ts`, `internal/env.ts`.
- **External packages:** none.
- **What later components take from the Dropdown:** Breadcrumb, Table and Transfer draw the public `Dropdown`.
- **`internal/config`** (2026-12-18, with ConfigProvider): the `dropdown` key of the providers above gives `class`, `style`,
  `classNames`, `styles` and the defaults of the table of keys (`specs/config-provider.md`, Q10, C13).

## Requirements this puts on the Menu and the popup primitive

All done with the Dropdown; recorded in `menu.md` ("In a Dropdown", "Link items") and `popup.md` ("Added for the
Dropdown"). The popup primitive also got `adjustAlign` (the other alignment at the edge) and `owner` (the area of a
context menu counts as inside).

- **Menu, additive:** the `focus` method it reserved for the Dropdown:
  `focus(options?: { item?: 'first' | 'last'; preventScroll?: boolean })`; without `item` the item that holds the tab
  stop. Recorded in `menu.md` with the code.
- **Menu, additive (D3):** the item fields `href`, `target`, `rel`. `menu.md` also said that a link written in a label
  stretches over the whole row; the released code never did it, so the sentence is removed: a link item uses `href`.
- **Menu, inside a Dropdown:** the Menu reads where it is from a context in `internal/` (the Menu does not import the
  Dropdown, rule 5.5).
- **Popup, additive:** hover triggers count a popup opened from inside the panel (a submenu) as part of it; the panel
  learns the room on its side, so that a tall menu can scroll instead of leaving the window. Both are described in
  `popup.md` with the code and change nothing for the other users.

## Решения для владельца

**All taken on 2026-11-30.** The options stay as the record.

1. **D1. How the menu is given. Taken: B**, against the recommendation (A).
   - A (recommended): only the object `menu`, as React; markup items through `menu={{ children: snippet }}`.
   - **B:** also a snippet where the user writes `<Menu>`, as Vue and Angular (about 1 day). The name of the snippet,
     `menu`, is the assistant's choice.
2. **D2. Keyboard and focus. Taken: A**, the APG menu button (not B, as React, which keeps the reports 58980 and 31284).
3. **D3. Links as items. Taken: A** (`href` on a Menu item), against the recommendation (B: a link written in the label,
   stretched over the row, followed by `Enter`; C: nothing).
4. **D4. `popupRender` and `classNames` / `styles` in v1.0. Taken: yes.**
5. **D5. `Dropdown.Button`. Taken: not taken** (deprecated in React 6; Vue still has it); the page shows two Buttons side
   by side with a Dropdown. The Dropdown imports no Button.
6. **D6. Screen reader test (Orca). Taken: needed.**

**P1 to P13, accepted:**

- **P1** The trigger is `children`, one element, found through a `display: contents` wrapper, as in the Tooltip.
- **P2** The object `menu` leaves out the six Menu props that have no effect in vertical mode.
- **P3** With the object the Dropdown keeps the selection; `menu.selectedKeys` is shown and other keys replace it.
- **P4** A choice closes (a multiple selectable menu stays open) and the panel stays closed under a resting pointer.
- **P5** `source` is `'menu'` or `'trigger'` (`Escape` and outside presses are `'trigger'`); no call for the parent's
  changes.
- **P6** Delays 0.15 s and 0.1 s (as measured).
- **P7** The pointer leaving does not close a panel the user entered with the keyboard.
- **P8** An empty menu opens nothing.
- **P9** ~~A context menu stays at its screen point~~ (replaced on 2026-12-28: it moves with the trigger and closes when
  the point is out of view, see "Behavior"); no long press on iPad and iPhone in v1.0.
- **P10** The focus is back on the trigger before the item's callback runs.
- **P11** `Tab` walks through the extra controls of `popupRender` before it closes.
- **P12** A trigger that cannot take focus gets a development warning, not a `tabindex`.
- **P13** On a link trigger `Enter` follows the link; the arrows open.

## Quality matrix

| Row | Status | Where |
|---|---|---|
| WAI-ARIA | test | `tests/DropdownA11y.test.ts` (the attributes of the trigger, every key, the focus, the names; axe on every form, open and closed) and `e2e/dropdown.spec.ts` (focus ring, real `Tab` order, the keys in three engines). Checked against the menu button and menu patterns of the WAI-ARIA Authoring Practices (read 2026-11-30: button, `aria-haspopup`, `aria-expanded`, a named menu, `Enter` and `Space` and the arrows, `Escape`, `Tab`) |
| Forced colors | test | `e2e/dropdown.spec.ts` (forced-colors cases, three engines): the panel and the surface around `popupRender` have a border, the selected item its bar, the focused one an outline |
| IME | n/a | a dropdown has no text input; keys during a composition open nothing (`tests/DropdownA11y.test.ts`), and typing a letter in the menu is the Menu's, which ignores a composition |
| Touch | test | `e2e/dropdown.spec.ts` (emulated touch, three engines: a tap opens, a tap on an item chooses, a tap outside closes, a tap opens a submenu). A real touch device and the long press are **not checked**; the page and the README say so |
| Browsers | test | `e2e/dropdown.spec.ts` (Chromium, Firefox and WebKit; the context menu keys in `e2e/dropdown-menu-key.chromium.spec.ts`) |
| Browser floor | test | `npm run test:floor`: six Dropdown checks and the CSS audit in `scripts/floor/smoke.cjs`, run by CI on Chromium 90, Firefox 85 and WebKit 15.4 |
| Screen reader | test | `screen-reader/dropdown.spec.ts`: Orca with Firefox through Guidepup (one walk through the Dropdown lab, run in Docker on 2026-11-30, passed twice) asserts what Orca says: the trigger with its name, "collapsed" and "opens menu"; the menu named by the trigger; a submenu "collapsed" (its open state is asserted on the element, `specs/menu.md`); the trigger again with "collapsed" after `Escape` and after a choice; the context menu of `Shift+F10` named by its `aria-label`; the selected item. **Not shown:** NVDA, JAWS, VoiceOver, a phone, the opening by hover. The page and the README say so |

## Страница на сайте

`/components/dropdown/` in en, ru, zh. Examples, one per item, each with its own state: basic (with a disabled item and a
note that any item can be switched off, asked by the maintainer), items (icons, `extra`,
divider, group, disabled, danger), placement, arrow, trigger (hover, click, delays), context menu, submenus, events
(`onclick`, `onopenchange` with `source`), selectable (single and multiple), controlled (stays open after a choice),
custom content (`popupRender`), disabled, semantic parts, a button with a menu beside it, the menu written as markup,
links (`href`). The API table has the props above. The Menu page gets `href` too.

## Implementation notes (2026-11-30)

- **Files.** `src/lib/Dropdown/`: `Dropdown.svelte` (the open state, the pointer, the keyboard, the focus, the
  attributes of the trigger), `DropdownPanel.svelte` (sets the context for the content of the panel only, draws the
  surface around `popupRender`), `types.ts`. `src/lib/internal/menuHost.ts`: the context. The Menu, the popup
  primitive and `internal/overlay/focus.ts` got the additions above.
- **A menu button without a wrapper element in the layout:** the `display: contents` wrapper of P1 listens to clicks and
  keys of the trigger; the attributes are written on the focusable element and restored when the consumer's markup
  rewrites them.
- **`Tab` from the trigger of an open panel** hides the panel at once, so that the browser's own `Tab` cannot walk into
  it (it stands at the end of the page), then closes it.
- **A choice** focuses the trigger before the callback of the item; if the parent opens the panel again in the same call,
  the focus returns to the item.
- **Not done:** the long press on iPad and iPhone (P9).

## Список тестов

One test at least per item of "Behavior", "A11y", the API table and "Public traces": `tests/Dropdown.test.ts` (the two
forms of the menu, props, choosing, selection, controlled state, empty and disabled, semantic parts, the package),
`tests/DropdownTriggers.test.ts` (hover timing and nested popups, click, context menu), `tests/DropdownA11y.test.ts`
(attributes, keys, focus, `Tab`, axe), `tests/DropdownServer.test.ts`, `tests/MenuLink.test.ts` (link items, `focus`),
the room, alignment and nested hover cases in `tests/popupPlacement.test.ts` and `tests/popupTriggers.test.ts`,
`tests/tokens.test.ts`, `tests/docs/dropdown-page.test.ts`, `e2e/dropdown.spec.ts` (geometry, real pointer and keyboard,
hover with submenus, context menu, links, dialogs, touch, tall and narrow, right-to-left, layout rule, forced colors),
`e2e/dropdown-menu-key.chromium.spec.ts`, the Dropdown tests in `docs/e2e/site.spec.ts` and `screen-reader/dropdown.spec.ts`.
