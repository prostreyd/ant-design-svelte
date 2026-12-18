<script lang="ts">
  import { Button, Card, CardGrid, CardMeta, Input } from '$lib';

  // The lab of the Card (specs/card.md): fixed scenes the tests find by `data-testid`.
  const picture =
    'data:image/svg+xml,' +
    encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="150"><rect width="300" height="150" fill="teal"/></svg>');
  const dark = new URLSearchParams(location.search).has('dark');
  if (dark) document.documentElement.dataset.theme = 'dark';
  document.body.style.background = dark ? '#000' : '#fff';

  const tabs = [
    { key: 'a', label: 'Article' },
    { key: 'b', label: 'Application' }
  ];
  const long = 'A very long title of a card that does not fit in it at all';
  const word = 'Averyverylongwordwithnoplacetobreakitinsidewhichiswiderthanthecard';
  let tab = $state('a');
  let loading = $state(true);
  let cells = $state(true);
  let files = $state([
    { key: 'a', label: 'One' },
    { key: 'b', label: 'Two' }
  ]);
</script>

{#snippet cover()}
  <img src={picture} alt="Teal" width="600" height="300" />
{/snippet}
{#snippet coverLink()}
  <a href="#card" data-testid="cover-anchor"><img src={picture} alt="Teal" /></a>
{/snippet}
{#snippet coverBox()}
  <div style="height: 40px; background: teal"></div>
{/snippet}
{#snippet edit()}
  <Button type="text" block>Edit</Button>
{/snippet}
{#snippet remove()}
  <a href="#card">Remove</a>
{/snippet}
{#snippet more()}
  <a href="#card">More</a>
{/snippet}
{#snippet go()}
  <Button>Go</Button>
{/snippet}
{#snippet heading()}
  <h3>Heading</h3>
{/snippet}
{#snippet field()}
  <Input aria-label="Name" />
{/snippet}
{#snippet avatar()}
  <span class="avatar"></span>
{/snippet}

<main>
  <Card data-testid="basic" title="Title" extra={more}>text</Card>
  <Card data-testid="small" size="small" title="Title" extra={more}>text</Card>
  <Card data-testid="plain">text</Card>
  <Card data-testid="header-only" title="Title" />
  <Card data-testid="extra-only" extra={more}>text</Card>
  <Card data-testid="button" title="Title" extra={go}>text</Card>
  <Card data-testid="heading" title={heading}>text</Card>
  <Card data-testid="field" title={field}>text</Card>
  <Card data-testid="long" title={long} extra="More">text</Card>
  <Card data-testid="long-both" title={long} extra="A long corner that does not fit in one line of the card">text</Card>
  <Card data-testid="borderless" variant="borderless" title="Title">text</Card>
  <Card data-testid="hover" hoverable title="Title">text</Card>
  <Card data-testid="hover-borderless" hoverable variant="borderless">text</Card>
  <Card data-testid="outer" size="small" title="Outer" hoverable>
    <Card data-testid="inner" type="inner" title="Inner" extra="More">text</Card>
  </Card>
  <Card data-testid="full" {cover} actions={[edit, remove, 'Text']}>
    <CardMeta data-testid="meta" {avatar} title="Card title" description="This is the description" />
  </Card>
  <Card data-testid="cover-header" title="Title" {cover}>text</Card>
  <Card data-testid="cover-only" cover={coverBox} />
  <Card data-testid="cover-link" cover={coverLink}>text</Card>
  <Card data-testid="words" title="T" extra={word}><CardMeta title={long} description={word} /></Card>
  <Card data-testid="stretched" style="height: 300px" title="Title" actions={[edit]}>text</Card>
  <Card data-testid="scrolled" style="height: 220px" title="Title" actions={[edit]} styles={{ body: { overflow: 'auto' } }}>
    <div style="height: 400px">text</div>
  </Card>
  <Card data-testid="many" actions={Array.from({ length: 9 }, () => edit)}>text</Card>
  <Card data-testid="tabs" title="Title" extra={more} tabList={tabs} bind:activeTabKey={tab}>content {tab}</Card>
  <Card data-testid="tabs-alone" tabList={tabs} tabBarExtraContent="More">content</Card>
  <Card data-testid="tabs-small" size="small" title="Title" tabList={tabs}>content</Card>
  <Card data-testid="tabs-card" title="Title" tabList={tabs} tabProps={{ type: 'card' }}>content</Card>
  <div>
    <button type="button" onclick={() => (loading = !loading)}>toggle loading</button>
    <Card data-testid="loading" {loading} title="Title" {cover} actions={[edit]}>text</Card>
  </div>
  <div>
    <button type="button" onclick={() => (cells = !cells)}>toggle cells</button>
    <Card data-testid="cells" title="Title">
      {#if cells}
        {#each [1, 2, 3, 4, 5] as n (n)}
          <CardGrid hoverable={n !== 2}>{n}</CardGrid>
        {/each}
      {:else}
        text
      {/if}
    </Card>
  </div>
  <Card data-testid="cells-plain">
    {#each [1, 2, 3, 4] as n (n)}
      <CardGrid style="width: 50%">
        {#if n === 1}<a href="#card" data-testid="cell-link">{n}</a>{:else}{n}{/if}
      </CardGrid>
    {/each}
  </Card>
  <Card data-testid="cover-text">
    {#snippet cover()}
      <p>{word}</p>
    {/snippet}
    <CardMeta title="Title">
      {#snippet avatar()}
        <div style="width: 230px; height: 20px; background: teal"></div>
      {/snippet}
    </CardMeta>
  </Card>
  <Card
    data-testid="files"
    title="Files"
    tabList={files}
    tabProps={{
      type: 'editable-card',
      onedit: (target, action) => {
        if (action === 'add') files.push({ key: `new-${files.length}`, label: 'New' });
        else files = files.filter((each) => each.key !== target);
      }
    }}
  >
    content
  </Card>
  <Card data-testid="cover-hidden">
    {#snippet cover()}
      <img hidden src={picture} alt="Hidden" />
      <div style="height: 30px; background: teal"></div>
    {/snippet}
  </Card>
  <Card data-testid="cells-filled" tabList={tabs}>
    <CardGrid style="width: 100%; background: gold">1</CardGrid>
  </Card>
  <Card data-testid="tabs-actions" tabList={tabs} actions={['One']}>content</Card>
  <Card data-testid="cells-high" style="height: 260px" actions={['One']}>
    {#each [1, 2, 3, 4] as n (n)}
      <CardGrid>{n}</CardGrid>
    {/each}
  </Card>
  <div class="row" data-testid="loading-row" style="width: 100%">
    <Card loading />
  </div>
  <div class="row" data-testid="loading-narrow" style="width: 120px">
    <Card loading size="small" />
  </div>
  <div class="row" data-testid="row">
    <Card title={long}>text</Card>
    <Card title={long}>text</Card>
  </div>
  <div dir="rtl">
    <Card data-testid="rtl" title="Title" extra="More" actions={['One', 'Two']}>
      <CardGrid>1</CardGrid>
      <CardGrid>2</CardGrid>
    </Card>
  </div>
</main>

<style>
  main {
    display: grid;
    grid-template-columns: repeat(auto-fill, 300px);
    align-items: start;
    gap: 24px;
  }

  .row {
    display: flex;
    gap: 8px;
    width: 200px;
  }

  .avatar {
    display: block;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: teal;
  }
</style>
