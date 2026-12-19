# Card specification

Status: **agreed, workflow stage 2 is done** (2026-12-17): the maintainer accepted Q1 to Q5 as proposed (option A where there are
options).

**Source.** The source code of Ant Design (React, Vue, Angular) was **not read** for this component. The comparison uses
documentation, change lists, issue trackers and black-box observation in Chromium: the published bundles of React and Vue on a
page of our own, and the public Angular demo. Code in the issues was removed before reading.

| Source | Page | Checked |
|---|---|---|
| Ant Design (React) | <https://ant.design/components/card> (API, semantic parts, token table), bundle `antd` 6.7.4, change list 6.x | 2026-12-17 |
| Ant Design Vue | `components/card/index.en-US.md` (docs text only), bundle `ant-design-vue` 4.2.6 | 2026-12-17 |
| NG-ZORRO (Angular) | `components/card/doc/index.en-US.md` (docs text only), <https://ng.ant.design/components/card/en> | 2026-12-17 |
| Issue trackers | React, Vue, Angular; the numbers are at the rules they led to | 2026-12-17 |

## What it is

A frame around the content of one subject: a header with a title and a corner for a link, a picture, the body and a row of
actions at the bottom. `CardMeta` lays out an avatar, a title and a description; `CardGrid` is a cell of a card cut into cells.

## Расхождения React / Vue / Angular

| Level | React 6.7 | Vue 4.2 | Angular | Difference | Proposal |
|---|---|---|---|---|---|
| Presence | `Card`, `Card.Meta`, `Card.Grid` | same | `nz-card`, `nz-card-meta`, `nz-card-grid`, `nz-card-tab` | none | **Core**: `Card`, `CardMeta`, `CardGrid` |
| `title`, `extra`, `cover` | yes | yes | yes | none | **Core** |
| `actions` | array | slot | array of templates | form | Q1 |
| `size` | `medium`, `small` | `default`, `small` | as Vue | name of the middle size | **Core**: `medium`; `middle` and `default` are aliases |
| `type="inner"` | yes | yes | yes | none | **Core** |
| Border | `variant`: `outlined`, `borderless` | `bordered` | `nzBordered` | renamed in React 5.24 | **Core**: `variant` |
| `hoverable` | card `false`, cell `true` | same; the one of the cell is not documented | same | none | **Core** |
| Hover in the dark theme | a white shadow of 3 %, hardly visible | not checked | not checked | React issues 47146 (open), 57493 | Q2 |
| `loading` | 4 gray lines in place of the content; header, picture and actions stay | same | same | none | **Core**, with `Skeleton` |
| Tabs | `tabList`, `activeTabKey`, `defaultActiveTabKey`, `onTabChange`, `tabBarExtraContent` | same, the text of a tab is `tab` | `nz-tabs` inside `nz-card-tab` | form | **Core**: `activeTabKey`, bindable, so no `defaultActiveTabKey` (as in Tabs) |
| `tabProps` | yes | none (issues 3741, 8018, 8187) | none | React-only | **Cheap React addition** |
| Size of the tabs | large; small in a small card | always large | large in an ordinary card, a small one not checked | Vue | **Core**, as React |
| Content of the tabs for a screen reader | an empty panel, the content stands outside of it | two empty panels | not checked | none is right | Q3 |
| Semantic parts | `Card`: `root`, `header`, `title`, `extra`, `cover`, `body`, `actions`; `Card.Meta`: `root`, `section`, `avatar`, `title`, `description` | `headStyle`, `bodyStyle` | `nzBodyStyle` | | **Cheap React addition**, objects only |
| Bottom corners of a card with cells | square | round | round | React issues 45221, 56198 | **Core**: round |
| Header with only `extra`; no header without a title, extra and tabs | yes; an empty `tabList` draws an empty header | yes | not checked | | **Core**; an empty `tabList` draws nothing |
| `title={0}` | shown | not shown | not checked | Vue | **Core**: shown |
| Empty actions (`null`) | an empty cell | skipped | not checked | | **Core**: skipped |
| Clickable card, heading of the title, `aria-busy` | none | none | none | none | B8, A11y |

## Value forms per prop (rule 5.2, item 4)

| Prop | React | Vue | Angular | Ours | Narrowing |
|---|---|---|---|---|---|
| `title`, `extra` | node | string / slot | string / template | `string \| number \| Snippet` | none |
| `cover` | node | slot | template | `Snippet` | none: a picture is markup |
| `actions` | array of nodes | slot | array of templates | array of strings, numbers and snippets | none |
| `tabList[].label` | node | string / slot | template | `string \| number \| Snippet` | none |
| `tabList[].children` | drawn in the header, over the line | not checked | none | not in the type | **yes** (Q4) |
| `tabBarExtraContent` | node | slot | template | as in our Tabs | none, wider |
| `tabProps` | all Tabs props | none | none | all but `items`, `children`, `activeKey`, `tabPlacement` | **yes** (Q4) |
| `avatar` of `CardMeta` | node | slot | template | `Snippet` | none |
| `title`, `description` of `CardMeta` | node | string / slot | string / template | `string \| number \| Snippet` | none |
| `classNames`, `styles` | object / function | none | none | object | **yes**, as in every component |

