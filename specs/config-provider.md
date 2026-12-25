# ConfigProvider specification

Status: **agreed, workflow stage 2 is done** (2026-12-18). The owner chose Q1 B and Q10 B and accepted the
recommendations on the other questions ("В1 Б, В10 Б, остальное как ты предлагаешь"); see "Решения для владельца".

**Source.** The source code of Ant Design (React, Vue, Angular) was **not read** for this component. The comparison uses
documentation and public traces (changelogs). No black-box observation yet; the cells that need one are marked
"not checked".

| Source | Page | Checked |
|---|---|---|
| Ant Design (React) | `components/config-provider/index.en-US.md`, `docs/react/customize-theme.en-US.md`, `CHANGELOG.en-US.md` (docs text only) | `master` branch (6.7.x), 2026-12-18 |
| Ant Design Vue | `components/config-provider/index.en-US.md`, the customize-theme page (docs text only) | `main` branch (4.x), 2026-12-18 |
| NG-ZORRO (Angular) | `docs/global-config.en-US.md`, `docs/i18n.en-US.md`, `docs/direction.en-US.md`, `docs/customize-theme.en-US.md`, `docs/customize-theme-variable.en-US.md` (docs text only) | `master` branch, 2026-12-18 |

**Plan.** `ai/plan/1.0-scope.md` puts ConfigProvider in 1.x, after Layout, Avatar, InputNumber, Upload and Progress, and
rule 5.5 says the global propagation of status and size (ConfigProvider, Form) is v1.1. The owner asked for it now
(2026-12-18); everything here is additive for the components that exist.

## What it is

A component with no look of its own that gives settings to every component of this library inside it: the language of
the built-in texts, the direction (LTR / RTL), the default size, `disabled` for all fields, the theme (colors, radius,
font), where popups go, the empty state of lists. Nested providers override the outer one for their part of the page.

## Расхождения React / Vue / Angular

