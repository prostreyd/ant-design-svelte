# Empty

A placeholder for "there is nothing here": a picture, a line of text and, if you give them, actions. It holds no data and is
not interactive.

The API is inspired by Ant Design (MIT); the implementation is original for Svelte, **except the two built-in pictures**: they
are Ant Design's own drawings (MIT License, Copyright (c) 2015-present Ant UED), with their colors taken from tokens. The
notice is in `THIRD-PARTY-NOTICES.md` of the package.

## Usage

Import the design tokens once in the application entry point:

```ts
import 'svelte-ant-design/tokens.css';
```

```svelte
<script lang="ts">
  import { Button, Empty } from 'svelte-ant-design';
</script>

<Empty />
<Empty image="simple" description="No tasks">
  <Button type="primary">Add a task</Button>
</Empty>
```

Your own picture is the address of an image or a snippet:

```svelte
<Empty image="/pictures/box.svg" description="The box is empty" />

<Empty description="Nothing yet">
  {#snippet image()}
    <MyDrawing />
  {/snippet}
</Empty>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `description` | `string \| number \| Snippet \| false \| null` | `'No data'` | The text under the picture. `false`, `null` and `''` draw none; `0` is shown. |
| `image` | `'default' \| 'simple' \| string \| Snippet \| false \| null` | `'default'` | A built-in picture, the address of an image or a snippet. `false`, `null` and `''` draw none. A file named like a keyword is written `./simple`. |
| `imageAlt` | `string` | — | The text alternative of a built-in or URL picture. `''` hides it. |
| `children` | `Snippet` | — | Actions under the text. |
| `classNames` | `Partial<Record<'root' \| 'image' \| 'description' \| 'footer', string>>` | — | Extra classes for the parts. |
| `styles` | `Partial<Record<'root' \| 'image' \| 'description' \| 'footer', Record<string, string \| number>>>` | — | Inline styles for the parts. |
| `class`, `style` | `string` | — | Class and inline style of the root. |

Native attributes go to the root `<div>`.

## Accessibility

- While there is a text, the built-in and URL pictures are decorative, so the text is read once.
- With `description={false}` the picture is an image named `No data`; `imageAlt` gives it another name.
- A snippet picture is left as you write it.
- The Empty has no role and is not a live region. Announce a result that becomes empty in your page.

## Notes

- The `Select` shows an `Empty` with the simple picture in a list with no option.
- The text `No data` is English until the `locale` of a `ConfigProvider` above translates it; `description` and `imageAlt` win over it.
- Differences from Ant Design: `image="simple"` instead of `Empty.PRESENTED_IMAGE_SIMPLE`, `imageAlt` is new, `classNames` and
  `styles` take objects. A default empty state for the whole application is the `renderEmpty` of ConfigProvider.
