# Drawer

A panel that slides in from the edge of the screen over the page. It holds a form, the details of an item or a set of
actions: a task that is too heavy for a popover and that the user should do without leaving the page. Ant
Design-inspired styles and a Svelte 5 API.

## Usage

Import the design tokens once in the application entry point:

```ts
import 'svelte-ant-design/tokens.css';
```

```svelte
<script lang="ts">
  import { Button, Drawer } from 'svelte-ant-design';

  let open = $state(false);
</script>

<Button type="primary" onclick={() => (open = true)}>Open Drawer</Button>

<Drawer bind:open title="Basic Drawer">
  <p>Some contents...</p>
</Drawer>
```

While a Drawer with a mask is open the page does not scroll (and does not jump sideways when the scrollbar goes), the page
behind it is out of reach of the keyboard, the pointer and assistive technology, focus goes to the panel, Tab and Shift+Tab
stay inside, and Escape closes it. When it closes, focus goes back to what had it.

### Who closes it

The **close button, a press on the mask and Escape** call `onclose(event)` and then close the Drawer, unless the handler
calls `event.preventDefault()`. With `bind:open` the Drawer sets `open` to `false` itself. (React leaves closing to you.)

### Placement and size

`placement` is `'top'`, `'right'` (the default), `'bottom'` or `'left'`; the sides are physical. `size` is `'default'`
(378 px), `'large'` (736 px), a number in px or any CSS length: the width of a left or right panel, the height of a top or
bottom one. It replaces the deprecated `width` and `height`. A panel is never larger than the page.

### Header and footer

`title` names the panel (with none give it an `aria-label`), `extra` is the actions at the end of the header, `closable`
changes the close button (`false`, `{ disabled }`, `{ placement: 'end' }`, `{ closeIcon }`), `footer` is a text, a number or a
snippet and stays at the bottom while the body scrolls.

### Without a mask: a panel beside the page

A Drawer with `mask={false}`, or rendered in place with `container={false}`, is **not modal**: the page is not locked and not
out of reach, Tab is not trapped, `aria-modal` is `false`. Escape closes it only while focus is inside it. With
`container={false}` it covers its nearest positioned parent only.

### Nested Drawers

A Drawer written inside the markup of another one is nested. While it is open the parent moves aside by its own `push`
distance (180 px by default; `false` keeps it still), and only for a child of the same side. Only the lowest layer dims the page (Drawers and Modals alike): a Drawer above it keeps a clear mask that still takes the press outside it.

### Resizing

`resizable` draws a strip on the inner edge. Drag it, or focus it (it is a `separator`) and press the arrow keys (10 px,
Shift 50 px), Home and End. `minSize` (100 px by default) and `maxSize` set the stops. The callbacks `onresizestart`,
`onresize(size)` and `onresizeend` go in the `resizable` object. The size stays after a close.

## Props

See the page of the Drawer on the documentation site for the table of props, the parts that `classNames` and `styles`
address, and the design tokens (`--ads-drawer-*`).

## Not checked

A real screen reader other than Orca (NVDA, JAWS, VoiceOver, a phone), a real touch device and a real Safari. Not yet:
`loading` and `mask.blur`. Not taken: a service that opens a Drawer from code. A Drawer opened from inside a popup (the list of
a `Select`, say) is outside that popup, so a press in it closes the popup; use `container`.

API inspired by Ant Design (MIT). The implementation is original for Svelte.