| Level | React (6.7) | Vue (4.x) | Angular | Difference | Proposal |
|---|---|---|---|---|---|
| Presence | `ConfigProvider` component (context) | `a-config-provider` (provide / inject) | **no component**: `provideNzConfig` (DI token `NZ_CONFIG`), `NzConfigService.set()` at run time, a component may re-provide `NZ_CONFIG` for its subtree | Angular configures through DI, not markup | **Core**, a component (Svelte context) |
| Language | `locale` (object from `antd/locale/*`) | `locale` (from `ant-design-vue/es/locale/*`) | `provideNzI18n(locale)`, `NzI18nService.setLocale()`; default language **Chinese** | Angular default zh | **Core** (Q4) |
| Direction | `direction: 'ltr' \| 'rtl'`, default `ltr` | same | the `dir` attribute on `html`, `body` or any element (CDK bidi); `nzDirection` for Modal service | Angular uses the HTML attribute | **Core** |
| Size | `componentSize: 'small' \| 'medium' \| 'large'` (6.0: `middle` → `medium`) | `componentSize: 'small' \| 'middle' \| 'large'` | none global; `nzSize` per component in `NZ_CONFIG` | the name of the middle size | **Core**; both `medium` and `middle`, as our `size` props |
| Disabled | `componentDisabled: boolean` (4.21) | not in the docs | none | React only | **Cheap React addition** |
| Theme | `theme`: `token`, `algorithm` (functions: default, dark, compact; combinable), `components`, `inherit` (default `true`), `cssVar`, `hashed`, `zeroRuntime` (6.0) | `theme`: `token`, `algorithm`, `components`, `inherit` | build time (Less, CSS files per theme); experimental CSS-variable file with `NZ_CONFIG.theme.primaryColor` at run time | React and Vue the same core; Angular build time | **Core** for `token`, `algorithm`, `inherit`, nested themes (Q3); `components` reserved |
| Popup container | `getPopupContainer: (trigger?) => HTMLElement \| ShadowRoot` | `getPopupContainer(triggerNode, dialogContext)` | per component | Vue passes a second argument | **Core**, named `container` like our components (Q7) |
| Empty state | `renderEmpty: (componentName) => ReactNode` | `renderEmpty`: slot or function | `NZ_CONFIG` `nzDefaultEmptyContent` | | **Core**: `renderEmpty` snippet, reserved in `specs/empty.md` |
| Virtual lists | `virtual: false` turns it off | `virtual` | none | | **Core** |
| Popup width of Select-like | `popupMatchSelectWidth: boolean \| number` (5.5) | `dropdownMatchSelectWidth` (the name React deprecated) | per component | name | **Core**, React name |
| Form defaults | `form`: `validateMessages`, `requiredMark`, `colon`, `scrollToFirstError` (component config) | `form`: `validateMessages`, `requiredMark` | `NZ_CONFIG.form` | React has more keys | **Core** for the two; **cheap** for `colon`, `scrollToFirstError` |
| Space size | `space.size` | `space.size` | `NZ_CONFIG.space` | | **Core** |
| Field look | `variant: 'outlined' \| 'filled' \| 'borderless' \| 'underlined'` (5.19) | none | per component | React only | **Cheap React addition** |
| Per-component config | 70 keys (`button`, `card`, `modal`, …): `className`, `style`, `classNames`, `styles` and some defaults each | none (apart from `form`, `space`, `input`, `pageHeader`) | `NZ_CONFIG.<component>` | React only, very large | **Reserved for later**, additive per key (Q1) |
| Read the config | `ConfigProvider.useConfig()` → `componentSize`, `componentDisabled` (5.3) | none | `inject(NzConfigService)` | | **Cheap React addition**: `getConfig()` |
| Static calls | `ConfigProvider.config({ holderRender, prefixCls, … })` for static `message`, `notification`, `Modal.confirm` | `ConfigProvider.config({ prefixCls })` | services read `NZ_CONFIG` | | **Q9 A.** A `ModalHost`, `MessageHost` or `NotificationHost` placed inside the provider sees it; but with no host the library makes its own layer on `body`, outside every provider, and that layer sees nothing: the same fault as the React static call; that layer takes the settings of the outermost mounted provider |
| Class prefix | `prefixCls`, `iconPrefixCls` | `prefixCls` | Less variable | | **Not taken**: the CSS is compiled with `ads-`; changing it at run time would need styles generated at run time |
| CSP | `csp: { nonce }` (for styles made at run time) | same | none | | **Not taken**: the library makes no `<style>` at run time |
| Wave | `wave` (`disabled`, `showEffect`, `triggerType`) | `wave: { disabled }` | none | | **Not taken**: tied to the React runtime (rule 5.4, its example) |
| Scroll target | `getTargetContainer` (Affix, Anchor) | same | per component | | **Reserved**: no Affix or Anchor yet |
| Popup overflow | `popupOverflow: 'viewport' \| 'scroll'` | none | none | React only | **Reserved** |
| Warnings | `warning: { strict }` | none | none | React only | **Not taken**: our wrong values throw outside production (CLAUDE.md 7); there are no deprecation warnings to group |
| Vue only | — | `autoInsertSpaceInButton`, `input.autocomplete`, `pageHeader.ghost`, `transformCellText` (Table) | — | | **Not taken**: the first deprecated in React; no PageHeader; the others are one component's props |
| Priority | not stated in the docs (not checked) | not stated | "instance parameter > `NZ_CONFIG` > library default" | | own prop > nearest provider > outer provider > default (Q5) |
| Nesting | theme: "tokens not changed in the child inherit the parent"; other props not stated (not checked) | theme: the same | a re-provided `NZ_CONFIG` replaces, or is merged by hand | | every prop not given inherits from the provider above |
| DOM | "via the context API"; no element documented (not checked) | provide / inject | none | | a wrapper element `display: contents` (Q2) |
| A11y | none of its own | none | none | | none of its own; `dir` reaches assistive technology through the wrapper |

## Value forms per prop (rule 5.2, item 4)

