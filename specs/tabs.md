# Tabs specification

Status: **agreed, workflow stage 2 is done** (2026-12-17): the maintainer accepted Q1 to Q4, Q6 and Q7 as proposed, with
`more.container` added to Q4, and chose B in Q5.

**Source.** The source code of Ant Design (React, Vue, Angular) was **not read** for this component. The comparison uses
documentation, change lists, issue trackers and black-box observation in Chromium: the published bundles of React and Vue on a
page of our own, and the public Angular demo. Code in the issues was removed before reading.

| Source | Page | Checked |
|---|---|---|
| Ant Design (React) | <https://ant.design/components/tabs> (API, semantic parts, token table), bundle `antd` 6.7.4, change lists 5.x and 6.x | 2026-12-17 |
| Ant Design Vue | `components/tabs/index.en-US.md` (docs text only), bundle `ant-design-vue` 4.2.6 | 2026-12-17 |
| NG-ZORRO (Angular) | `components/tabs/doc/index.en-US.md` (docs text only), <https://ng.ant.design/components/tabs/en> (22.2) | 2026-12-17 |
| Issue trackers | React, Vue, Angular and `react-component/tabs`; the numbers are at the rules they led to | 2026-12-17 |

## What it is

A row (or a column) of tabs and one panel of content under it: a press on a tab shows its panel. Three looks: `line`, `card`
and `editable-card` (tabs that can be closed and added). It is not a navigation between pages: that is a `Menu` with `href`.

## Расхождения React / Vue / Angular

| Level | React 6.7 | Vue 4.2 | Angular 22 | Difference | Proposal |
|---|---|---|---|---|---|
| Presence | `Tabs` | `Tabs`, `TabPane` | `nz-tabs`, `nz-tab` | none | **Core** |
| Content | `items` | `<a-tab-pane>` | `<nz-tab>` | form | Q1 |
| Selected tab | `activeKey`, `defaultActiveKey` | `v-model:activeKey` | `nzSelectedIndex` (a number) | form | **Core**: `activeKey`, bindable; a plain value is the initial one, so no `defaultActiveKey` (as in Menu) |
| `type` | `line`, `card`, `editable-card` | same | same | none | **Core** |
| `size` | `large`, `medium`, `small` | `middle` | `default` | name of the middle size | **Core**: `medium`, aliases `middle` and `default` |
| Side | `tabPlacement`: `top`, `end`, `bottom`, `start` | `tabPosition`: `top`, `right`, `bottom`, `left` | as Vue | renamed in React 6 | **Core**: `tabPlacement` |
| `centered`, `tabBarGutter`, `hideAdd`, `addIcon` | yes | yes | yes | none | **Core** |
| Extra content | `tabBarExtraContent`, also `{ left, right }` | `leftExtra`, `rightExtra` | one, with a position | form | **Core** |
| `animated` | strip moves, panel does not | `true` (not for `card`) | as Vue | default | **Core**, React default |
| Hidden panels | `destroyOnHidden`, per tab too; `forceRender` | `destroyInactiveTabPane`, `forceRender` | as Vue | name | **Core**: `destroyOnHidden` |
| `renderTabBar` | yes | yes | none | none | **Core**, as a snippet (Q4) |
| `tabBarStyle` | yes | yes | yes | none | **Core** (Q5) |
| Icon of the "…" button | `more.icon` | `moreIcon` | none | form | **Core**: `more.icon` |
| The "…" list | `more`: the Dropdown props, `popupRender`, `open` | none | none | React-only | **Cheap**: `more.trigger`, `more.popupRender`, `more.container`; the rest is reserved (Q4) |
| `indicator` (`size`, `align`) | yes | none | yes | not in Vue | **Cheap React addition** |
| `icon` of a tab, `removeIcon`, `closable`, `closeIcon` | yes | `closeIcon`, `closable` (not documented) | `nzClosable`, `nzCloseIcon` | | **Core** and **cheap** |
| `onTabScroll` | yes | works, not documented | none | | **Cheap React addition** |
| `onChange`, `onEdit`, `onTabClick` | yes | same | `nzAdd`, `nzClose`, `nzSelectChange` | form in Angular | **Core** |
| `nextClick`, `prevClick` | none | documented, but there are no such buttons since 3.0 | none | | not taken |
| Router links, guard, `nzHideAll`, context menu | none | none | yes | Angular-only | not taken, see "Scope" |
| Semantic parts | `root`, `header`, `item`, `remove`, `indicator`, `body`, `content`, `popup.root` | none | none | React-only | **Cheap React addition**, objects only |
| Arrow keys | move the focus, `Enter` and `Space` select | nothing; every tab is a `Tab` stop | as React, no `Home` and `End` | | Q2 |
| `Delete`, `Backspace`, middle button close a tab | yes | no | no | React-only | **Cheap React addition** |
| "…" on a phone | none, hidden tabs give no sign | none | not checked | | Q3 |

