<script lang="ts">
  import { page } from '$app/state';
  import { demoColumns } from '#docs/demo-columns';
  import Crumbs from '#docs/components/Crumbs.svelte';
  import Demo from '#docs/components/Demo.svelte';
  import Html from '#docs/components/Html.svelte';
  import Seo from '#docs/components/Seo.svelte';
  import T from '#docs/components/T.svelte';
  import TableWrap from '#docs/components/TableWrap.svelte';
  import { apiRows, avatarRows, buttonRows, demos, imageRows, inputRows, nodeRows, partRows, tokenRows } from '#docs/data/skeleton';
  import { localHref } from '#docs/href';
  import { useT } from '#docs/i18n/use-t';
  import { REPO } from '#docs/site';
  import { skeletonExamples } from '#docs/skeleton-examples';

  const t = useT();
  const lang = $derived(page.data.lang);
  const note = $derived(t('n.skeleton'));

  /** The tables of the separate shapes, in the order of the page. */
  const shapeTables = [
    { id: 'api-button', name: 'SkeletonButton', rows: buttonRows },
    { id: 'api-avatar', name: 'SkeletonAvatar', rows: avatarRows },
    { id: 'api-input', name: 'SkeletonInput', rows: inputRows },
    { id: 'api-image', name: 'SkeletonImage', rows: imageRows },
    { id: 'api-node', name: 'SkeletonNode', rows: nodeRows }
  ];
</script>

<Seo path="/components/skeleton/" />
<Crumbs
  items={[
    { label: t('nav.components'), href: localHref('/components/') },
    { label: t('g.feedback'), href: `${localHref('/components/')}#g-feedback` },
    { label: 'Skeleton' }
  ]}
/>
<div class="title-row">
  <h1>Skeleton{#if note}<small>{note}</small>{/if}</h1>
</div>
<p class="lede"><T k="sk.lead" /></p>
<dl class="meta">
  <dt>{t('b.import')}</dt>
  <dd><code>{"import { Skeleton, SkeletonButton } from 'svelte-ant-design';"}</code></dd>
  <dt>{t('b.source')}</dt>
  <dd>
    <a href="{REPO}/tree/main/src/lib/Skeleton">src/lib/Skeleton</a>
    <a href="{REPO}/issues">{t('b.issue')}</a>
    <a href="{REPO}/blob/main/src/lib/Skeleton/README.md">{t('b.edit')}</a>
  </dd>
</dl>

<h2 id="when"><T k="b.h.when" /></h2>
<ul>
  <li><T k="sk.w1" /></li>
  <li><T k="sk.w2" /></li>
  <li><T k="sk.w3" /></li>
</ul>

<h2 id="examples"><T k="b.h.ex" /></h2>
<div class="demos" {@attach demoColumns}>
  {#each demos as demo (demo.slug)}
    {@const example = skeletonExamples.find((item) => item.slug === demo.slug)}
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
<TableWrap labelledby="api">
  <table class="api" aria-labelledby="api">
    <thead>
      <tr>
        <th scope="col">{t('th.prop')}</th><th scope="col">{t('th.desc')}</th>
        <th scope="col">{t('th.type')}</th><th scope="col">{t('th.default')}</th>
      </tr>
    </thead>
    <tbody>
      {#each apiRows as row (row.name)}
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

{#each shapeTables as table (table.id)}
  <h3 id={table.id}>{table.name}</h3>
  <TableWrap labelledby={table.id}>
    <table class="api" aria-labelledby={table.id}>
      <thead>
        <tr>
          <th scope="col">{t('th.prop')}</th><th scope="col">{t('th.desc')}</th>
          <th scope="col">{t('th.type')}</th><th scope="col">{t('th.default')}</th>
        </tr>
      </thead>
      <tbody>
        {#each table.rows as row (row.name)}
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
{/each}
<div class="callout"><T k="sk.diff" /></div>

<h2 id="parts"><T k="sk.h.parts" /></h2>
<TableWrap labelledby="parts">
  <table class="api" aria-labelledby="parts">
    <thead>
      <tr><th scope="col">{t('th.part')}</th><th scope="col">{t('th.desc')}</th></tr>
    </thead>
    <tbody>
      {#each partRows as row (row.name)}
        <tr>
          <th scope="row">{row.name}</th>
          <td><Html html={row.description[lang]} /></td>
        </tr>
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
  <li><T k="sk.a1" /></li>
  <li><T k="sk.a2" /></li>
  <li><T k="sk.a3" /></li>
  <li><T k="sk.a4" /></li>
</ul>
