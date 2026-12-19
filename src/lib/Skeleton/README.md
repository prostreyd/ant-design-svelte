# Skeleton

A gray outline of the content that is still loading: a title, lines of text and an avatar. `SkeletonButton`,
`SkeletonAvatar`, `SkeletonInput`, `SkeletonImage` and `SkeletonNode` are separate shapes to lay out by hand.

The API is inspired by Ant Design (MIT); the implementation is original for Svelte.

## Usage

Import the design tokens once in the application entry point:

```ts
import 'svelte-ant-design/tokens.css';
```

```svelte
<script lang="ts">
  import { Skeleton, SkeletonButton, SkeletonNode } from 'svelte-ant-design';

  let loading = $state(true);
</script>

<section aria-busy={loading}>
  <Skeleton {loading} active avatar paragraph={{ rows: 4 }}>
    <p>The loaded text.</p>
  </Skeleton>
</section>

<Skeleton title={false} paragraph={{ rows: 2, width: ['100%', 160] }} />
<SkeletonButton size="large" shape="round" />
<SkeletonNode style="width: 160px; height: 64px" />
```

## Skeleton props

| Prop | Type | Default | Description |
|---|---|---|---|
| `loading` | `boolean` | `true` | `false` shows `children` in place of the skeleton. |
| `active` | `boolean` | `false` | A light runs over the shapes. |
| `avatar` | `boolean \| { size?, shape? }` | `false` | An avatar before the text. `size`: a keyword or pixels, `large` by default. `shape`: `circle`, or `square` beside a title with no paragraph. |
| `title` | `boolean \| { width? }` | `true` | The first line: 38 % wide, 50 % beside an avatar, 100 % without a paragraph. |
| `paragraph` | `boolean \| { rows?, width? }` | `true` | 3 lines, or 2 with an avatar or without a title. One `width` is of the last line, an array goes line by line. |
| `round` | `boolean` | `false` | Fully rounded ends of the title and the lines. |
| `children` | `Snippet` | — | The loaded content, not mounted while the skeleton is shown. |
| `classNames`, `styles` | parts `root`, `header`, `section`, `avatar`, `title`, `paragraph` | — | Extra classes and inline styles for the parts. |
| `class`, `style` | `string` | — | Class and inline style of the root. |

A width is a number of pixels or any CSS width.

## Props of the shapes

| Component | Props | Size |
|---|---|---|
| `SkeletonButton` | `active`, `size`, `shape` (`default`, `circle`, `round`, `square`), `block` | 80×40, 64×32, 48×24 |
| `SkeletonAvatar` | `active`, `size` (a keyword or pixels), `shape` (`circle`, `square`) | 40, 32, 24 or the number |
| `SkeletonInput` | `active`, `size`, `block` | 200×40, 160×32, 120×24 |
| `SkeletonImage` | `active` | 96×96 |
| `SkeletonNode` | `active`, `children` | 96×96 |

`size` is `large`, `medium` (default) or `small`; `middle` and `default` are aliases of `medium`. All take `class`, `style`
(for another width or height) and native attributes. They are `<span>` elements, the root of `Skeleton` is a `<div>`.

A `Skeleton` is as wide as its container: use `padding` for the space around it, a `margin` is added to the width. A
container that takes its width from its content (an `inline-block`, a cell of an automatic table) needs a width of its own.

## Accessibility

- A skeleton says nothing to a screen reader: no role, and the shapes are hidden, with what a `SkeletonNode` holds. Put no
  controls in it.
- Set `aria-busy="true"` on the region that loads. If the wait has to be spoken, add one status message for the page.
- With reduced motion the light stops. In high contrast every shape gets an outline.

## Notes

- Differences from Ant Design: `Skeleton.Button` is `SkeletonButton`, and so on; `shape="square"` is a real square; the corners
  are the ones of our `Button` and `Input`; `classNames` and `styles` take objects and only `Skeleton` has them. The parts take
  the `componentSize` of ConfigProvider when they have no `size` of their own.