## Value forms per prop (rule 5.2, item 4)

| Prop | React | Vue | Angular | Ours | Narrowing |
|---|---|---|---|---|---|
| `label` | node | string / slot | string / template | `string \| number \| Snippet` | none |
| `icon`, `addIcon`, `removeIcon`, `more.icon` | node | slot | string / template | `string \| Snippet` | none |
| `closeIcon` | node / `null` / `false` | slot | string / template | `string \| Snippet \| null \| false` | none |
| `tabBarExtraContent` | node / `{ left, right }` | two slots | template | `string \| Snippet \| { left?, right? }` | none |
| `animated` | boolean / object | same | same | same | none |
| `indicator.size` | number / function of the width of the tab | none | same | same | none |
| `tabBarStyle` | object | object | object | `string \| object` | none, wider |
| `activeKey` | string | string | number (index) | `string` | none to React and Vue |
| `renderTabBar` | function | slot | none | `Snippet<[{ tabBar }]>` | the whole bar, not tab by tab (Q4) |
| `more` | all Dropdown props | none | none | `{ icon?, trigger?, popupRender?, container? }` | **yes** (Q4) |
| `classNames`, `styles` | object / function | none | none | object | **yes**, as in every component |

## Deprecation check (rule 5.3)

Not taken, replaced: `tabPosition` → `tabPlacement` (6.0), `destroyInactiveTabPane` → `destroyOnHidden` (5.25), `popupClassName`
→ `classNames.popup`, `more.visible` → `more.open` (6.7), `indicatorSize` → `indicator.size` (5.13), `moreIcon` → `more.icon`
(5.17).

## API

### Tabs

| Prop | Type | Default | Notes |
|---|---|---|---|
| `items` | `TabItem[]` | `[]` | the tabs; with a non-empty `items` the markup children are ignored (the Menu rule) |
| `children` | `Snippet` | — | `<TabPane>` components (Q1) |
| `activeKey` | `string`, bindable | the first enabled tab | B1 |
| `type` | `'line' \| 'card' \| 'editable-card'` | `'line'` | |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | |
| `tabPlacement` | `'top' \| 'end' \| 'bottom' \| 'start'` | `'top'` | mirrored in RTL |
| `centered` | `boolean` | `false` | only while the tabs fit (React issue 41568) |
| `tabBarGutter` | `number` | by look | |
| `tabBarStyle` | `string \| object` | — | the bar; wins over `styles.header` (React, observed) |
| `tabBarExtraContent` | `string \| Snippet \| { left?, right? }` | — | alone: at the end of the bar |
| `animated` | `boolean \| { inkBar?, tabPane? }` | `{ inkBar: true, tabPane: false }` | |
| `indicator` | `{ size?, align? }` | width of the tab, `center` | |
| `hideAdd`, `addIcon`, `removeIcon` | | `false`, a plus, a cross | only `editable-card` |
| `destroyOnHidden` | `boolean` | `false` | |
| `more` | `{ icon?, trigger?, popupRender?, container? }` | an ellipsis, `'hover'` | Q4 |
| `renderTabBar` | `Snippet<[{ tabBar: Snippet }]>` | — | draws something around the bar |
| `locale` | `{ add?, remove?, more? }` | `Add tab`, `Close`, `More tabs` | names for a screen reader; ours, React has them fixed in English |
| `onchange` | `(activeKey: string) => void` | — | only a change by the user |
| `onedit` | `(event, 'add') \| (key, 'remove') => void` | — | one function, two forms, as in React and Vue |
| `ontabclick` | `(key: string, event) => void` | — | also on the selected tab |
| `ontabscroll` | `({ direction }) => void` | — | `left`, `right`, `top`, `bottom` |
| `class`, `style`, `classNames`, `styles` | | — | parts `root`, `header`, `item`, `remove`, `indicator`, `body`, `content`, `popup` |
| `aria-label`, `aria-labelledby` | | — | go to the list of tabs; every other attribute goes to the root |

