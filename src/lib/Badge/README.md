# Badge

A small mark on the corner of an element: a number or a dot. Without children it stands in a line of text, with a status
and its text. `BadgeRibbon` is a strip with a short text on the corner of a card.

The API is inspired by Ant Design (MIT); the implementation is original for Svelte.

## Usage

Import the design tokens once in the application entry point:

```ts
import 'svelte-ant-design/tokens.css';
```

```svelte
<script lang="ts">
  import { Badge, BadgeRibbon } from 'svelte-ant-design';
</script>

<Badge count={5} title="5 unread messages">
  <a href="/inbox">Inbox</a>
</Badge>
<Badge count={120} />
<Badge dot title="New notifications">
  <img src="/me.png" alt="Profile" />
</Badge>
<Badge status="success" text="Running" />
<Badge count={25} color="#000" styles={{ indicator: { color: '#fadb14' } }} />

<BadgeRibbon text="New" color="gold">
  <article>Card</article>
</BadgeRibbon>
```

## Badge props

| Prop | Type | Default | Description |
|---|---|---|---|
| `count` | `number \| string \| Snippet` | — | The number, a short text, or a snippet that replaces the mark. |
| `overflowCount` | `number` | `99` | A larger number is shown as `99+`. |
| `showZero` | `boolean` | `false` | Shows the mark when `count` is `0`. |
| `dot` | `boolean` | `false` | A dot instead of the number. |
| `status` | `'success' \| 'processing' \| 'default' \| 'error' \| 'warning'` | — | A dot in the color of a status; `processing` pulses. |
| `text` | `string \| Snippet` | — | The text after a dot that stands alone. |
| `color` | `string` | — | The fill: a preset (`pink`, `red`, `yellow`, `orange`, `cyan`, `green`, `blue`, `purple`, `geekblue`, `magenta`, `volcano`, `gold`, `lime`) or any CSS color. Without a `count` it draws a dot. |
| `size` | `'medium' \| 'small'` | `'medium'` | The number is 20 px or 14 px high. |
| `offset` | `readonly [number \| string, number \| string]` | — | Moves the mark from its corner: towards the end of the line, then down. Only with children. |
| `title` | `string \| null \| false` | the number | The tooltip, and what a screen reader reads instead of the number. `null` and `false` remove the tooltip only. |
| `children` | `Snippet` | — | The element that carries the mark. |
| `classNames`, `styles` | parts `root`, `indicator` | — | Extra classes and inline styles for the parts. |
| `class`, `style` | `string` | — | Class and inline style of the root. |

## BadgeRibbon props

| Prop | Type | Default | Description |
|---|---|---|---|
| `text` | `string \| Snippet` | — | The text; without it no ribbon is drawn. |
| `color` | `string` | — | A preset or any CSS color. |
| `placement` | `'start' \| 'end'` | `'end'` | The side; it follows the direction of the text. |
| `children` | `Snippet` | — | The card. |
| `classNames`, `styles` | parts `root`, `indicator`, `content` | — | Extra classes and inline styles for the parts. |
| `class`, `style` | `string` | — | Class and inline style of the root. |

Native attributes go to the root (`<span>`, or `<div>` for the ribbon).

## Accessibility

- The mark is not a control. In a link or a button it becomes part of its name.
- A screen reader reads the whole number once, or the `title` in its place. A dot says nothing until it has a `title`.
- A change of the number is not announced; use a live region of your own if it matters.
- The text on a fill is white, and black where white is below 3:1. With `tokens-accessible.css` and in the dark theme
  every text on a preset reaches 4.5:1. A text color of your own (`styles.indicator`, `styles.content`) wins: its
  contrast is yours to check.
- Nothing moves on the first render, and nothing at all with reduced motion.
- Not yet checked with a real screen reader.

## Notes

- Differences from Ant Design: `Badge.Ribbon` is `BadgeRibbon`; the black text above; `title` is read by a screen reader,
  for a dot too; a ribbon without a text is not drawn; `classNames` and `styles` take objects. Global defaults come from the
  `badge` and `ribbon` keys of ConfigProvider (their `classNames` and `styles`).
