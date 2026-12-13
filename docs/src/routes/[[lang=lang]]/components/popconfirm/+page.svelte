<script lang="ts">
  import { page } from '$app/state';
  import { demoColumns } from '#docs/demo-columns';
  import Crumbs from '#docs/components/Crumbs.svelte';
  import Demo from '#docs/components/Demo.svelte';
  import Html from '#docs/components/Html.svelte';
  import Seo from '#docs/components/Seo.svelte';
  import T from '#docs/components/T.svelte';
  import TableWrap from '#docs/components/TableWrap.svelte';
  import { apiRows, demos, tokenRows } from '#docs/data/popconfirm';
  import { localHref } from '#docs/href';
  import { useT } from '#docs/i18n/use-t';
  import { REPO } from '#docs/site';
  import { popconfirmExamples } from '#docs/popconfirm-examples';

  const t = useT();
  const lang = $derived(page.data.lang);
  const note = $derived(t('n.popconfirm'));
</script>

<Seo path="/components/popconfirm/" />
<Crumbs
  items={[
    { label: t('nav.components'), href: localHref('/components/') },
    { label: t('g.feedback'), href: `${localHref('/components/')}#g-feedback` },
    { label: 'Popconfirm' }
  ]}
/>
<div class="title-row">
  <h1>Popconfirm{#if note}<small>{note}</small>{/if}</h1>
</div>
<p class="lede"><T k="pc.lead" /></p>
<dl class="meta">
  <dt>{t('b.import')}</dt>
  <dd><code>{"import { Popconfirm } from 'svelte-ant-design';"}</code></dd>
  <dt>{t('b.source')}</dt>
  <dd>
    <a href="{REPO}/tree/main/src/lib/Popconfirm">src/lib/Popconfirm</a>
    <a href="{REPO}/issues">{t('b.issue')}</a>
    <a href="{REPO}/blob/main/src/lib/Popconfirm/README.md">{t('b.edit')}</a>
  </dd>
</dl>

<h2 id="when"><T k="b.h.when" /></h2>
<ul>
  <li><T k="pc.w1" /></li>
  <li><T k="pc.w2" /></li>
</ul>

<h2 id="examples"><T k="b.h.ex" /></h2>
<div class="demos" {@attach demoColumns}>
  {#each demos as demo (demo.slug)}
    {@const example = popconfirmExamples.find((item) => item.slug === demo.slug)}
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
<div class="callout"><T k="pc.diff" /></div>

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
  <li><T k="pc.a1" /></li>
  <li><T k="pc.a2" /></li>
  <li><T k="pc.a3" /></li>
  <li><T k="pc.a4" /></li>
  <li><T k="pc.a5" /></li>
  <li><T k="pc.a6" /></li>
</ul>