### TabItem and TabPane

`key`, `label`, `icon`, `children`, `disabled`, `closable` (default `true`), `closeIcon` (`null` or `false` hides the button),
`forceRender`, `destroyOnHidden`, `class`, `style`. A `TabPane` takes the same props, and its content is its markup.

## Behavior

- **B1. Selected tab.** Without `activeKey`: the first enabled tab (React and Vue take the first one even when it is disabled,
  observed). A key that no tab has: nothing is selected, and the first enabled tab can still be reached from the keyboard (in
  React the bar cannot be reached then, observed).
- **B2.** A press, `Enter` or `Space` on an enabled tab calls `ontabclick`, then `onchange` when the tab is another one. A
  disabled tab does nothing.
- **B3.** The page can refuse a change with a function binding (`bind:activeKey={() => key, (next) => …}`): the tab stays. This
  is what the Angular guard and Vue issue 5180 ask for.
- **B4.** The page removes the selected tab: the next one is selected, or the last one left. `activeKey` is written, `onchange`
  is not called (React, observed).
- **B5. Panels.** A panel is mounted at its first showing and then stays, hidden, with its state. `forceRender` mounts it at
  once, `destroyOnHidden` removes it when hidden; with both on one tab `forceRender` wins (React issue 56498).
- **B6.** A tab without content has no panel and no `aria-controls`: the page shows the content itself (Card will use this).
- **B7. Sizes** (React 6.7.4, measured): line 38, 46, 56 px high; card 32, 40, 48; text 14, 14, 16 px; 32 px between line tabs,
  2 px between cards; 16 px between the bar and the panel. In a column: a tab of 38 px with 24 px at its sides, 16 px between
  tabs, 24 px to the panel.
- **B8. Strip** (the line under the selected tab), 2 px. It belongs to the selected tab itself, so it is in the server markup,
  needs no measuring and cannot get lost or lag (React issues 39494, 39352, 51178). It slides from the old tab to the new one in
  0.3 s, not at the first paint. `prefers-reduced-motion`: no sliding and no fade. It is never longer than its tab: a longer one would make the bar scroll.
- **B9. Too many tabs.** The bar scrolls natively: wheel, touch pad, finger with inertia, and the page under a finger still
  scrolls down (NG-ZORRO issue 7263). A vertical wheel moves a horizontal bar until its end, then the page. A shadow marks an
  edge that hides tabs.
- **B10.** The selected tab is moved into view at the first paint, when it changes and when the size changes. An update of a
  label or of the list leaves the bar where the user scrolled it. Only the bar
  scrolls, never the page (NG-ZORRO issues 9054, 6482).
