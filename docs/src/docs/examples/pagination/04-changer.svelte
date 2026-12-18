<script lang="ts">
  import { Pagination } from 'svelte-ant-design';

  let pageSize = $state(20);
  // A choice of a size calls `onshowsizechange` first, with the page of before, then `onchange`, with the page of after.
  // A change of page calls `onchange` alone.
  let sizeCall = '';
  let calls = $state('');
  let own = $state('');
</script>

<div class="stack">
  <div class="field">
    <span class="caption">Shown by itself when total is above 50</span>
    <Pagination
      bind:pageSize
      total={500}
      onshowsizechange={(pageBefore, size) => (sizeCall = `onshowsizechange(${pageBefore}, ${size}) → `)}
      onchange={(page, size) => {
        calls = `${sizeCall}onchange(${page}, ${size})`;
        sizeCall = '';
      }}
      aria-label="Pagination with a size changer"
    />
    <span role="status">pageSize {pageSize}{calls ? `, ${calls}` : ''}</span>
  </div>

  <div class="field">
    <span class="caption">showSizeChanger, pageSizeOptions</span>
    <Pagination
      showSizeChanger
      pageSize={5}
      pageSizeOptions={[5, 15, 30]}
      total={45}
      aria-label="Pagination with its own sizes"
    />
  </div>

  <div class="field">
    <span class="caption">totalBoundaryShowSizeChanger=&#123;20&#125;: shown from 21 items</span>
    <Pagination
      totalBoundaryShowSizeChanger={20}
      total={30}
      aria-label="Pagination with a lower boundary"
    />
  </div>

  <div class="field">
    <span class="caption">An object is given to the Select: a search, options of your own</span>
    <Pagination
      total={200}
      showSizeChanger={{
        showSearch: true,
        options: [
          { value: 10, label: '10 rows' },
          { value: 25, label: '25 rows' },
          { value: 100, label: '100 rows' }
        ],
        onchange: (value) => (own = `the Select chose ${value}`)
      }}
      aria-label="Pagination with its own Select"
    />
    <span role="status">{own}</span>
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
