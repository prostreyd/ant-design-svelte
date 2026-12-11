# Popconfirm

A question with OK and Cancel next to the control that starts an action, with Ant Design-inspired styles and a Svelte 5
API. It is lighter than `modal.confirm`: nothing covers the page. The card is a `Popover`, so it is placed, colored and
opened the same way.

## Usage

Import the design tokens once in the application entry point:

```ts
import 'svelte-ant-design/tokens.css';
```

```svelte
<script lang="ts">
  import { Button, Popconfirm } from 'svelte-ant-design';
</script>

<Popconfirm title="Delete the task?" description="It cannot be undone." onconfirm={() => remove()}>
  <Button danger>Delete</Button>
</Popconfirm>
```

The child is **one element** (the trigger). A click on it opens the question. OK calls `onconfirm` and closes it; Cancel
calls `oncancel` and closes it. `Escape` and a press outside close it without calling `oncancel`; `onopenchange(false)`
reports every close the user causes. With `trigger={[]}` (only the parent opens it) a press outside leaves it open.

Return a Promise from `onconfirm` to keep OK loading until the work is done: a resolve closes the question, a reject keeps it
open. With `closeWhilePending={false}` a press outside and `Escape` leave it open while OK waits (Cancel still closes it).

```svelte
<Popconfirm title="Send the report?" onconfirm={() => api.send(report)}>
  <Button type="primary">Send</Button>
</Popconfirm>
```

## Props

| Prop | Type | Default |
|---|---|---|
| `title`, `description` | `string \| number \| Snippet \| null` | — |
| `icon` | `Snippet \| null` (`null`: no mark) | the filled warning circle |
| `okText`, `cancelText` | `string \| number \| Snippet` | `'OK'`, `'Cancel'` |
| `okType` | a Button `type` | `'primary'` |
| `okButtonProps`, `cancelButtonProps` | the props of `Button` | — |
| `showCancel` | `boolean` | `true` |
| `closeWhilePending` | `boolean` (`false`: a press outside, `Escape` and Tab out do not close it while OK waits) | `true` |
| `disabled` | `boolean` (the user cannot open it) | `false` |
| `onconfirm` | `(event: MouseEvent) => unknown` (a Promise is waited for) | — |
| `oncancel` | `(event: MouseEvent) => void` | — |
| `children` | `Snippet` (one element) | — |
| `open` | `boolean` (`bind:open`) | `false` |
| `onopenchange` | `(open: boolean) => void` | — |
| `trigger` | `'hover' \| 'focus' \| 'click' \| 'contextMenu'` or an array | `'click'` |
| `placement`, `arrow`, `autoAdjustOverflow`, `color`, `container`, `destroyOnHidden`, `anchor`, `mouseEnterDelay`, `mouseLeaveDelay` | as `Popover` | as `Popover` |
| `zIndex` | `number` | the popconfirm layer, 1060 |
| `classNames`, `styles` | parts `root`, `container`, `icon`, `title`, `content` (the description), `buttons`, `arrow` | — |

Design tokens: `--ads-popconfirm-icon-color`, `--ads-popconfirm-icon-gap`, `--ads-popconfirm-description-gap`,
`--ads-popconfirm-gap`, `--ads-popconfirm-buttons-gap`, `--ads-popconfirm-z-index`; the card uses the `--ads-popover-*` tokens.

## Accessibility

- The card is a **non-modal alert dialog**: `role="alertdialog"`, named by the title and described by the description. Give
  a `title`. The page stays usable: no focus trap, no mask.
- The focusable element of the trigger has `aria-haspopup="dialog"` and `aria-expanded`; with `disabled` it has neither.
- Opened by a click, `Enter` or `Space`, the focus goes to **Cancel**, the safe answer (to OK without Cancel, or with
  `okButtonProps={{ autofocus: true }}`). Tab moves to OK; Tab past OK goes on after the trigger and closes it.
- OK, Cancel and `Escape` give the focus back to the trigger.
- The warning mark is decorative (`aria-hidden`). `tokens-accessible.css` darkens it to 3:1 on white; in forced-colors modes it
  is drawn in a system color.
- **Not checked:** a real screen reader (NVDA, JAWS, VoiceOver, Orca), a real touch device (touch is tested with emulated
  taps), a real Safari.

## Scope decisions and differences from Ant Design

- Ant Design marks the card as a tooltip and leaves the focus on the trigger, so the keyboard cannot reach the buttons (its
  issue 57333); after OK the focus stays on the hidden button. Here the card is an alert dialog, the focus goes to Cancel
  and comes back to the trigger.
- `onPopupClick` is not implemented: the card lives in `document.body`, so its clicks do not reach the row of the trigger.
  `defaultOpen`, `fresh`, `align`, the function form of `classNames` / `styles`, the Vue button slots and the Angular
  `nzCondition`, `nzBeforeConfirm`, `nzAutoFocus` and backdrop are not implemented either.
- See [`specs/popconfirm.md`](../../../specs/popconfirm.md) for the full comparison and the reasoning.

## Live examples

Interactive examples of every option, with their code and the API table, are on the
[documentation site](https://prostreyd.github.io/ant-design-svelte/components/popconfirm/).
