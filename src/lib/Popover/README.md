# Popover

A card with a title and content next to an element, with Ant Design-inspired styles and a Svelte 5 API. Unlike a
`Tooltip` it can hold links, buttons and fields, and the keyboard reaches them. It is placed next to its trigger by the
popup primitive of the library (12 placements, flipping at the edge of the screen, an arrow, following scroll and resize).

## Usage

Import the design tokens once in the application entry point:

```ts
import 'svelte-ant-design/tokens.css';
```

```svelte
<script lang="ts">
  import { Button, Popover } from 'svelte-ant-design';
</script>

{#snippet content()}
  <p>Content of the card.</p>
  <a href="/help">Read more</a>
{/snippet}

<Popover title="Title" {content}>
  <Button type="primary">Hover or focus me</Button>
</Popover>
```

The child is **one element**. The popover wraps it in an element that has no box of its own (`display: contents`), so the
layout does not change. Text alone cannot be a trigger.

Close it from inside with `bind:open`; `onopenchange` reports the changes the user causes:

```svelte
<script lang="ts">
  let open = $state(false);
</script>

<Popover bind:open title="Title" trigger="click">
  {#snippet content()}
    <Button size="small" onclick={() => (open = false)}>Close</Button>
  {/snippet}
  <Button>Click me</Button>
</Popover>
```

With `trigger={[]}` only the parent opens it, and a press outside does not close it, so a button of the page can show and
hide it. `Escape` still closes it.

## Props

| Prop | Type | Default |
|---|---|---|
| `title`, `content` | `string \| number \| Snippet \| null` | — |
| `children` | `Snippet` (one element) | — |
| `open` | `boolean` (`bind:open`) | `false` |
| `onopenchange` | `(open: boolean) => void` | — |
| `placement` | the 12 placements | `'top'` |
| `trigger` | `'hover' \| 'focus' \| 'click' \| 'contextMenu'` or an array | `['hover', 'focus']` |
| `mouseEnterDelay`, `mouseLeaveDelay` | `number` (seconds) | `0.1` |
| `arrow` | `boolean \| { pointAtCenter: boolean }` | `true` |
| `autoAdjustOverflow` | `boolean` | `true` |
| `color` | one of the 13 presets of Tooltip, or any CSS color | — |
| `zIndex` | `number` | the popover layer, 1030 |
| `container` | `HTMLElement \| ((anchor) => HTMLElement)` | `document.body` |
| `destroyOnHidden` | `boolean` | `false` |
| `classNames`, `styles` | parts `root`, `container`, `title`, `content`, `arrow` | — |
| `anchor` | `HTMLElement \| null` | the first element of `children` |

With both `title` and `content` empty the popover never opens. Design tokens: `--ads-popover-bg`, `--ads-popover-color`,
`--ads-popover-title-color`, `--ads-popover-radius`, `--ads-popover-padding`, `--ads-popover-title-min-width`,
`--ads-popover-title-gap`, `--ads-popover-shadow`, `--ads-popover-z-index`.

## Accessibility

- The card is a **non-modal dialog**: `role="dialog"`, named by its title. The page stays usable: no focus trap, no mask.
  Give a title when the card has controls.
- The focusable element of the trigger has `aria-haspopup="dialog"`, `aria-expanded`, and `aria-controls` while the card is
  open. Values you set yourself are kept.
- Opened by a click, `Enter` or `Space`, the card **takes focus**: the element with `autofocus`, else the first one Tab
  reaches, else the card itself. Opened by hover or focus, focus stays on the trigger, and the next **Tab goes into the
  card**, wherever it is in the page (it lives at the end of `body`). Tab past the last element goes on to the element after
  the trigger; Shift+Tab before the first goes back to the trigger.
- `Escape` closes it from the trigger or from inside the card and gives focus back to the trigger.
- The trigger has to be focusable for the keyboard. In Safari and Firefox on macOS a click does not focus a button, so a
  card with `trigger="focus"` alone does not open on a click there.
- Contrast: 16.6:1 on the white card, 12.2:1 on the dark one; presets and custom colors get black or white text, whichever
  contrasts more. In forced-colors modes the card has a border in a system color.
- On a narrow screen the card is never wider than the screen; wide content scrolls inside it.
- **Not checked:** a real screen reader (NVDA, JAWS, VoiceOver, Orca), a real touch device (touch is tested with emulated
  taps), a real Safari.

## Scope decisions and differences from Ant Design

- Ant Design marks the card as a tooltip and leaves focus on the trigger (its issue 57333); here it is a dialog that the
  keyboard reaches. The trigger defaults to hover and focus (React: hover only).
- `defaultOpen`, `fresh`, `forceAlign`, `align`, the function form of `classNames` / `styles`, the `overlay*` names, the Angular
  template contexts, `nzPopoverOverlayClickable` and `nzPopoverBackdrop` are not implemented.
- See [`specs/popover.md`](../../../specs/popover.md) for the full comparison and the reasoning.

## Live examples

Interactive examples of every option, with their code and the API table, are on the
[documentation site](https://prostreyd.github.io/ant-design-svelte/components/popover/).
