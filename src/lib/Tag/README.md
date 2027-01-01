# Tag

A small label for a property or a category: text, an optional icon before it and an optional close button after it.
`CheckableTag` is a tag that toggles like a button; `CheckableTagGroup` is a set of them with one value or several.

The API is inspired by Ant Design (MIT); the implementation is original for Svelte.

## Usage

Import the design tokens once in the application entry point:

```ts
import 'svelte-ant-design/tokens.css';
```

```svelte
<script lang="ts">
  import { CheckableTag, CheckableTagGroup, Tag } from 'svelte-ant-design';

  let checked = $state(false);
  let topics = $state<Array<string | number>>(['Books']);
</script>

<Tag>Tag 1</Tag>
<Tag color="success">success</Tag>
<Tag color="blue" variant="solid">blue</Tag>
<Tag color="#f50" variant="outlined">#f50</Tag>
<Tag closable onclose={(event) => console.log('closed', event)}>Closable</Tag>
<Tag href="https://example.com" target="_blank">Link</Tag>

<CheckableTag bind:checked>Movies</CheckableTag>
<CheckableTagGroup
  aria-label="Topics"
  options={['Movies', 'Books', 'Music']}
  multiple
  bind:value={topics}
/>
```

## Tag props

| Prop | Type | Default | Description |
|---|---|---|---|
| `color` | `string` | — | A preset (`magenta`, `pink`, `red`, `volcano`, `orange`, `gold`, `yellow`, `lime`, `green`, `cyan`, `blue`, `geekblue`, `purple`), a status (`success`, `processing`, `warning`, `error`, `default`) or any CSS color. |
| `variant` | `'filled' \| 'solid' \| 'outlined'` | `'filled'` | A light fill, a full fill, or a light fill with a border. |
| `icon` | `Snippet` | — | An icon before the text. |
| `closable` | `boolean \| { closeIcon?: Snippet; disabled?: boolean; 'aria-label'?: string }` | `false` | Shows the close button; the object also sets its icon, whether it is disabled and its accessible name. |
| `closeIcon` | `Snippet \| boolean \| null` | — | `true` shows the default cross, a snippet replaces it, `false` and `null` hide the button. |
| `onclose` | `(event: MouseEvent) => void` | — | Called when the close button is pressed; the tag then removes itself unless you call `event.preventDefault()`. |
| `disabled` | `boolean` | `false` | Dims the tag; the close button and the link do nothing. |
| `href`, `target` | `string` | — | Makes the tag a link. |
| `children` | `Snippet` | — | The text. |
| `classNames` | `Partial<Record<'root' \| 'icon' \| 'content' \| 'close', string>>` | — | Extra classes for the parts. |
| `styles` | `Partial<Record<'root' \| 'icon' \| 'content' \| 'close', Record<string, string \| number>>>` | — | Inline styles for the parts. |
| `class`, `style` | `string` | — | Class and inline style of the root. |

Native attributes go to the root (`<span>`, or `<a>` with `href`).

## CheckableTag props

| Prop | Type | Default | Description |
|---|---|---|---|
| `checked` | `boolean` | `false` | Whether it is checked. Bindable. |
| `onchange` | `(checked: boolean) => void` | — | Called once per press with the new state. |
| `icon` | `Snippet` | — | An icon before the text. |
| `disabled` | `boolean` | `false` | It does not toggle. |
| `children` | `Snippet` | — | The text. |
| `class`, `style` | `string` | — | Class and inline style of the button. |

## CheckableTagGroup props

| Prop | Type | Default | Description |
|---|---|---|---|
| `options` | `Array<string \| number \| { value; label?: string \| Snippet; class?; style?; disabled? }>` | `[]` | The items; a string or a number is value and label. |
| `value` | `string \| number \| Array<string \| number> \| null` | — | The checked value (`null` for none) or, with `multiple`, the checked values in the order of the options. Bindable. |
| `multiple` | `boolean` | `false` | Several items can be checked. |
| `disabled` | `boolean` | `false` | No item toggles. |
| `onchange` | `(value) => void` | — | Called once per press with the new value. |
| `classNames`, `styles` | `root`, `item` | — | Extra classes and inline styles for the parts. |
| `class`, `style` | `string` | — | Class and inline style of the group. |

## Accessibility

- The tag itself has no role. The close button is a real `<button>` named `Close` (rename it with
  `closable={{ 'aria-label': 'Remove Books' }}`): Tab reaches it, Enter and Space press it.
- When a tag removes itself, focus is not moved: if your list can lose the focused tag, move the focus yourself.
- A link tag with a close button keeps a `<span>` around a link and the button: a button may not stand inside a link.
- `CheckableTag` is a toggle button (`aria-pressed`). Give a `CheckableTagGroup` a name with `aria-label`.
  A required group (`aria-required`, which a required `FormItem` gives) says "required" in its description, since ARIA has no
  required group.
- With `tokens-accessible.css` every text reaches 4.5:1; the dark theme reaches it without the file. The text on the
  light fill of a CSS color you give is in that color: its contrast is yours to check.
- Not yet checked with a real screen reader.

## Notes

- Differences from Ant Design: the deprecated `bordered` is not taken (use `variant`); the text on a full fill is black
  or white, whichever contrasts more (Ant Design writes white); the close button and the CheckableTag are native
  buttons; `classNames` and `styles` take objects. Global defaults for `closeIcon` and `variant` come
  from the `tag` key of ConfigProvider.
