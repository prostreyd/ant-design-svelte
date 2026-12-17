# Tabs

One of several panels in the same place, chosen with a row or a column of tabs.

The API is inspired by Ant Design (MIT); the implementation is original for Svelte.

## Usage

Import the design tokens once in the application entry point:

```ts
import 'svelte-ant-design/tokens.css';
```

```svelte
<script lang="ts">
  import { TabPane, Tabs } from 'svelte-ant-design';

  let activeKey = $state('profile');
</script>

<Tabs bind:activeKey aria-label="Account">
  <TabPane key="profile" label="Profile">Name and contacts.</TabPane>
  <TabPane key="orders" label="Orders">Three orders.</TabPane>
</Tabs>
```

The same tabs as an array: `<Tabs items={[{ key: 'profile', label: 'Profile', children: 'Name and contacts.' }]} />`.

`type="editable-card"` asks the page in `onedit` to add or close a tab; the page changes its list.

## Tabs props

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `TabItem[]` | `[]` | The tabs, see TabItem. With a non-empty list the `TabPane` markup is ignored. Two tabs with one key throw outside production. |
| `children` | `Snippet` | — | `TabPane` components. |
| `activeKey` | `string` | — | The key of the selected tab; `bind:activeKey` for two-way use, a plain value is the initial one. By default the first enabled tab. |
| `type` | `'line' \| 'card' \| 'editable-card'` | `'line'` | The look of the tabs; `editable-card` can be closed and added. A wrong value throws outside production. |
| `size` | `'small' \| 'medium' \| 'large' \| 'middle' \| 'default'` | `'medium'` | The size of the bar. `middle` and `default` are aliases of `medium`. A wrong value throws outside production. |
| `tabPlacement` | `'top' \| 'end' \| 'bottom' \| 'start'` | `'top'` | The side of the panel the tabs stand at. A wrong value throws outside production. |
| `centered` | `boolean` | `false` | The tabs stand in the middle while they fit. |
| `tabBarGutter` | `number` | — | The distance between two tabs in pixels. |
| `tabBarStyle` | `string \| Record<string, string \| number>` | — | Inline style of the bar. It wins over `styles.header`; `border-bottom: none` takes the gray line away. |
| `tabBarExtraContent` | `string \| Snippet \| { left?: string \| Snippet; right?: string \| Snippet }` | — | Content beside the tabs: at the end, or at both ends with `left` and `right`. |
| `animated` | `boolean \| { inkBar?: boolean; tabPane?: boolean }` | — | Whether the strip slides and the new panel fades in. By default only the strip. Both stop with reduced motion. |
| `indicator` | `{ size?: number \| ((origin: number) => number); align?: 'start' \| 'center' \| 'end' }` | — | The strip: `size` in pixels or a function of the length of the tab, and `align`. A wrong value throws outside production. |
| `hideAdd` | `boolean` | `false` | Only `editable-card`: no “+” button. |
| `addIcon` | `string \| Snippet` | — | Only `editable-card`: the icon of the “+” button. |
| `removeIcon` | `string \| Snippet` | — | Only `editable-card`: the icon of the close buttons. |
| `destroyOnHidden` | `boolean` | `false` | Removes a panel when it is hidden. |
| `more` | `{ icon?: string \| Snippet; trigger?: 'hover' \| 'click'; popupRender?: Snippet<[{ menu: Snippet; restTabs: TabItem[]; close: () => void }]>; container?: HTMLElement \| ((anchor: HTMLElement \| null) => HTMLElement) }` | — | The “…” button and its list: the icon, what opens it with a mouse (`hover` by default), its content and the element it is moved to. A wrong value throws outside production. |
| `renderTabBar` | `Snippet<[{ tabBar: Snippet }]>` | — | Draws something around the bar; `tabBar` is the ready bar. |
| `locale` | `{ add?: string; remove?: string; more?: string }` | — | What a screen reader says for the buttons: `Add tab`, `Close` (before the name of the tab), `More tabs`. |
| `onchange` | `(activeKey: string) => void` | — | The user selected another tab. |
| `onedit` | `(...args: [event: MouseEvent, action: 'add'] \| [key: string, action: 'remove']) => void` | — | Only `editable-card`: the user asks for a new tab (the event and `add`) or to close one (its key and `remove`). |
| `ontabclick` | `(key: string, event: MouseEvent \| KeyboardEvent) => void` | — | A press on an enabled tab, also on the selected one. |
| `ontabscroll` | `(info: { direction: 'left' \| 'right' \| 'top' \| 'bottom' }) => void` | — | The bar was scrolled. |
| `classNames` | `Partial<Record<'root' \| 'header' \| 'item' \| 'remove' \| 'indicator' \| 'body' \| 'content' \| 'popup', string>>` | — | Extra classes for the parts. |
| `styles` | `Partial<Record<'root' \| 'header' \| 'item' \| 'remove' \| 'indicator' \| 'body' \| 'content' \| 'popup', Record<string, string \| number>>>` | — | Inline styles for the same parts. |
| `class` | `string` | — | An additional CSS class for the root. |
| `style` | `string` | — | Inline style of the root; `styles.root` is written after it. |
| `native attributes` | `HTMLAttributes<HTMLDivElement>` | — | `aria-*` go to the list of tabs, the rest (`id`, `data-*`, handlers) to the root. |

## TabPane props and TabItem fields

| Prop | Type | Default | Description |
|---|---|---|---|
| `key` | `string` | — | The unique key of the tab. |
| `label` | `string \| number \| Snippet` | — | What the tab says. |
| `icon` | `string \| Snippet` | — | An icon before the label, hidden from a screen reader. |
| `children` | `Snippet` | — | The content of the panel; in `items` a text works too. Without it the tab has no panel. |
| `disabled` | `boolean` | — | The tab cannot be selected or closed. |
| `closable` | `boolean` | — | Only `editable-card`: `false` takes the close button away. |
| `closeIcon` | `string \| Snippet \| null \| false` | — | Only `editable-card`: the icon of the close button; `null` and `false` hide the button. |
| `forceRender` | `boolean` | — | Mounts the panel before its first showing and keeps it, also with `destroyOnHidden`. |
| `destroyOnHidden` | `boolean` | — | Removes the panel when it is hidden; by default as the Tabs say. |
| `class` | `string` | — | An additional CSS class for the panel. |
| `style` | `string` | — | Inline style of the panel. |

## Accessibility

- The WAI-ARIA tabs pattern: one `Tab` stop, arrows, `Home` and `End` move the focus, `Enter` and `Space` select, `Delete` closes.
- The `tablist` holds only tabs; the close buttons, "+" and "…" are buttons of their own.
- Give the tabs a name: `aria-label` or `aria-labelledby`. Other names are set in `locale`.
- Not checked with a real screen reader.