## Deprecation check (rule 5.3)

Not taken, replaced: `bordered` → `variant` (5.24), `headStyle` → `styles.header`, `bodyStyle` → `styles.body`, the size `default`
→ `medium` (6.3), the tab field `tab` → `label`.

## API

### Card

| Prop | Type | Default | Notes |
|---|---|---|---|
| `title`, `extra` | `string \| number \| Snippet` | — | the header: at the start and at the end |
| `cover` | `Snippet` | — | a picture from edge to edge, between the header and the body |
| `actions` | `(string \| number \| Snippet<[index: number]> \| null \| undefined \| false)[]` | — | the row at the bottom; a snippet gets the index of its entry (Q1) |
| `children` | `Snippet` | — | the body |
| `size` | `'medium' \| 'small'` | `'medium'` | |
| `type` | `'inner'` | — | a card inside another card: a gray header |
| `variant` | `'outlined' \| 'borderless'` | `'outlined'` | `borderless` has a light shadow (React, Vue) |
| `hoverable` | `boolean` | `false` | a look, not a button: B8 |
| `loading` | `boolean` | `false` | B7 |
| `tabList` | `CardTab[]` | — | tabs in the header; `key`, `label`, `icon`, `disabled`, `closable`, `closeIcon` |
| `activeTabKey` | `string`, bindable | the first enabled tab | |
| `tabBarExtraContent` | as in Tabs | — | wins over the one in `tabProps` (React issue 59687) |
| `tabProps` | see above | — | its `class` and handlers work too (React issue 59687) |
| `ontabchange` | `(key: string) => void` | — | only a change by the user |
| `class`, `style`, `classNames`, `styles` | | — | parts `root`, `header`, `title`, `extra`, `cover`, `body`, `actions` |
| rest | HTML attributes of the root | | the native `title` is taken by the prop |

### CardMeta

`avatar`, `title`, `description`, `class`, `style`, `classNames`, `styles` (parts `root`, `avatar`, `section`, `title`,
`description`), HTML attributes.

### CardGrid

`hoverable` (default `true`), `children`, `class`, `style`, HTML attributes. The width is a third of the card; `style` sets another.

## Behavior

- **B1. Sizes** (React 6.7.4, measured): radius 8 px, border 1 px; header 56 px, 16 px text of weight 600, 24 px at the sides;
  body 24 px. Small: 38 px, 14 px text, 12 px. `inner`: the header on 2 % black, the body 16 px by 24 px.
- **B2. Header.** No title, `extra` and tabs: no header. Only `extra`: it stands at the end. `0` is shown, an empty string is not.
- **B3. Long header.** A title given as text stays on one line and ends with an ellipsis (React). A title given as a snippet is not
  cut, so a field or a button in it works (Vue issue 7363). A long `extra` wraps and does not push the title out or leave the
  card (React issues 12680, 24232). The header grows with what it holds.
- **B4. Cover.** Cut to the corners of the card whatever it holds (React issue 49854), and only to the corners it touches: under a
  header its top corners are square (in React they are round there, observed). The focus ring of a link in it stays visible. A
  child with `hidden` stays hidden.
- **B5. Body.** Without `children` there is no body. A card stretched to a height has its actions at the bottom, and
  `styles.body` with `overflow: auto` scrolls (React issue 19621).
- **B6. Actions.** Cells of equal width with a line between them; a long text wraps. An empty entry is skipped, an empty list draws
  nothing. Cells that do not fit take another row. Gray text, the primary color on hover.
- **B7. `loading`.** Our `Skeleton`: 4 lines, `active`, no title, in place of the content, which is not mounted. The header, the
  cover and the actions stay, as in all three. The body has `aria-busy="true"`. The lines fill the body, and give 200 px to a card
  that takes its width from its content (a flex row, an `inline-block`), which would shrink to its paddings without them.
- **B8. `hoverable`** raises the card under a mouse and gives it a pointer (React). It is a look only: the page puts a link or a
  button in the card. A finger leaves no raised card behind.
- **B9. Tabs.** Our Tabs in the header, large, or small in a small card. The page shows the content of the selected tab as
  `children`. The gray line of the bar is the line of the header. Closable tabs
  (`tabProps.type="editable-card"`) keep their bar when the last one is closed, for its "+" (React issue 43415); with `hideAdd` it goes.
- **B10. Cells.** A card with a `CardGrid` has no padding in its body. The lines between cells are 1 px, the four corners are round. In a
  stretched card the cells fill the body. A raised cell at a corner takes its rounding, so its border follows the corner. The
  body cuts the cells at its corners and cannot be scrolled (`contain: paint`): the lines of the cells lie past it.
- **B15. `CardMeta`.** 16 px from the avatar to the text, 8 px between the title and the description. The title follows B3. Beside an
  avatar that leaves no room for a word the text goes under it.
