# Pagination

Picks one page of a long list: previous and next, the page numbers with the far ones folded, and, when you ask, a selector of
the page size, a field that jumps to a page and a text with the totals. It holds no data: it gives you the page number and the
page size, and you show that part of your list. Ant Design-inspired styles and a Svelte 5 API.

## Usage

Import the design tokens once in the application entry point:

```ts
import 'svelte-ant-design/tokens.css';
```

```svelte
<script lang="ts">
  import { Pagination } from 'svelte-ant-design';

  let current = $state(1);
  let pageSize = $state(10);
</script>

<Pagination bind:current bind:pageSize total={500} />
```

`total` is the number of items. A `current` outside the range is shown as the nearest page; the bound value is not rewritten.

### The list of pages

Up to 7 pages are all shown. From 8 on the list has seven places: the first and the last page, the current one with a neighbor
on each side, and a jump control (5 pages) for what is folded; near an end that end is shown as five numbers. `showLessItems`
shows fewer numbers near the ends and jumps 3 pages.

### Page size, quick jumper, totals

The size changer is a `Select`. It appears by itself when `total` is above 50 (`totalBoundaryShowSizeChanger`), or with
`showSizeChanger`; an object there is given to the `Select`. It is not searchable by default (`{ showSearch: true }`). A choice
calls `onshowsizechange(current, size)`, then `onchange(page, size, { recommendPage })`.

`showQuickJumper` adds a field for a page number (digits only): Enter or leaving the field applies it. With `{ goButton }` it
applies on Enter and on the button. It is not drawn with one page. A number past the range goes to the first or the last page
and calls `onchange` even if that page is already shown; the number of the page itself calls nothing.

```svelte
{#snippet total(count: number, [from, to]: [number, number])}
  {from}-{to} of {count} items
{/snippet}

<Pagination total={85} showTotal={total} showQuickJumper />
```

### Simple form

`simple` shows one field and the number of pages. The number is limited when it is applied (Enter or leaving the field), not
while it is typed; ArrowUp goes back and ArrowDown forward. `onchange` is called for an arrow also on the first and the last
page, and for `0` typed on the first one; a number past the last page typed on the last page calls nothing.
`simple={{ readOnly: true }}` shows text.

### Your own controls and links

`itemRender` draws each control. Spread `item.attributes` on a `<button>` or a link; `item.content` is the default content, and
`item` has `type` (`page`, `prev`, `next`, `jump-prev`, `jump-next`), `page`, `active` and `disabled`.

```svelte
{#snippet link(item: PaginationItemInfo)}
  <a {...item.attributes} href="?page={item.page}">{@render item.content()}</a>
{/snippet}

<Pagination bind:current total={500} itemRender={link} />
```

A link navigates as usual. One opened in a new tab or window (a modifier key, the middle button) changes nothing here. In
SvelteKit add `data-sveltekit-reset="false"` to keep the scroll position and the focus.

### Narrow windows

At 992 px and below the pages next to the jump controls are not shown; at 576 px and below the size changer and the quick jumper
are not shown. The row does not wrap. Below 400 px the controls are 28 px (large 32 px) and closer together, and the total
of `showTotal` takes a line of its own above the pages, so that a row fits a screen of 320 px; words in place of the arrows or
a very long total can still be wider. `responsive` makes it small below 576 px.

## Accessibility

The root is a `nav` named "Pagination" (give two on one page different `aria-label`s). Every control is a native `button` or your
link, in the order of reading; Enter and Space press a button. The names are "Page 3", "Previous Page", "Next 5 Pages" and so on,
the current page has `aria-current="page"`. When the control you pressed goes away or becomes disabled, focus moves to the current
page. `locale` replaces every text and name; the `locale` of a [`ConfigProvider`](../ConfigProvider/README.md) above does it
for all components at once.

## Props

See the page of the Pagination on the documentation site for the table of props, the parts that `classNames` and `styles` address
(`root`, `item`), and the design tokens (`--ads-pagination-*`).

## Not checked

A real screen reader other than Orca (NVDA, JAWS, VoiceOver, a phone), a real touch device, a real input method and a real Safari.
Orca does not say that the page changed at the moment of a press that leaves focus where it is, nor after an arrow key in the
simple form, nor a value of one character in a field. Not yet: a snippet of your own for the size changer and an unknown
`total`.

API inspired by Ant Design (MIT). The implementation is original for Svelte.
