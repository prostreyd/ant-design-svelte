<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { Button, Switch, Table, type TableFilters, type TableSortOrder } from 'svelte-ant-design';

  interface User {
    key: number;
    name: string;
    gender: 'female' | 'male';
    email: string;
  }

  interface Query {
    current: number;
    pageSize: number;
    order: TableSortOrder;
    genders: readonly string[];
  }

  // Stands for the database of the server: 87 users.
  const USERS: User[] = Array.from({ length: 87 }, (_, index) => ({
    key: index + 1,
    name: `User ${index + 1}`,
    gender: index % 3 === 0 ? 'female' : 'male',
    email: `user${index + 1}@example.com`
  }));

  /** While it is on, every request fails, as when the server is down. */
  let failing = $state(false);

  /** Stands for fetch(): the server filters and sorts all the users and answers with one page and the total. */
  function request(query: Query): Promise<{ users: User[]; total: number }> {
    const fails = failing;
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (fails) {
          reject(new Error('The server did not answer'));
          return;
        }
        const found = USERS.filter((user) => query.genders.length === 0 || query.genders.includes(user.gender));
        if (query.order === 'descend') found.reverse();
        const first = (query.current - 1) * query.pageSize;
        resolve({ users: found.slice(first, first + query.pageSize), total: found.length });
      }, 600);
    });
  }

  // Render the first page immediately and refresh it when the example becomes interactive.
  const pageSize = 10;
  let dataSource = $state<User[]>(USERS.slice(0, pageSize));
  let total = $state(USERS.length);
  let loading = $state(false);
  let pagination = $state({ current: 1, pageSize });
  let failed = $state('');
  let said = $state('');
  let area: HTMLDivElement;
  let latest = 0;
  let last: Query = { current: 1, pageSize, order: null, genders: [] };

  async function load(query: Query, byPerson: boolean) {
    const ticket = ++latest;
    last = query;
    loading = true;
    try {
      const answer = await request(query);
      // The answer to an older request comes too late: a newer one is on its way.
      if (ticket !== latest) return;
      dataSource = answer.users;
      total = answer.total;
      pagination = { current: query.current, pageSize: query.pageSize };
      failed = '';
      const genders = query.genders.length > 0 ? `, ${query.genders.join(' and ')}` : '';
      said = `Loaded page ${query.current} of ${Math.max(1, Math.ceil(total / query.pageSize))}${query.order ? `, ${query.order}` : ''}${genders}`;
    } catch (error) {
      if (ticket !== latest) return;
      // The old rows do not belong to the sort and filter the header shows now: `error` shows the failure instead.
      failed = `Page ${query.current} did not load: ${(error as Error).message.toLowerCase()}.`;
      // The table says the failure itself (an alert); the line below would say it a second time.
      said = '';
    } finally {
      if (ticket === latest) loading = false;
    }
    await tick();
    // The control that was pressed may be gone with the rows (a page number, Try again): the focus goes to what comes next.
    if (byPerson && (document.activeElement === document.body || document.activeElement === null)) {
      area.querySelector<HTMLElement>(failed ? '[data-retry]' : 'table button')?.focus();
    }
  }

  function change(page: { current: number; pageSize: number }, filters: TableFilters, order: TableSortOrder) {
    load({ current: page.current, pageSize: page.pageSize, order, genders: (filters.gender ?? []).map(String) }, true);
  }

  /** Try again: the server is back (the switch goes off), and the same request is sent again. */
  function retry() {
    failing = false;
    load(last, true);
  }

  onMount(() => { void load(last, false); });
</script>

{#snippet failure()}
  <div class="failure">
    <span>{failed}</span>
    <Button size="small" data-retry onclick={retry}>Try again</Button>
  </div>
{/snippet}

<div class="stack" bind:this={area}>
  <div class="field">
    <span class="caption">the server pages, sorts and filters; while it fails, a request answers "The server did not answer", and error shows it</span>
    <div class="row">
      <Switch id="ajax-failing" bind:checked={failing} />
      <label for="ajax-failing">Server fails</label>
    </div>
    <Table
      aria-label="Users from a server"
      {dataSource}
      {loading}
      error={failed ? failure : undefined}
      columns={[
        { title: 'Name', dataIndex: 'name', sorter: true },
        {
          title: 'Gender',
          dataIndex: 'gender',
          filters: [
            { text: 'Female', value: 'female' },
            { text: 'Male', value: 'male' }
          ]
        },
        { title: 'Email', dataIndex: 'email' }
      ]}
      pagination={{ ...pagination, total }}
      onchange={(page, filters, sorter) => change(page, filters, Array.isArray(sorter) ? sorter[0].order : sorter.order)}
    />
    <span class="output" role="status">{said}</span>
  </div>
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
    width: 100%;
  }

  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }

  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }

  .row label {
    font-size: 14px;
  }

  .failure {
    display: grid;
    justify-items: center;
    gap: 8px;
  }

  .output {
    min-height: 1lh;
    color: var(--ads-color-text-secondary);
    font-size: 12px;
    overflow-wrap: anywhere;
  }
</style>
