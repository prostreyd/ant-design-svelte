<script lang="ts">
  import { page } from '$app/state';
  import { demoColumns } from '#docs/demo-columns';
  import Crumbs from '#docs/components/Crumbs.svelte';
  import Demo from '#docs/components/Demo.svelte';
  import Html from '#docs/components/Html.svelte';
  import Seo from '#docs/components/Seo.svelte';
  import T from '#docs/components/T.svelte';
  import TableWrap from '#docs/components/TableWrap.svelte';
  import {
    apiRows,
    columnRows,
    demos,
    expandableRows,
    keyRows,
    localeRows,
    methodRows,
    paginationRows,
    selectionRows,
    tokenRows
  } from '#docs/data/table';
  import { localHref } from '#docs/href';
  import { useT } from '#docs/i18n/use-t';
  import { REPO } from '#docs/site';
  import { tableExamples } from '#docs/table-examples';

  const t = useT();
  const lang = $derived(page.data.lang);
  const note = $derived(t('n.table'));
</script>

<Seo path="/components/table/" />
<Crumbs
  items={[
    { label: t('nav.components'), href: localHref('/components/') },
    { label: t('g.display'), href: `${localHref('/components/')}#g-display` },
    { label: 'Table' }
  ]}
/>
<div class="title-row">
  <h1>Table{#if note}<small>{note}</small>{/if}</h1>
</div>
<p class="lede"><T k="tb.lead" /></p>
<dl class="meta">
  <dt>{t('b.import')}</dt>
  <dd>
    <code
      >{"import { Table, TableColumn, TableColumnGroup, TableSummary, TableSummaryRow, TableSummaryCell, SELECTION_ALL, SELECTION_INVERT, SELECTION_NONE, SELECTION_COLUMN, EXPAND_COLUMN } from 'svelte-ant-design';"}</code
    >
  </dd>
  <dt>{t('b.source')}</dt>
  <dd>
    <a href="{REPO}/tree/main/src/lib/Table">src/lib/Table</a>
    <a href="{REPO}/issues">{t('b.issue')}</a>
    <a href="{REPO}/blob/main/src/lib/Table/README.md">{t('b.edit')}</a>
  </dd>
</dl>

<h2 id="when"><T k="b.h.when" /></h2>
<ul>
  <li><T k="tb.w1" /></li>
  <li><T k="tb.w2" /></li>
  <li><T k="tb.w3" /></li>
</ul>

<h2 id="examples"><T k="b.h.ex" /></h2>
<div class="demos" {@attach demoColumns}>
  {#each demos as demo (demo.slug)}
    {@const example = tableExamples.find((item) => item.slug === demo.slug)}
    {#if example}
      <Demo
        id={demo.slug}
        title={demo.title[lang]}
        description={demo.description[lang]}
        code={example.code}
        example={example.component}
        wide={demo.wide}
      />
    {/if}
  {/each}
</div>

<h2 id="api">API</h2>
{#snippet props(id: string, rows: typeof apiRows)}
  <TableWrap labelledby={id}>
    <table class="api" aria-labelledby={id}>
      <thead>
        <tr>
          <th scope="col">{t('th.prop')}</th><th scope="col">{t('th.desc')}</th>
          <th scope="col">{t('th.type')}</th><th scope="col">{t('th.default')}</th>
        </tr>
      </thead>
      <tbody>
        {#each rows as row (row.name)}
          <tr>
            <th scope="row">{row.name}</th>
            <td><Html html={row.description[lang]} /></td>
            <td><span class="ty">{row.type}</span></td>
            <td class="df">{row.default}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </TableWrap>
{/snippet}
<h3 id="api-table">Table</h3>
{@render props('api-table', apiRows)}
<h3 id="api-column">TableColumnType, TableColumn</h3>
{@render props('api-column', columnRows)}
<p><T k="tb.group" /></p>
<h3 id="api-selection">rowSelection</h3>
{@render props('api-selection', selectionRows)}
<h3 id="api-expandable">expandable</h3>
{@render props('api-expandable', expandableRows)}
<h3 id="api-pagination">pagination</h3>
<p><T k="tb.pagination" /></p>
{@render props('api-pagination', paginationRows)}
<h3 id="api-locale">locale</h3>
{@render props('api-locale', localeRows)}
<h3 id="api-summary">TableSummary, TableSummaryRow, TableSummaryCell</h3>
<p><T k="tb.summary" /></p>
<h3 id="api-methods"><T k="tr.h.methods" /></h3>
<TableWrap labelledby="api-methods">
  <table class="api" aria-labelledby="api-methods">
    <thead>
      <tr><th scope="col">{t('th.method')}</th><th scope="col">{t('th.desc')}</th><th scope="col">{t('th.type')}</th></tr>
    </thead>
    <tbody>
      {#each methodRows as row (row.name)}
        <tr><th scope="row">{row.name}</th><td><Html html={row.description[lang]} /></td><td><span class="ty">{row.type}</span></td></tr>
      {/each}
    </tbody>
  </table>
</TableWrap>
<div class="callout"><T k="tb.diff" /></div>

<h2 id="keyboard"><T k="tr.h.keys" /></h2>
<TableWrap labelledby="keyboard">
  <table class="api" aria-labelledby="keyboard">
    <thead>
      <tr><th scope="col">{t('tr.th.key')}</th><th scope="col">{t('th.desc')}</th></tr>
    </thead>
    <tbody>
      {#each keyRows as row (row.keys)}
        <tr><th scope="row">{row.keys}</th><td><Html html={row.description[lang]} /></td></tr>
      {/each}
    </tbody>
  </table>
</TableWrap>

<h2 id="tokens"><T k="b.h.tok" /></h2>
<TableWrap labelledby="tokens">
  <table class="api" aria-labelledby="tokens">
    <thead>
      <tr><th scope="col">{t('th.token')}</th><th scope="col">{t('th.desc')}</th><th scope="col">{t('th.default')}</th></tr>
    </thead>
    <tbody>
      {#each tokenRows as row (row.name)}
        <tr><th scope="row">{row.name}</th><td><Html html={row.description[lang]} /></td><td class="df">{row.value}</td></tr>
      {/each}
    </tbody>
  </table>
</TableWrap>

<h2 id="a11y-b"><T k="b.h.a11y" /></h2>
<ul>
  <li><T k="tb.a1" /></li>
  <li><T k="tb.a2" /></li>
  <li><T k="tb.a3" /></li>
  <li><T k="tb.a4" /></li>
  <li><T k="tb.a5" /></li>
</ul>
