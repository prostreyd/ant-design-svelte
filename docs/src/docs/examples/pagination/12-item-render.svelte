<script lang="ts">
  import { Pagination, type PaginationItemInfo } from 'svelte-ant-design';

  let current = $state(1);
  let other = $state(1);
</script>

<!-- Real links: they can be opened in a new tab, and a search engine follows them. In SvelteKit,
     `data-sveltekit-reset="false"` keeps the scroll position and the focus when such a link is followed. -->
{#snippet link(item: PaginationItemInfo)}
  <a
    {...item.attributes}
    href="?page={item.page}"
    data-sveltekit-reset="false"
  >
    {@render item.content()}
  </a>
{/snippet}

<!-- A button of your own: words instead of the arrows. -->
{#snippet words(item: PaginationItemInfo)}
  <button {...item.attributes} type="button">
    {#if item.type === 'prev'}Previous{:else if item.type === 'next'}Next{:else}{@render item.content()}{/if}
  </button>
{/snippet}

<div class="stack">
  <div class="field">
    <span class="caption">The pages as links</span>
    <Pagination bind:current itemRender={link} total={50} aria-label="Pagination with links" />
    <span role="status">Page {current}</span>
  </div>

  <div class="field">
    <span class="caption">Words for previous and next</span>
    <Pagination
      bind:current={other}
      itemRender={words}
      total={50}
      aria-label="Pagination with words"
    />
  </div>
</div>

<style>
  .stack {
    display: grid;
    justify-items: start;
    gap: 16px;
    max-width: 100%;
  }

  .field {
    display: grid;
    /* The column is as wide as the field, so a row that does not wrap scrolls and the texts still wrap. */
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 8px;
    max-width: 100%;
    overflow-x: auto;
    padding: 4px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
