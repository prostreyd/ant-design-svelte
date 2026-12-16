# Space

An equal gap between elements, and a compact block that joins buttons and fields into one. The API is inspired by Ant Design
(MIT); the implementation is original for Svelte.

## Usage

Import the design tokens once in the application entry point:

```ts
import 'svelte-ant-design/tokens.css';
```

```svelte
<script lang="ts">
  import { Button, Input, Space, SpaceAddon, SpaceCompact, SpaceItem } from 'svelte-ant-design';
</script>

<Space size="medium">
  <Button type="primary">Save</Button>
  <Button>Cancel</Button>
</Space>

<Space separator="|">
  <SpaceItem>
    <a href="/profile">Profile</a>
  </SpaceItem>
  <SpaceItem>
    <a href="/settings">Settings</a>
  </SpaceItem>
</Space>

<SpaceCompact block>
  <SpaceAddon>https://</SpaceAddon>
  <Input aria-label="Site" />
  <Button type="primary">Open</Button>
</SpaceCompact>
```

- `Space` does not wrap its children: they are the flex items. Put an element into `SpaceItem` where it needs a separator or the
  styles of an item. In a column, a `SpaceItem` fills the width and another element keeps its own.
- `SpaceCompact` joins `Button`, `Input`, `InputPassword`, `InputSearch`, `InputTextArea`, `Select`, `SpaceAddon` and nested
  blocks, also through the wrapper of a `Tooltip` or a `Dropdown`. Its `size` is the size of the controls that name none. What
  a control opens (a list, a tip, a modal) is not part of the block.
- On a screen narrower than 400 px a `block` with a date or time field and three controls or more takes a column. It does so
  in the browser: a page rendered on a server shows a row until it hydrates.
- A popup whose `container` is the block itself stands in the row while it is open: give the parent of the block.

## Accessibility

The components are layout: no roles, no changes of order. The text of a `SpaceAddon` is not a label: name the control beside it.
A separator is read like any text. Checked with Orca and Firefox (`screen-reader/space.spec.ts`); not checked with NVDA, JAWS,
VoiceOver or on a phone.