| Prop | React | Vue | Angular | Ours | Narrowing |
|---|---|---|---|---|---|
| `locale` | object | object | object (DI) | our `Locale` object | not the objects of `antd/locale` (another shape); no narrowing of forms |
| `direction` | `'ltr' \| 'rtl'` | same | attribute | same | none |
| `componentSize` | `'small' \| 'medium' \| 'large'` | `'small' \| 'middle' \| 'large'` | — | `'small' \| 'medium' \| 'middle' \| 'large'` | none |
| `componentDisabled` | `boolean` | — | — | `boolean` | none |
| `theme.token` | object of React token names | same | — | object of React token names, a first set (Q3) | **yes**: only the listed tokens until more are mapped |
| `theme.algorithm` | function or array of functions | same | — | `'default' \| 'dark'` or an array (Q3) | **yes**: no custom algorithm, no `compact` yet |
| `theme.components` | object per component | same | — | reserved | not in the first version |
| `container` (`getPopupContainer`) | function returning `HTMLElement \| ShadowRoot` | function with a second argument | — | `HTMLElement` or `(anchor?: HTMLElement) => HTMLElement` | **yes**: no `ShadowRoot` (our `container` props take none), no Vue second argument (Q7) |
| `renderEmpty` | function returning a node | slot or function | template | `Snippet<[componentName: string]>` | none: a snippet is the Svelte form of a function returning a node |
| `virtual` | `boolean` | `boolean` | — | `boolean` | none |
| `popupMatchSelectWidth` | `boolean \| number` | `boolean \| number` | — | same | none |
| `form` | object | object | — | object | none |
| `space` | `{ size }` | `{ size }` | — | `{ size }` | none |
| `variant` | four keywords | — | — | the same four | none |

## Deprecation check (rule 5.3)

- `autoInsertSpaceInButton` (React): struck through, replaced by `button.autoInsertSpace`. Not taken; `autoInsertSpace`
  itself is not taken by our Button (the content of a snippet cannot be inspected).
- `dropdownMatchSelectWidth` (React): struck through, replaced by `popupMatchSelectWidth`. Vue keeps the old name. We
  take `popupMatchSelectWidth` (our Select already has it).
