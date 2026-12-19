# Divider

A line that separates content: horizontal between blocks, with an optional title in it, or a short vertical line between
inline items such as links.

The API is inspired by Ant Design (MIT); the implementation is original for Svelte.

## Usage

Import the design tokens once in the application entry point:

```ts
import 'svelte-ant-design/tokens.css';
```

```svelte
<script lang="ts">
  import { Divider } from 'svelte-ant-design';
</script>

<p>First part.</p>
<Divider />
<p>Second part.</p>

<Divider titlePlacement="start">Payment</Divider>
<Divider plain>or</Divider>
<Divider variant="dotted" size="small" />

<p>
  <a href="/edit">Edit</a>
  <Divider vertical />
  <a href="/delete">Delete</a>
</p>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | The direction of the line. Wins over `vertical`. |
| `vertical` | `boolean` | `false` | A shorter way to write `orientation="vertical"`. |
| `titlePlacement` | `'start' \| 'center' \| 'end'` | `'center'` | Where the title stands; `start` is on the right in a right-to-left page. |
| `plain` | `boolean` | `false` | The title as body text instead of a heading. |
| `dashed` | `boolean` | `false` | A dashed line, the same as `variant="dashed"`. |
| `variant` | `'solid' \| 'dashed' \| 'dotted'` | `'solid'` | The style of the line. Wins over `dashed`. |
| `size` | `'small' \| 'medium' \| 'middle' \| 'large'` | — | The space above and below a horizontal line: 8, 16 or 24 px. Unset: 24 px, or 16 px with a title. |
| `children` | `Snippet` | — | The title, in a horizontal line only. |
| `classNames` | `Partial<Record<'root' \| 'rail' \| 'content', string>>` | — | Extra classes for the parts; `rail` is every piece of the line. |
| `styles` | `Partial<Record<'root' \| 'rail' \| 'content', Record<string, string \| number>>>` | — | Inline styles for the parts. |
| `class`, `style` | `string` | — | Class and inline style of the root. |

Native attributes go to the root: a `<div>`, or a `<span>` for a vertical line, so it can stand inside a paragraph.

A wrong value of `orientation`, `titlePlacement`, `variant` or `size`, and a title in a vertical line, throw an error
outside production; in production the default is drawn and the title of a vertical line is left out.

## Accessibility

- A line without a title is a `separator`; a vertical one also says `aria-orientation="vertical"`.
- A line with a title has no role: the title is ordinary content (put a heading element in it for a section heading) and
  the pieces of the line are hidden from assistive technology.
- The divider is not focusable. Not checked with a screen reader: it has no speech of its own.

## Tokens

`--ads-divider-color`, `--ads-divider-text-color`, `--ads-divider-plain-text-color`, `--ads-divider-orientation-margin`
(the share of the free width the near line takes at `start` and `end`, `0.05`), `--ads-divider-text-padding-inline`,
`--ads-divider-vertical-margin-inline`.

## Notes

- Differences from Ant Design: `orientationMargin` is not taken (deprecated there); set the share of the near line with
  `--ads-divider-orientation-margin` on the divider (`style="--ads-divider-orientation-margin: 0"` keeps only its 8 px). A line with a title has no `separator` role. `classNames` and `styles` take objects.
- A horizontal divider is as wide as its container. In a container that takes the width of its content (an inline
  block, a flex item without a width) it is as wide as that content: give the container a width.
- Global defaults come from the `divider` key of ConfigProvider (`variant` and the look).