- **B11.** A card asks its container for no width: in a flex row it shrinks beside its neighbors (React issue 50724; two cards with
  a long title in 200 px were 445 px wide each, observed). A long word wraps.
- **B12.** A card in a card keeps its own look: no rule of the outer one reaches it (NG-ZORRO issue 7414).
- **B13.** A wrong `size`, `type` or `variant` throws outside production; in production the default is used.
- **B14.** Server markup equals the first client paint (Q5).

## A11y

- The root is a `div` with no role; the page may give it `role` and `aria-labelledby`.
- The title is not a heading, as in our Modal: the level depends on the page. A heading goes in as a snippet and takes the look of
  the title, without margins of its own.
- The actions are a list. A control in them is a link or a button of the page: an icon alone cannot be reached from a keyboard.
  The examples of React show bare icons; ours show buttons with names.
- With tabs the body is the panel of the selected tab (Q3) and a Tab stop. Its focus ring goes around it, over what the cells and
  the actions paint.
- Forced colors: `borderless`, the raised card and the cells have a border in a system color.

## Colors and tokens

`--ads-card-*` with the values of the React token table: background, border `#f0f0f0`, the gray header 2 % black, action text 45 %
black (3.4:1 on white, `tokens-accessible.css` darkens it), the shadow of `borderless`, the shadow of `hoverable`, paddings, header
heights and text sizes.

## Dependencies

- **Whole (public components):** Skeleton (`loading`) and Tabs (`tabList`), as planned. Both are in `origin/main`.
- **Part or primitive (`internal/`):** `tabs` (`panel.ts`), new with this component (Q3): what a Card tells its Tabs about the
  panel outside of them. Helpers: `semantic.ts`,
  `options.ts`, `env.ts`.
- **Shared state:** a context between Card and `CardGrid` (B10).
- **Not in the library:** Avatar (1.x). The `avatar` of `CardMeta` is a snippet, so nothing waits for it; the examples use a picture.
- **`internal/config`** (2026-12-18, with ConfigProvider): `size` defaults to the `componentSize` of the providers above when it is a size of the card (`specs/config-provider.md`, C1, C7, C8).

## Scope (section 5.4)

- **Core and cheap React additions:** everything in the API above.
- **Reserved, additive later:** default values from ConfigProvider.
- **Not taken:** `headStyle`, `bodyStyle`, `bordered` (deprecated); `nz-card-tab` (Angular-only, `tabList` does it); `loading` of the
  actions and of `extra` (React issue 47489, open); a level of the shadow (React issue 37684, `style` does it); the function form of
  `classNames` and `styles`; tabs at another side (React issues 32673, 33497, refused there too).

## Quality matrix

| Row | Status | Where |
|---|---|---|
| WAI-ARIA | test | `tests/Card.test.ts`, against the APG pattern "Tabs" |
| Forced colors | test | `e2e/forced-colors.spec.ts` |
| IME | n/a | the card has no text input of its own |
| Touch | test | `e2e/card-touch.chromium.spec.ts`: a tap on a hoverable card, on a cell and on a tab |
| Browsers | test | `e2e/card.spec.ts` |
| Browser floor | test | `npm run test:floor` |
| Screen reader | manual pending | the tabs and their panel speak (Q4) |

## Решения владельца (2026-12-17)

- **Q1. Form of `actions`.** A: an array, `(string | number | Snippet<[index: number]>)[]`, as in React and Angular; the index lets
  one snippet draw any number of actions from data (NG-ZORRO issues 3204, 8580). B: one snippet with a new component `CardAction` for
  each action, close to the slot of Vue. Accepted: A.
- **Q2. Hover in the dark theme.** A: the shadow of React and a lighter border, so that the change is seen. B: as React. Accepted: A.
- **Q3. Tabs and the body.** A: the body is the panel of the selected tab (`role="tabpanel"`, named by the tab). Tabs reads a small
  context of `internal/` for it; its props do not change. B: the body is a plain `div`, the tabs control nothing. Accepted: A.
- **Q4. Narrowings and the screen reader.** `tabList` without `children`, `tabProps` without `items`, `children`, `activeKey` and
  `tabPlacement`; the matrix row `manual pending`. Accepted as written.
- **Q5. Padding of a card with cells in the server markup.** A: `:has()` in the CSS, and a class as soon as the script runs. An
  engine without `:has()` (Chrome before 105, Firefox before 121) shows the padding until then; a new line in `ENHANCEMENTS` of the floor
  audit. B: no `:has()`: every browser shows it until then. Accepted: A.

## Список тестов

- `tests/Card.test.ts`: B2, B3, B5 to B7, B9, B13, the parts, A11y, axe. `tests/CardServer.test.ts`: B14.
- `tests/Tabs.test.ts`: the context of Q3. `tests/commonProps.test.ts`: the three components in the table.
- `e2e/card.spec.ts` (three engines): B1, B3 to B6 and B8 to B12, both directions, both themes, a swap of `loading`.
- `e2e/forced-colors.spec.ts`; `tests/docs/card-page.test.ts` and `docs/e2e/site.spec.ts`: the page.