- **B11. The "…" button** stands at the end of the bar while the tabs do not fit. Its list has the tabs that are not fully
  visible now, at both ends (React issue 54383); a choice selects the tab. A mouse opens it by hover, a
  finger opens and closes it by a tap. At most 200 px high, then it scrolls. Whether the tabs
  fit is counted from the room without the button, so it cannot flicker (`react-component/tabs` issue 1027).
- **B12. `editable-card`.** The cross calls `onedit(key, 'remove')` and does not select. So do the middle button, `Delete` and
  `Backspace`. The page removes the tab. If the focus was on it, the focus goes to the neighbor. The add button follows the last
  tab; when the tabs do not fit it stands after "…", always visible (NG-ZORRO issues 8384, 7077).
- **B13.** A bar drawn inside something hidden is measured when it is shown.
- **B16. The gray line** is a real border of the bar, so `border-bottom: none` in `tabBarStyle` takes it away (in React and Vue it
  is a drawing the style does not reach: Vue issues 6094, 7625). The strip lies over it.
- **B18.** The tabs ask a page for no width: in a flex column or a grid cell without `min-width: 0` they scroll and do not widen the
  page (`react-component/tabs` issue 173, Vue issue 8248).
- **B17.** Long extra content wraps; the tabs keep at least 80 px of the bar. The component is as wide as its container, also in a
  flex row.
- **B14.** A wrong `type`, `size`, `tabPlacement`, `align` or `trigger`, and two tabs with one key, throw outside production; in
  production the default is used.
- **B15.** Server markup equals the first client paint.

## A11y

WAI-ARIA APG, pattern "Tabs".

- `tablist` holds only `tab` elements. The crosses, the add button, "…" and the extra content stand outside of it: in React they
  are inside, and axe reports it as critical (React issues 49502 and 53584, `react-component/tabs` issue 1025, all open). A
  prototype in Chromium, Firefox and WebKit (2026-12-17) gave a clean axe and the right accessibility tree.
- One `Tab` stop for the whole row. Arrows go along the row (`Up` and `Down` in a column; mirrored in RTL), in a circle, past
  disabled tabs; `Home`, `End`. `Alt`, `Ctrl` and `Meta` with an arrow stay with the browser (`react-component/tabs` issue 223).
  Arrows move the focus, `Enter` and `Space` select (Q2).
- `Tab` goes on to the cross of the focused tab, the add button, "…", the extra content and the panel.
- A cross is a real button named "Close" and the name of its tab (React: "remove" on each one).
- A panel is named by its tab and is a `Tab` stop with a visible focus ring (React issue 49680).
- "…" is a button with a menu: `aria-haspopup="menu"`, `aria-expanded`; arrows, `Home`, `End`, `Enter`; `Escape` closes it and
  gives the focus back; after a choice the focus is on the tab.
- The hidden English text "Tab 1 of 3" of React is not taken: a screen reader says the position itself.
- Forced colors: the selected tab has a strip or a border in a system color.

## Colors and tokens

`--ads-tabs-*` with the values of the React token table: text `rgba(0, 0, 0, 0.88)`, hover `#4096ff`, selected and strip
`#1677ff`, pressed `#0958d9`, disabled 25 % black, card fill 2 % black, border `#f0f0f0`. The selected text is 4.1:1 on white and
the hover text 3:1, below the 4.5:1 of WCAG: they follow the `primary-text` tokens, which `tokens-accessible.css` darkens.

## Dependencies

- **Whole (public components):** none, as planned.
- **Part or primitive (`internal/`):** `popup` (with its `portal` and `anim`) for the "…" list, `overflow` for whether the tabs
  fit, `markup` for `TabPane`, `icons` (with a new `plus`), `overlay` (`focus.ts`). Helpers:
  `semantic.ts`, `options.ts`, `env.ts`, `clickable.ts`.
- **Change of a primitive:** `overflow` measures only widths; a column of tabs needs heights. Additive options
  `axis` and `slack` in `watchOverflow` (`specs/overflow.md`, O11, O12); Menu, Select and DatePicker do not change (Q6).