- `componentSize` `middle` (React 6.0, changelog #57127 "unify `size` enumeration"): `medium`; we accept both, as every
  `size` of the library (owner decision of 0.28.0).
- Nothing else is marked.

## API

```svelte
<ConfigProvider
  locale={ru}
  direction="rtl"
  componentSize="small"
  theme={{ token: { colorPrimary: '#00b96b', borderRadius: 4 }, algorithm: 'dark' }}
>
  <App />
</ConfigProvider>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `locale` | `Locale` | inherited; English at the top | `svelte-ant-design/locales/en`, `ru`, `zh-cn` (Q4) |
| `direction` | `'ltr' \| 'rtl'` | inherited; none at the top | sets `dir` on the wrapper and on popups |
| `componentSize` | `'small' \| 'medium' \| 'middle' \| 'large'` | inherited | the default `size` of components that have one |
| `componentDisabled` | `boolean` | inherited | the default `disabled` of fields and buttons |
| `theme` | `{ token?, algorithm?, inherit? }` | inherited | Q3 |
| `container` | `HTMLElement \| ((anchor?: HTMLElement) => HTMLElement)` | inherited; `document.body` | default `container` of popups, Modal, Drawer, Message, Notification |
| `renderEmpty` | `Snippet<[componentName: string]>` | inherited | the empty state of Select, Table (and later List, Transfer…) |
| `virtual` | `boolean` | inherited | `false` turns the virtual list of Tree off. A Table is virtual only by its own `virtual`, which wins (C1); our Select has no `virtual` |
| `popupMatchSelectWidth` | `boolean \| number` | inherited | Select (the one component with the prop now) |
| `variant` | `'outlined' \| 'filled' \| 'borderless' \| 'underlined'` | inherited | the default `variant` of Input, Select, DatePicker, TimePicker |
| `form` | `{ validateMessages?, requiredMark?, colon?, scrollToFirstError? }` | inherited | defaults of `Form` |
| `space` | `{ size? }` | inherited | the default `size` of `Space` |
| `children` | `Snippet` | — | |

`getConfig()` (React `useConfig`): called while a component is created, returns the settings in force there
(`componentSize`, `componentDisabled`, `direction`, `locale`), reactive.

Per-component keys (Q10): `button`, `card`, `modal`, `tag`, `tooltip`, `message`, `notification`, … one per component
we have, each `{ class?, style?, classNames?, styles? }` plus the defaults of the table of keys.

Reserved, additive later (names fixed now): `theme.components`, `theme.algorithm` value `'compact'`,
`getTargetContainer`, `popupOverflow`.

## Table of keys (Q10)

Each key gives `class`, `style`, `classNames`, `styles` (where the component has them) and the defaults below, with the
types of the component's own props. The component's own prop wins (C1); its own class comes after the key's, its own
style and its own parts win (C13). A React "Global Config" prop that the component does not have, or that would be a
new feature, is reserved (last column). Checked against the React API tables on 2026-12-18.

| Key | Component | Defaults | Reserved (React has, we do not) |
|---|---|---|---|
| `alert` | Alert | `variant`, `closable`, `closeIcon`, `successIcon`, `infoIcon`, `warningIcon`, `errorIcon` (the icons exist only in the key) | |
| `badge` | Badge | — | |
| `ribbon` | BadgeRibbon | — | |
| `button` | Button | `shape`, `color`, `variant` (for a button without a `type`; `specs/button.md`, B8), `loadingIcon` (only in the key; `loading.icon` of a button wins) | `autoInsertSpace` (not taken) |
| `card` | Card | `variant` | |
| `cardMeta` | CardMeta | — | |
| `checkbox` | Checkbox | — | |
| `datePicker` | DatePicker | `allowClear`, `suffix`, `variant` | `clearIcon` and the other fields of the clear config |
| `rangePicker` | DateRangePicker | `allowClear`, `suffix`, `separator`, `variant` | as above |
| `divider` | Divider | `variant` | |
| `drawer` | Drawer | `closable`, `focusable`, `mask` | |
| `dropdown` | Dropdown (`classNames`, `styles`) | — | |
| `empty` | Empty | `image` | |
| `form` | Form | `colon`, `labelAlign`, `requiredMark`, `scrollToFirstError`, `tooltip`, `validateMessages` (merged key by key), `variant` | |
| `input` | Input (also the Input inside InputSearch and InputPassword) | `variant` | the clear config |
| `textArea` | InputTextArea | `variant` | |
| `inputSearch` | InputSearch | `searchIcon` | `variant` (InputSearch passes its own) |
| `inputPassword` | InputPassword | `iconRender` | `variant` |
| `otp` | InputOTP | `variant` | |
| `menu` | Menu | `expandIcon` | |
| `message` | MessageHost and the layer of `message.*` with no host | the settings of `MessageHost` (`top`, `duration`, `maxCount`, `container`, `closable`, `labels`, `classNames`, `styles`, `stack`) | `className`, `style` (a message has `classNames`) |
| `modal` | Modal and the static dialogs | `cancelButtonProps`, `centered`, `closable`, `closeIcon`, `focusable`, `mask`, `okButtonProps` | |
| `notification` | NotificationHost and the layer of `notification.*` with no host | the settings of `NotificationHost` | `className`, `style` |
| `pagination` | Pagination | `showSizeChanger`, `totalBoundaryShowSizeChanger` | |
| `popconfirm` | Popconfirm (`classNames`, `styles`) | — | the shared tooltip settings (`arrow`, `trigger`, delays) |
| `popover` | Popover (`classNames`, `styles`) | — | as above |
| `radio` | Radio and RadioButton | — | |
| `select` | Select | `allowClear`, `loadingIcon`, `menuItemSelectedIcon`, `removeIcon`, `showSearch`, `suffix`, `variant` | `autoComplete`, the clear config |
| `skeleton` | Skeleton | — | |
| `space` | Space | `size` | |
| `spin` | Spin | `indicator` | |
| `switch` | Switch | — | |
| `table` | Table | `expandable`, `rowKey`, `scroll` | |
| `tabs` | Tabs | `addIcon`, `indicator`, `more`, `removeIcon` | |
| `tag` | Tag | `closeIcon`, `variant` | |
| `timePicker` | TimePicker and TimeRangePicker | `allowClear`, `suffix`, `variant` | the clear config |
| `tooltip` | Tooltip (`classNames`, `styles`) | — | `unique`, `arrow`, `trigger`, delays (`specs/tooltip.md`) |
| `tree` | Tree | — | |
| `typography` | TypographyText, TypographyParagraph, TypographyTitle, TypographyLink | — | |

Order for `message` and `notification`: the option of one call > the host's props > the key of the providers above the
host (with no host: of the outermost provider) > `message.config()` / `notification.config()` > the defaults.

## Behavior

Each item gets a test; numbers are final after stage 2.

- **C1. Priority.** A prop given to a component wins over every provider, `false` and `0` included; then the nearest
  provider; then the outer ones; then the library default (Q5).
- **C2. Nesting.** A provider inherits every setting it does not set from the provider above; `locale` and `theme.token`
  merge key by key (a child changing `colorPrimary` keeps the parent's `borderRadius`); `theme.inherit: false` starts
  from the library default instead.
- **C3. Reactivity.** Changing any prop of a provider updates the components inside in place, without remounting them
  (no change of the DOM tree between "no theme" and "a theme": the React FAQ documents a remount there).
- **C4. Wrapper.** One `div` with `display: contents` (Q2): no box, no effect on flex or grid layout of the children.
  It carries `dir` when `direction` is set and the theme attributes when `theme` is set; otherwise only the class
  `ads-config-provider`.
- **C5. Portals.** Everything a component inside moves out of the tree (popups of Select, Tooltip, Popover, Dropdown,
  DatePicker, Modal, Drawer, Message, Notification) gets the same `dir` and theme as the wrapper, so it looks and reads
  like the place it came from.
- **C6. Language.** Every built-in text of the library (button labels, `aria-label`s, the texts of Pagination, Table,
  Typography, Empty, Form messages, the panels of DatePicker and TimePicker) comes from `locale`; a text given as a prop
  wins. Without a provider the texts are English, as now.
- **C7. Size.** A component takes `componentSize` when its own `size` is not given, after a `SpaceCompact` around it:
  Button, Input, InputTextArea, InputOTP (InputPassword and InputSearch through their Input), Select, DatePicker,
  DateRangePicker, TimePicker, TimeRangePicker, RadioGroup (its buttons), Switch, Pagination (after the small size of
  `responsive` on a narrow screen), Card, Tabs, Table, Spin, SkeletonAvatar, SkeletonButton, SkeletonInput. A size the
  component does not have leaves its own default (Switch and Card have no `large`). The components inside another one
  take it too (the Spin and the Pagination of a Table). Not taken: Divider (its `size` is the margin, and the default
  depends on the title), Badge (not documented for it in React, not checked), Drawer (its `size` is the width), Space
  (it has the key `space.size`), SpaceCompact (it gives its own size to its children).
- **C7a. Container.** `container` moves what the components open into another element. A panel is kept inside what a
  box with `overflow` shows of it (`specs/popup.md`, "Keeping a panel inside what its container shows"); one higher than the
  box is still cut.
- **C8. Disabled.** The fields and Button take `componentDisabled` when their own `disabled` is not given: Button,
  Input, InputTextArea, InputOTP, InputPassword, InputSearch, Select, DatePicker, DateRangePicker, TimePicker,
  TimeRangePicker, Checkbox, CheckboxGroup, Radio, RadioButton, RadioGroup, Switch. An item of a group follows its
  group, which follows the provider (a group with `disabled={false}` enables its items). Not taken (they are not
  fields): Tag, CheckableTag, CheckableTagGroup, Pagination, Tree, Menu, Dropdown, Popconfirm, Typography, Tabs.
- **C8a. Variant.** Input, InputTextArea, InputOTP, Select, DatePicker, DateRangePicker, TimePicker, TimeRangePicker take
  `variant` when their own is not given.
- **C8b. Form (Q6).** A `Form` is a source of `componentDisabled`, `componentSize` and `variant` (its `disabled`, `size`,
  `variant`) for the components inside, over the providers around it; what it does not set comes from them.
- **C9. Theme.** `theme.token` sets the values on the wrapper and on what is moved out of it; the shades of a color come
  from its palette as the default values come from the palette of the default seed (`internal/config/themeMap.ts`,
  written by `npm run generate:theme-map` from `tokens.css`), sizes follow their seed in proportion. The wrapper is marked
  `data-ads-theme`: `dark` (`algorithm: 'dark'`), `light` (`'default'`) or `inherit` (no algorithm: the palette of the page,
  also when `<html>` has `data-theme="dark"`); `tokens.css` declares the tokens again there. A color without an algorithm
  takes the light shades. A token not supported, or a value of the wrong kind, throws outside production.
- **C10. Server render.** The wrapper, its `dir` and the theme values are in the server HTML; hydration changes nothing.
- **C12. Static calls (Q9).** With no host mounted, the layer the library makes on `body` for `message.*`, `modal.*`,
  `notification.*` takes the settings of the outermost mounted provider (language, direction, theme, keys); a host placed
  in the tree takes those of the providers above it.
- **C13. Per-component keys (Q10).** `<key>.class` and `<key>.style` join the component's own (the component's last);
  `<key>.classNames` and `<key>.styles` merge part by part with the component's (the component's last); every other
  default follows C1.
- **C11. Wrong values** throw outside production and fall back to the inherited value in production (CLAUDE.md 7).

## A11y

ConfigProvider draws nothing a user sees or reaches. `display: contents` is set on a `div` with no role: the known
browser faults of `display: contents` (lost role and name) concern elements with a role such as `button` or `table`.
`direction` must reach assistive technology: the `dir` attribute does that, also for content moved to `body` (C5).
The components configured keep their own A11y sections; changing their texts through `locale` changes their names.

## Tokens

No tokens of its own. Theme changes the existing `--ads-*` values. `tokens.css` and `tokens-accessible.css` gain a
selector for the wrapper next to `:root` and `:root[data-theme='dark']`, so that the derived tokens are computed again
inside a themed part (a `var()` is resolved where the property is declared: a derived token declared on `:root` keeps
the root's value, whatever the wrapper sets). Additive: the meaning of the existing selectors does not change (Q3).

## Dependencies

- **Whole (public components):** none. `ai/dependencies.md` plans "ConfigProvider → Empty (default empty state)"; our
  Select and Table already draw Empty themselves, and the provider only passes a `renderEmpty` snippet down, so it
  imports no component. A deviation from the plan: decision of the owner (Q8).
- **Part or primitive (`internal/`):** `internal/picker-core` (the type of the calendar and texts of the pickers, which a
  language package carries); **new** `internal/config/`: the context (set by the provider, read by about 30
  components), merging of nested providers, the attributes for portals. It does not exist in `origin/main` (rule 5.1:
  ask, Q8). Existing: `env.ts` (`isProduction`), `portal/` (C5).
- **Package:** `@ant-design/colors` (already a dependency, imported only by `Icon/twoTone.svelte.ts`). Theme needs the
  palette too: the import moves into one shared adapter `internal/palette.ts`, used by Icon and the theme (rule of one
  importing file).
- **Shared state:** the context above. Form keeps its own context; whether it also feeds `disabled`, `size`, `variant`
  to the fields through the new one is Q6.

## Scope v1.0 (section 5.4)

- **Core (React and Vue, same meaning):** `locale`, `direction`, `componentSize`, `theme` (`token`, `algorithm`,
  `inherit`, nesting), `container`, `renderEmpty`, `virtual`, `popupMatchSelectWidth`, `form` (`validateMessages`,
  `requiredMark`), `space`.
- **Cheap React additions:** `componentDisabled`, `variant`, `form.colon`, `form.scrollToFirstError`, `getConfig()`.
- **Per-component keys (Q10 B):** taken, see Q10.
- **Reserved, additive later:** `theme.components`, `compact`, more tokens in `theme.token`, the per-component
  props we do not have and new features (`tooltip.unique`), `getTargetContainer`, `popupOverflow`, `ShadowRoot` in `container`.
- **Not taken (Vue / Angular only):** `autoInsertSpaceInButton`, `input.autocomplete`, `pageHeader`,
  `transformCellText`, the second argument of the Vue `getPopupContainer`, Angular DI tokens and `NzConfigService.set`
  (our props are reactive: changing a prop is the run-time change).
- **Not taken (React only, not suited):** `prefixCls`, `iconPrefixCls`, `csp`, `wave`, `warning`,
  `theme.cssVar`, `theme.hashed`, `theme.zeroRuntime` (all about styles
  made at run time; ours are compiled CSS and variables).

## Cost (estimate)

| Part | Components touched | Days |
|---|---|---|
| context, nesting, `getConfig()`, wrapper | — | 0.5 |
| `direction` with portals | Popup, Modal, Drawer, Message, Notification | 1 |
| `componentSize` | about 16 (Button, Input, Select, pickers, Radio, Switch, Pagination, Table, Card, Tabs, Divider, Skeleton, Badge, Spin) | 1.5 |
| `componentDisabled` | about 12 fields and Button | 1 |
| `locale`: texts of 17 components + pickers + Form messages, three languages | 19 | 3 |
| `theme`: token set, palettes, dark and light nesting, `tokens.css` selectors, portals | tokens, portals | 3–4 |
| `container`, `renderEmpty`, `virtual`, `popupMatchSelectWidth`, `variant`, `form`, `space` | Select, Table, Tree, Input, Form, Space, pickers | 1.5 |
| Form feeding its fields (Q6) | Form | 0.5 |
| page of the site, examples, three views | — | 2 |

About 14 days for the core and the theme, plus 5–6 days for the per-component keys (Q10 B): about 20 days, one release
(Q1 B).

**Per-component keys (Q10).** The React API tables of the 31 components we have mark about 146 props in their "Global
Config" column (counted 2026-12-18; a lower bound: shared tables such as the Tooltip `trigger` and `arrow` and the
Message `config` are not marked the same way, and the specs of Tooltip and Message reserve more names):

| Part | Count | Cost |
|---|---|---|
| `classNames` and `styles` (and `class`, `style`) of each component | about 30 components | 1.5–2 days: one merge in `internal/semantic.ts`, one line per component, one table test for all in `tests/commonProps.test.ts` |
| other defaults (`variant`, `closeIcon`, `centered`, `showSizeChanger`, `expandIcon`, …) | about 80, fewer once the props we do not have are left out | about 3 days: each is one line, a test and a row on the page |
| a "Global config" mark in the API tables of the site | about 30 pages | about 1 day |

Not expensive one by one; about 5–6 days together. Each key is additive and can come later without a break.

## Quality matrix

| Row | Status | Where |
|---|---|---|
| WAI-ARIA | n/a | the provider draws no element with a role and takes no keys; `dir` on popups is tested in `e2e/config-provider.spec.ts` |
| Forced colors | n/a | no look of its own; a theme does not apply in forced colors (the system colors win) |
| IME | n/a | the provider draws no field and takes no text input |
| Touch | n/a | not interactive |
| Browsers | test | `e2e/config-provider.spec.ts` (Chromium, Firefox, WebKit) |
| Browser floor | test | `npm run test:floor`: the ConfigProvider checks (`configProviderPage` in `scripts/floor/smoke.cjs`): the wrapper has no box; the size, the direction and the dark palette come and go; and the CSS audit. `display: contents`: Chromium 65, Firefox 37, Safari 11.1, all under the floor |
| Screen reader | n/a | no speech of its own; the components it configures keep their rows (Q8) |

## Решения для владельца

Decided 2026-12-18.

- **Q1 — B.** Everything in one release: the core, the cheap React additions and the theme.
- **Q2 — A.** The provider draws one `div` with `display: contents` (C4).
- **Q3 — A.** `theme.token` takes React token names, the shades are computed (`@ant-design/colors`); first set
  `colorPrimary`, `colorError`, `colorLink`, `borderRadius`, `fontSize`, `fontFamily`, `controlHeight`, `motion`;
  `algorithm` is `'default' | 'dark'` or an array; nested themes through a new selector in `tokens.css` and
  `tokens-accessible.css` (additive). `colorSuccess`, `colorWarning`, `colorInfo`, `compact` and `theme.components` are
  reserved.
- **Q4 — A.** `svelte-ant-design/locales/en`, `ru`, `zh-cn` grow by the texts of all components; the same object goes to
  `ConfigProvider` and to `DatePicker` / `TimePicker`.
- **Q5 — yes.** The component's own prop wins, `false` and `0` included (C1).
- **Q6 — yes.** Form feeds `disabled`, `size`, `variant` to the fields inside through the same context, in this release.
- **Q7 — yes.** `container` instead of `getPopupContainer`; no `ShadowRoot` for now (additive later); `componentSize`,
  `componentDisabled` as in React.
- **Q8 — yes.** New `internal/config/` in this branch; no import of Empty (a deviation from `ai/dependencies.md`, the
  provider only passes `renderEmpty`); the import of `@ant-design/colors` moves into `internal/palette.ts`, shared by Icon
  and the theme; `Screen reader` is `n/a`.
- **Q9 — A.** The automatic layer of `message.*`, `modal.*`, `notification.*` (no host mounted) takes the settings of the
  outermost mounted provider; a host in the tree still wins.
- **Q10 — B.** Every per-component key now: `class`, `style`, `classNames`, `styles` of every component, and every
  default React marks in the "Global Config" column of a component we have, for the props our component has, in our
  value form. A React key whose prop we do not have, or whose meaning is a new feature (`tooltip.unique`), is listed as
  reserved in the table of keys. The table of keys (key, props, our form) is written at stage 3, component by component.

## Список тестов

- `tests/componentRegistry.ts`: one entry per exported component, read by the table tests below and by `tests/commonProps.test.ts`:
  the props it is drawn with, the settings it takes, its key, or the reason why not.
- `tests/configMerge.test.ts`: C1, C2, C13 (merging of settings, nested keys, `pick`).
- `tests/ConfigProvider.test.ts` (fixtures `ConfigProviderHarness`, `ConfigProbe`): C2–C4, C10, C11, C12, `getConfig`, axe,
  server render and hydration with the original DOM nodes and token values.
- `tests/ConfigProviderDefaults.test.ts` (fixture `ConfigWrap`): C1, C7, C8, C8a, C8b for every component that takes the setting,
  by comparison with the component's own prop. C11 checks the inherited width of an open Select after an invalid override.
- `tests/ConfigProviderKeys.test.ts`: C13 for every key: look, part by part, own class after the key's, every default of
  the table of keys.
- `tests/ConfigProviderHosts.test.ts` (fixture `ConfigHostHarness`): the `message` and `notification` keys, with and
  without a host (C12, C13).
- `tests/ConfigProviderLocale.test.ts` (fixture `ConfigFormHarness`): C6 for every component with texts, C1 for texts, a
  part of a language, nested form validation messages, the English package draws what no provider draws, the three packages have the same keys.
- C3 for every component of `ConfigProviderDefaults` and `ConfigProviderKeys`: the setting changed in place and removed, the
  element stays the same node and draws its own default again.
- `tests/ConfigProviderCoverage.test.ts`: every exported component with `size`, `disabled` or `variant` has the setting
  in the registry, every component a key, every reader of the language a case, or a reason there (rule 5.6).
- `tests/configTheme.test.ts`: C9 (the table `themeMap.ts` is the one of `tokens.css`, the default seeds give the values of
  `tokens.css`, sizes, `motion`, wrong tokens, the palette mark, the wrapper values).
- `tests/tokens.test.ts`, `tests/docs/*-page.test.ts` (with `tests/docs/providerDefaults.ts`): the defaults of the
  component pages read through the provider fallbacks.
- `tests/docs/config-provider-page.test.ts`: the tables of the page against the types, the examples.
- `e2e/config-provider.spec.ts` (`e2e/fixtures/ConfigProviderLab.svelte`, three engines): C4 (no box in flex and grid),
  C5 (dir and theme on tooltip, Modal, Drawer, message, notification, confirm), C9 (a derived token follows the theme,
  dark in light and light in dark, `inherit` on a dark page, a popup carries the values), C12.
- `docs/e2e/site.spec.ts`: the container example keeps both Select options (B2) and the entire tooltip (B3) inside the scroll box.
