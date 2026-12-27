<script lang="ts">
  import { Input, Table } from 'svelte-ant-design';

  const books = [
    { key: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald' },
    { key: 2, title: 'Jane Eyre', author: 'Charlotte Brontë' },
    { key: 3, title: 'The Hobbit', author: 'J. R. R. Tolkien' },
    { key: 4, title: 'Dracula', author: 'Bram Stoker' },
    { key: 5, title: 'The Time Machine', author: 'H. G. Wells' },
    { key: 6, title: 'Frankenstein', author: 'Mary Shelley' },
    { key: 7, title: 'The Trial', author: 'Franz Kafka' },
    { key: 8, title: 'Brave New World', author: 'Aldous Huxley' },
    { key: 9, title: 'The Old Man and the Sea', author: 'Ernest Hemingway' },
    { key: 10, title: 'The Catcher in the Rye', author: 'J. D. Salinger' }
  ];

  let query = $state('');
  let current = $state(1);
  const found = $derived(books.filter((book) => book.title.toLowerCase().includes(query.trim().toLowerCase())));
</script>

<div class="field">
  <span class="caption">go to page 2, then type "the": the results start from page 1</span>
  <!-- The table only sees other records, not a new search: the page number is set back here. -->
  <Input
    aria-label="Search titles"
    placeholder="Search titles"
    allowClear
    bind:value={query}
    onchange={() => (current = 1)}
    style="max-width: 260px"
  />
  <Table
    aria-label="Books"
    dataSource={found}
    pagination={{ pageSize: 4, current, onchange: (page) => (current = page) }}
    columns={[
      { title: 'Title', dataIndex: 'title' },
      { title: 'Author', dataIndex: 'author' }
    ]}
  />
</div>

<style>
  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
    width: 100%;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
