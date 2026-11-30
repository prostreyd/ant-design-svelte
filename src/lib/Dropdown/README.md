# Dropdown

A trigger (a button or any element) with a menu in a panel next to it, opened by hover, click or a right click, with
Ant Design-inspired styles and a Svelte 5 API. The menu is the library's [`Menu`](../Menu/README.md): items, submenus,
groups, dividers, selection, link items and its keyboard work as there. The panel is the popup primitive of the library
(12 placements, flipping at the edge of the screen, an arrow, following scroll and resize); the keyboard follows the
menu button pattern of the WAI-ARIA Authoring Practices.

## Usage

Import the design tokens once in the application entry point:

```ts
import 'svelte-ant-design/tokens.css';
```

The menu as an object with the props of `Menu`:

```svelte
<script lang="ts">
  import { Button, Dropdown } from 'svelte-ant-design';
</script>

<Dropdown
  menu={{
    items: [
      { key: 'rename', label: 'Rename' },
      { key: 'docs', label: 'Documentation', href: '/docs' },
      { type: 'divider' },
      { key: 'delete', label: 'Delete', danger: true }
    ],
    onclick: ({ key }) => console.log(key)
  }}
>
  <Button>Actions</Button>
</Dropdown>
```

Or written as markup, in a snippet:

```svelte
<Dropdown trigger="click">
  <Button>Account</Button>
  {#snippet menu()}
    <Menu onclick={({ key }) => console.log(key)}>
      <MenuItem key="profile">Profile</MenuItem>
      <MenuItem key="logout" danger>Log out</MenuItem>
    </Menu>
  {/snippet}
</Dropdown>
```

Both forms give the same menu: vertical, not selectable unless `selectable` is set, a choice closes the panel (a menu
with `selectable` and `multiple` stays open). The child of the `Dropdown` is **one element**, found through a wrapper
with no box of its own (`display: contents`). Give it a button or a link: that is what the keyboard reaches.

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `menu` | `DropdownMenuProps \| Snippet` | — | The props of `Menu` (without `mode`, `inlineCollapsed`, `inlineIndent`, `overflowedIndicator`, `overflowLabel`, `tooltip`), or a snippet that writes a `Menu`. |
| `children` | `Snippet` | — | The trigger: one element. |
| `open` | `boolean` (`$bindable`) | `false` | Whether the panel is shown; a plain value is the initial one. |
| `onopenchange` | `(open, { source }) => void` | — | A change made by the user; `source` is `'menu'` for a choice, else `'trigger'`. |
| `trigger` | `'click' \| 'hover' \| 'contextMenu'` or an array | `['hover']` | What opens it with a pointer. `[]`: only `open`, and a press outside does not close it (`Escape` and a choice do), so a button of the page can toggle it. |
| `placement` | 12 placements | `'bottomLeft'` | Mirrored in right-to-left; flipped, realigned or moved in at the edge. |
| `arrow` | `boolean \| { pointAtCenter: boolean }` | `false` | An arrow to the trigger. |
| `disabled` | `boolean` | `false` | Nothing opens; an open panel closes. |
| `autoAdjustOverflow` | `boolean` | `true` | Keep the panel in the window. |
| `mouseEnterDelay`, `mouseLeaveDelay` | `number` (s) | `0.15`, `0.1` | The delays of hover. |
| `container` | element or function | `document.body` | Where the panel is moved. |
| `destroyOnHidden` | `boolean` | `false` | Remove the panel after closing; the selection of an object menu is kept. |
| `popupRender` | `Snippet<[{ menu }]>` | — | Draws the content of the panel; `menu` draws the menu. |
| `classNames`, `styles` | objects | — | The parts `root`, `menu`, `item`, `itemTitle`, `itemContent`, `itemIcon`. |

Keeping the panel open after a choice: `bind:open`, and set it back to `true` in `onopenchange` when `source` is
`'menu'`.

## Accessibility

- The element of the trigger that takes focus gets `aria-haspopup="menu"`, `aria-expanded`, `aria-controls` while open
  and an `id` if it has none; the menu is named by it unless it has an `aria-label` or `aria-labelledby` of its own.
- On a click or hover Dropdown, `Enter`, `Space` and `ArrowDown` open it on the first item and `ArrowUp` on the last,
  whatever `trigger` says (on a link, `Enter` follows the link). A click opening moves the focus into the menu, a hover
  opening leaves it. `Escape` returns the focus to the trigger; `Tab` closes and moves on in the page (after the controls
  of `popupRender`). The focus is back on the trigger before `menu.onclick` runs.
- A context menu opens with `Shift+F10` or the menu key on the focused area; give the menu an `aria-label`. `Shift+F10`
  is tested in Chromium and, with a screen reader, in Firefox; the menu key in Chromium only; neither in Safari. iPad and iPhone send no `contextmenu`
  event for a long press, so the menu does not open there.
- A trigger that cannot take focus (a `<span>`) gets a development warning: use a button or a link.
- Colors, roles and the selected state are the Menu's; `tokens-accessible.css` and the dark theme reach WCAG AA. In
  forced colors the panel has a border.
- Checked with a real screen reader: Orca with Firefox reads the button as collapsed and opening a menu, the menu with
  the name of the button, submenus as collapsed or expanded, the context menu and the selected item, and the button again
  after `Escape` or a choice. Not checked: NVDA, JAWS, VoiceOver, a phone and a real touch device.

The tokens are `--ads-dropdown-*` in `tokens.css`; the colors are the `--ads-menu-*` ones.