- **Shared state:** a context for `TabPane`.
- Card takes Tabs whole. Its body is the panel of the selected tab: Tabs reads a context of `internal/tabs` for it, which
  changes no prop (`specs/card.md`, Q3).
- **`internal/config`** (2026-12-18, with ConfigProvider): `size` defaults to the `componentSize` of the providers above (`specs/config-provider.md`, C1, C7, C8).

## Scope (section 5.4)

- **Core and cheap React additions:** everything in the API above.
- **Reserved, additive later:** `more.open`, `more.onopenchange` and the other Dropdown props of `more`; dragging tabs and wrapping each tab (React and
  Angular show it only in a demo with another library); `hidden` of a tab (React issue 54762); closing and adding in
  `type="line"` (React issue 54545); swiping panels (React issue 25543); default values from ConfigProvider.
- **Not taken:** `nextClick` and `prevClick` (no such buttons); router links (a `Menu` with `href`, or `activeKey` from the
  address); the guard (B3); `nzHideAll` (an `{#if}`); the index instead of a key; the function form of `classNames` and `styles`.

## Quality matrix

| Row | Status | Where |
|---|---|---|
| WAI-ARIA | test | `tests/Tabs.test.ts`, against the APG pattern "Tabs" |
| Forced colors | test | `e2e/forced-colors.spec.ts` |
| IME | n/a | no text input of its own |
| Touch | test | `e2e/tabs.spec.ts`: a tap on a tab, on "…" and on its list; `e2e/tabs-touch.chromium.spec.ts`: a swipe along the bar, a drag across it |
| Browsers | test | `e2e/tabs.spec.ts` |
| Browser floor | test | `npm run test:floor` |
| Screen reader | manual pending | the tabs, the buttons and the list speak (Q7); no Orca test before 1.0 (rule 9.2) |

## Решения владельца (2026-12-17)

- **Q1. Writing the tabs.** A: both `items` (React) and `<TabPane>` in the markup (Vue, Angular). B: only `items`. Accepted: A;
  in Svelte the content of an `items` entry has to be a separate snippet, in the markup it is written in place.
- **Q2. Arrow keys.** A: move the focus, `Enter` or `Space` selects (React, Angular). B: select at once (advised by APG when the
  panels are ready without a delay). Accepted: A.
- **Q3. "…" on a phone.** A: shown as on a desktop. B: hidden, as in React and Vue ("by design", React issue 27341, open since
  2020 with complaints). Accepted: A.
- **Q4. Narrowings.** `more` takes `icon`, `trigger`, `popupRender` and `container` (asked for in React issue 27178 and Vue
  issue 6475); `renderTabBar` wraps the whole bar, and tabs are not dragged in the first version. Accepted.
- **Q5. `tabBarStyle`.** A: not taken, `styles.header` does the same. B: both. Accepted: B, a string or an object, with B16.
- **Q6. The `axis` option of the `overflow` primitive**, in this branch. Accepted.
- **Q7. Screen reader.** `manual pending`: the component speaks, no Orca test (rule 9.2). Accepted.

## Список тестов

- `tests/Tabs.test.ts`: B1 to B6, B12, B14, the parts, roles, keys and focus, axe. `tests/TabsServer.test.ts`: B15, the order of
  `TabPane`. `tests/overflow.test.ts`: the `y` axis.
- `tests/TabsMeasured.test.ts`: B8 to B11 with given sizes (jsdom has no layout): the slide, the scrolling, the wheel, the list
  with a pointer and a finger.
- `e2e/tabs.spec.ts` (three engines): the sizes of B7, the strip of B8, B9 to B11 and B13, RTL, a finger, reduced motion.
- `e2e/forced-colors.spec.ts`; `tests/commonProps.test.ts`; `tests/docs/tabs-page.test.ts` and `docs/e2e/site.spec.ts`: the page.
