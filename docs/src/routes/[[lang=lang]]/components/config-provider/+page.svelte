<script lang="ts">
  import { page } from '$app/state';
  import { demoColumns } from '#docs/demo-columns';
  import Crumbs from '#docs/components/Crumbs.svelte';
  import Demo from '#docs/components/Demo.svelte';
  import Html from '#docs/components/Html.svelte';
  import Seo from '#docs/components/Seo.svelte';
  import T from '#docs/components/T.svelte';
  import TableWrap from '#docs/components/TableWrap.svelte';
  import { apiRows, demos, fnRows, keyRows } from '#docs/data/config-provider';
  import { localHref } from '#docs/href';
  import { useT } from '#docs/i18n/use-t';
  import { REPO } from '#docs/site';
  import { configProviderExamples } from '#docs/config-provider-examples';

  const t = useT();
  const lang = $derived(page.data.lang);
  const note = $derived(t('n.configprovider'));
</script>

<Seo path="/components/config-provider/" />
<Crumbs
  items={[
    { label: t('nav.components'), href: localHref('/components/') },
    { label: t('g.other'), href: `${localHref('/components/')}#g-other` },
    { label: 'ConfigProvider' }
  ]}
/>
<div class="title-row">
  <h1>ConfigProvider{#if note}<small>{note}</small>{/if}</h1>
</div>
<p class="lede"><T k="cp.lead" /></p>
<dl class="meta">
  <dt>{t('b.import')}</dt>
  <dd><code>{"import { ConfigProvider } from 'svelte-ant-design';"}</code></dd>
  <dt>{t('b.source')}</dt>
  <dd>
    <a href="{REPO}/tree/main/src/lib/ConfigProvider">src/lib/ConfigProvider</a>
    <a href="{REPO}/issues">{t('b.issue')}</a>
    <a href="{REPO}/blob/main/src/lib/ConfigProvider/README.md">{t('b.edit')}</a>
  </dd>
</dl>

<h2 id="when"><T k="b.h.when" /></h2>
<ul>
  <li><T k="cp.w1" /></li>
  <li><T k="cp.w2" /></li>
  <li><T k="cp.w3" /></li>
</ul>

<h2 id="examples"><T k="b.h.ex" /></h2>
<div class="demos" {@attach demoColumns}>
  {#each demos as demo (demo.slug)}
    {@const example = configProviderExamples.find((item) => item.slug === demo.slug)}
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
<div class="callout"><T k="cp.order" /></div>

<h2 id="keys"><T k="cp.h.keys" /></h2>
<p><T k="cp.keys" /></p>
<TableWrap labelledby="keys">
  <table class="api" aria-labelledby="keys">
    <thead>
      <tr>
        <th scope="col">{t('cp.th.key')}</th><th scope="col">{t('th.desc')}</th>
        <th scope="col">{t('cp.th.defaults')}</th>
      </tr>
    </thead>
    <tbody>
      {#each keyRows as row (row.name)}
        <tr>
          <th scope="row">{row.name}</th>
          <td><Html html={row.description[lang]} /></td>
          <td><span class="ty">{row.type}</span></td>
        </tr>
      {/each}
    </tbody>
  </table>
</TableWrap>

<h2 id="functions"><T k="cp.h.fn" /></h2>
<TableWrap labelledby="functions">
  <table class="api" aria-labelledby="functions">
    <thead>
      <tr><th scope="col">{t('cp.th.fn')}</th><th scope="col">{t('th.desc')}</th><th scope="col">{t('th.type')}</th></tr>
    </thead>
    <tbody>
      {#each fnRows as row (row.name)}
        <tr>
          <th scope="row">{row.name}</th>
          <td><Html html={row.description[lang]} /></td>
          <td><span class="ty">{row.signature}</span></td>
        </tr>
      {/each}
    </tbody>
  </table>
</TableWrap>
<div class="callout"><T k="cp.diff" /></div>

<h2 id="a11y-b"><T k="b.h.a11y" /></h2>
<ul>
  <li><T k="cp.a1" /></li>
  <li><T k="cp.a2" /></li>
  <li><T k="cp.a3" /></li>
</ul>
