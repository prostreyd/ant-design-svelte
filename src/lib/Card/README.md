# Card

A frame around the content of one subject: a header with a title, a corner and tabs, a picture, the content and a row of
actions. `CardMeta` lays out an avatar, a title and a description; `CardGrid` is a cell of a card cut into cells.

The API is inspired by Ant Design (MIT); the implementation is original for Svelte.

## Usage

Import the design tokens once in the application entry point:

```ts
import 'svelte-ant-design/tokens.css';
```

```svelte
<script lang="ts">
  import { Button, Card, CardMeta } from 'svelte-ant-design';
</script>

{#snippet edit()}
  <Button type="text" block>Edit</Button>
{/snippet}

<Card title="Profile" extra="Online" actions={[edit]}>
  <CardMeta title="Anna Novak" description="Designer, Prague" />
</Card>
```

With tabs the page shows the content of the selected one:

```svelte
<Card tabList={[{ key: 'a', label: 'Text' }, { key: 'b', label: 'Notes' }]} bind:activeTabKey={tab}>
  {tab === 'a' ? 'The text.' : 'The notes.'}
</Card>
```

## Card props

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` | `string \| number \| Snippet` | — | The title in the header. A text stays on one line and ends with an ellipsis, a snippet is shown whole. |
| `extra` | `string \| number \| Snippet` | — | Content at the end of the header. A long one wraps. |
| `cover` | `Snippet` | — | A picture from edge to edge, above the content. It is cut to the corners of the card. |
| `actions` | `(string \| number \| Snippet<[index: number]> \| null \| undefined \| false)[]` | — | The row at the bottom, in cells of equal width. A snippet gets the index of its entry. Empty entries are skipped. |
| `children` | `Snippet` | — | The content. Without it the card has no body. |
| `size` | `'medium' \| 'small' \| 'middle' \| 'default'` | `'medium'` | The size of the header and of the paddings. `middle` and `default` are other names of `medium`. A wrong value throws outside production. |
| `type` | `'inner'` | — | `inner`: a card inside another card, with a gray header. A wrong value throws outside production. |
| `variant` | `'outlined' \| 'borderless'` | `'outlined'` | A border, or a light shadow. A wrong value throws outside production. |
| `hoverable` | `boolean` | `false` | The card is raised under a mouse. Only a look: put a link or a button in the card. |
| `loading` | `boolean` | `false` | A skeleton in place of the content. The header, the picture and the actions stay. |
| `tabList` | `CardTab[]` | — | Tabs in the header: `key`, `label`, `icon`, `disabled`, `closable`, `closeIcon`. The page shows the content of the selected one as `children`. |
| `activeTabKey` | `string` | — | The key of the selected tab; `bind:activeTabKey` for two-way use, a plain value is the initial one. By default the first enabled tab. |
| `tabBarExtraContent` | `string \| Snippet \| { left?: string \| Snippet; right?: string \| Snippet }` | — | Content beside the tabs. It wins over the one in `tabProps`. |
| `tabProps` | `Omit<TabsProps, 'items' \| 'children' \| 'activeKey' \| 'tabPlacement'>` | — | Props of the Tabs in the header, without `items`, `children`, `activeKey` and `tabPlacement`. |
| `ontabchange` | `(key: string) => void` | — | The user selected another tab. |
| `classNames` | `Partial<Record<'root' \| 'header' \| 'title' \| 'extra' \| 'cover' \| 'body' \| 'actions', string>>` | — | Extra classes for the parts. |
| `styles` | `Partial<Record<'root' \| 'header' \| 'title' \| 'extra' \| 'cover' \| 'body' \| 'actions', Record<string, string \| number>>>` | — | Inline styles for the same parts. |
| `class` | `string` | — | An additional CSS class for the root. |
| `style` | `string` | — | Inline style of the root; `styles.root` is written after it. |
| native attributes | `HTMLAttributes<HTMLDivElement>` | — | Go to the root: `id`, `data-*`, `aria-*`, handlers. The native `title` is taken by the prop. |

## CardMeta props

| Prop | Type | Default | Description |
|---|---|---|---|
| `avatar` | `Snippet` | — | A picture or an icon before the text. |
| `title` | `string \| number \| Snippet` | — | A text stays on one line, a snippet is shown whole. |
| `description` | `string \| number \| Snippet` | — | The gray text under the title. |
| `classNames` | `Partial<Record<'root' \| 'avatar' \| 'section' \| 'title' \| 'description', string>>` | — | Extra classes for the parts. |
| `styles` | `Partial<Record<'root' \| 'avatar' \| 'section' \| 'title' \| 'description', Record<string, string \| number>>>` | — | Inline styles for the same parts. |
| `class` | `string` | — | An additional CSS class for the root. |
| `style` | `string` | — | Inline style of the root; `styles.root` is written after it. |
| native attributes | `HTMLAttributes<HTMLDivElement>` | — | Go to the root: `id`, `data-*`, `aria-*`, handlers. The native `title` is taken by the prop. |

## CardGrid props

| Prop | Type | Default | Description |
|---|---|---|---|
| `hoverable` | `boolean` | `true` | The cell is raised under a mouse. |
| `children` | `Snippet` | — | The content of the cell. |
| `class` | `string` | — | An additional CSS class. |
| `style` | `string` | — | Inline style; `width` sets the width of the cell. |
| native attributes | `HTMLAttributes<HTMLDivElement>` | — | Go to the cell: `id`, `data-*`, handlers. |

A card with a `CardGrid` right in its content has no padding. In the server markup the CSS finds the cells with `:has()`; Chrome
before 105 and Firefox before 121 show the padding until the script runs.

## Accessibility

- The title is not a heading, because the level depends on the page: put an `h2` or `h3` in the `title` snippet.
- The actions are a list. Use buttons and links, and give a name to the ones that show only an icon.
- `hoverable` does not make the card a button: put a link or a button in it.
- With tabs the body is the panel of the selected tab, and the title names the list of tabs. While the card loads, its body has
  `aria-busy`.
- Not checked with a real screen reader and on a real touch device.

## Notes

- Differences from Ant Design: `Card.Meta` is `CardMeta`, `Card.Grid` is `CardGrid`; no `defaultActiveTabKey`; a tab of `tabList`
  has no `children`; `classNames` and `styles` take objects.
