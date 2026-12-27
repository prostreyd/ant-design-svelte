<script lang="ts">
  import { Button, DatePicker, Input, Menu, Select, Table, Tag, VERSION, type MenuItems, type TableColumnsType } from 'svelte-ant-design';
  import DashboardOutlined from 'svelte-ant-design/icons/DashboardOutlined';
  import ShoppingCartOutlined from 'svelte-ant-design/icons/ShoppingCartOutlined';
  import TeamOutlined from 'svelte-ant-design/icons/TeamOutlined';
  import SettingOutlined from 'svelte-ant-design/icons/SettingOutlined';
  import SearchOutlined from 'svelte-ant-design/icons/SearchOutlined';
  import PlusOutlined from 'svelte-ant-design/icons/PlusOutlined';
  import CodeBlock from '#docs/components/CodeBlock.svelte';
  import CopyButton from '#docs/components/CopyButton.svelte';
  import Icon, { type IconName } from '#docs/components/Icon.svelte';
  import Seo from '#docs/components/Seo.svelte';
  import T from '#docs/components/T.svelte';
  import { localHref } from '#docs/href';
  import { useT } from '#docs/i18n/use-t';
  import { CHANGELOG, REPO } from '#docs/site';
  import { quickStart } from '#docs/snippets';
  import { homeGroups, money, orders, statusColor, type Order } from './home';

  const t = useT();
  const ready = homeGroups.flatMap((group) => group.items);
  const count = (key: 'home.count' | 'home.cat.t') => t(key).replace('{n}', String(ready.length));

  let selectedKeys = $state(['orders']);
  let query = $state('');
  let status = $state<string | undefined>(undefined);
  let selected = $state<(string | number)[]>([]);
  let current = $state(1);
  /** The page filters the records itself, so the table cannot know that these are other results: they start from page 1. */
  const firstPage = () => (current = 1);
  const rows = $derived(
    orders.filter(
      (o) => (!status || o.status === status) && (!query || `${o.id} ${o.customer}`.toLowerCase().includes(query.toLowerCase()))
    )
  );

  const features: { icon: IconName; title: string; text: 'f1.d' | 'f2.d' | 'f3.d' | 'f4.d' | 'f5.d' | 'f6.d' }[] = [
    { icon: 'cube', title: 'f1.t', text: 'f1.d' },
    { icon: 'code', title: 'TypeScript', text: 'f2.d' },
    { icon: 'circle-check', title: 'f3.t', text: 'f3.d' },
    { icon: 'dots', title: 'f4.t', text: 'f4.d' },
    { icon: 'check', title: 'f5.t', text: 'f5.d' },
    { icon: 'layers', title: 'f6.t', text: 'f6.d' }
  ];
</script>

{#snippet iDash()}<DashboardOutlined />{/snippet}
{#snippet iCart()}<ShoppingCartOutlined />{/snippet}
{#snippet iTeam()}<TeamOutlined />{/snippet}
{#snippet iSet()}<SettingOutlined />{/snippet}
{#snippet iSearch()}<SearchOutlined />{/snippet}
{#snippet iPlus()}<PlusOutlined />{/snippet}
{#snippet statusCell({ record }: { record: Order })}<Tag color={statusColor[record.status]}>{record.status}</Tag>{/snippet}
{#snippet idCell({ value }: { value: unknown })}<span class="home-mono">{value}</span>{/snippet}

<Seo path="/" />

<main id="main">
  <section class="home-hero">
    <div class="home-hero-in">
      <a class="home-pill" href={CHANGELOG}><span class="dot" aria-hidden="true"></span> v{VERSION} · {count('home.count')} · MIT</a>
      <h1><T k="hero.t1" /> <span class="home-accent">Svelte 5</span> <T k="hero.t2" /></h1>
      <p class="home-lead"><T k="hero.lead" /></p>
      <div class="home-cta">
        <Button type="primary" size="large" href={localHref('/components/')}>{t('hero.cta1')}</Button>
        <Button size="large" href={localHref('/docs/getting-started/')}>{t('start.h.install')}</Button>
      </div>
      <div class="home-install">
        <code><span class="p" aria-hidden="true">$</span> npm install svelte-ant-design</code>
        <CopyButton text="npm install svelte-ant-design" />
      </div>
    </div>

    <!-- A real screen made of the library: every control works. -->
    <div class="home-window" aria-label={t('home.preview')} role="region">
      <div class="home-win-top">
        <span class="home-dots" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="home-win-title">Orders — Acme Admin</span>
      </div>
      <div class="home-win-body">
        <aside class="home-win-side">
          <div class="home-brand">Acme</div>
          <Menu
            mode="inline"
            aria-label="Sections"
            bind:selectedKeys
            items={[
              { key: 'dash', label: 'Dashboard', icon: iDash },
              { key: 'orders', label: 'Orders', icon: iCart },
              { key: 'customers', label: 'Customers', icon: iTeam },
              { key: 'settings', label: 'Settings', icon: iSet }
            ] satisfies MenuItems}
          />
        </aside>
        <div class="home-win-main">
          <div class="home-win-head">
            <div>
              <h2>Orders</h2>
              <p>{rows.length} of {orders.length} · {selected.length} selected</p>
            </div>
            <Button type="primary" icon={iPlus}>New order</Button>
          </div>
          <div class="home-toolbar">
            <Input aria-label="Search orders" placeholder="Search by order or customer" prefix={iSearch} allowClear bind:value={query} onchange={firstPage} style="width: 260px" />
            <Select aria-label="Status" placeholder="Any status" allowClear options={['Paid', 'Pending', 'Shipped', 'Refunded']} bind:value={status} onchange={firstPage} style="width: 160px" />
            <div class="home-date"><DatePicker aria-label="Date" /></div>
          </div>
          <Table
            aria-label="Orders"
            size="middle"
            dataSource={rows}
            pagination={{ pageSize: 5, current, onchange: (page) => (current = page) }}
            rowSelection={{ selectedRowKeys: selected, onchange: (keys) => (selected = keys) }}
            columns={[
              { title: 'Order', dataIndex: 'id', render: idCell, responsive: ['sm'] },
              { title: 'Customer', dataIndex: 'customer' },
              { title: 'Status', key: 'status', render: statusCell },
              { title: 'Amount', key: 'amount', align: 'right', customRender: ({ record }) => money(record.amount) },
              { title: 'Date', dataIndex: 'date', responsive: ['lg'] }
            ] satisfies TableColumnsType<Order>}
          />
        </div>
      </div>
    </div>
  </section>

  <section class="home-facts">
    <ul class="home-wrap home-facts-in">
      <li><b>{ready.length}</b><span>{t('home.fact.count')}</span></li>
      <li><b>Svelte 5</b><span>{t('home.fact.svelte')}</span></li>
      <li><b>TypeScript</b><span>{t('home.fact.ts')}</span></li>
      <li><b>MIT</b><span>{t('home.fact.mit')}</span></li>
    </ul>
  </section>

  <section class="home-band">
    <div class="home-wrap">
      <div class="home-sec-head"><h2><T k="why.t" /></h2><p><T k="why.s" /></p></div>
      <div class="home-feat">
        {#each features as f (f.text)}
          <div class="home-feat-item">
            <div class="home-ico"><Icon name={f.icon} /></div>
            <div>
              <h3>{f.title === 'TypeScript' ? f.title : t(f.title as 'f1.t')}</h3>
              <p><T k={f.text} /></p>
            </div>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <section class="home-band home-soft">
    <div class="home-wrap home-qs">
      <div>
        <h2><T k="qs.t" /></h2>
        <p class="home-sub"><T k="qs.s" /></p>
        <ol class="home-steps">
          <li><b>{t('home.qs1')}</b><code>npm install svelte-ant-design</code></li>
          <li><b>{t('home.qs2')}</b><code>import 'svelte-ant-design/tokens.css'</code></li>
          <li><b>{t('home.qs3')}</b><code>&lt;Button type="primary"&gt;</code></li>
        </ol>
        <div class="home-qs-cta"><Button href={localHref('/docs/getting-started/')}>{t('start.h.install')} →</Button></div>
      </div>
      <div class="home-code"><CodeBlock code={quickStart.code} kind={quickStart.kind} /></div>
    </div>
  </section>

  <section class="home-band">
    <div class="home-wrap">
      <div class="home-sec-head"><h2>{count('home.cat.t')}</h2><p>{t('home.cat.s')}</p></div>
      <div class="home-catalog">
        {#each homeGroups as g (g.title)}
          <div class="home-cat">
            <h3>{t(g.title)}</h3>
            <ul>
              {#each g.items as item (item.name)}
                <li><a href={localHref(item.path)}>{item.name}</a></li>
              {/each}
            </ul>
          </div>
        {/each}
      </div>
      <div class="home-center"><Button href={localHref('/components/')}>{t('hero.cta2')} →</Button></div>
    </div>
  </section>

  <section class="home-band home-soft home-sponsor" id="sponsor">
    <div class="home-wrap">
      <div class="home-sec-head"><h2><T k="sp.t" /></h2><p><T k="sp.s" /></p></div>
      <div class="home-cta home-center">
        <Button type="primary" size="large" href={REPO}>{t('sp.star')}</Button>
        <Button size="large" href="{REPO}/issues">{t('sp.issue')}</Button>
      </div>
    </div>
  </section>
</main>

<style>
  .home-wrap { max-width: 1200px; margin: 0 auto; }
  .home-hero {
    position: relative;
    padding: 88px 24px 0;
    border-bottom: 1px solid var(--s-border);
    background:
      linear-gradient(to bottom, transparent 55%, var(--s-soft) 55%),
      radial-gradient(60% 50% at 50% 0%, var(--s-glow), transparent 70%);
    overflow: hidden;
  }
  .home-hero::before {
    content: '';
    position: absolute;
    inset: 0 0 45% 0;
    background-image: linear-gradient(var(--s-border) 1px, transparent 1px), linear-gradient(90deg, var(--s-border) 1px, transparent 1px);
    background-size: 48px 48px;
    mask-image: radial-gradient(70% 80% at 50% 0%, #000 30%, transparent 75%);
    opacity: 0.6;
    pointer-events: none;
  }
  .home-hero-in { position: relative; max-width: 820px; margin: 0 auto; text-align: center; }
  .home-pill {
    display: inline-flex; align-items: center; gap: 8px; padding: 4px 14px; border: 1px solid var(--s-border);
    border-radius: 999px; background: var(--ads-color-bg-container); font-size: 13px; color: var(--ads-color-text-secondary);
  }
  .home-pill .dot { width: 6px; height: 6px; border-radius: 50%; background: #52c41a; }
  h1 { text-wrap: balance; margin: 24px 0 18px; font-size: 56px; line-height: 1.08; letter-spacing: -0.03em; font-weight: 700; }
  .home-accent { color: var(--s-link); }
  .home-lead { max-width: 620px; margin: 0 auto; font-size: 18px; line-height: 1.65; color: var(--ads-color-text-secondary); }
  .home-cta { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 32px; justify-content: center; }
  .home-install {
    margin-top: 20px; display: inline-flex; align-items: center; gap: 12px; padding: 6px 8px 6px 16px;
    border: 1px solid var(--ads-color-border); border-radius: 10px; background: var(--ads-color-bg-container);
  }
  .home-install .p { color: var(--ads-color-text-secondary); user-select: none; }
  .home-install code { white-space: nowrap; }

  .home-window {
    position: relative; max-width: 1120px; margin: 64px auto 0; border: 1px solid var(--s-border); border-bottom: 0;
    border-radius: 14px 14px 0 0; background: var(--ads-color-bg-container); box-shadow: 0 -2px 40px rgba(16, 36, 94, 0.1); overflow: hidden;
  }
  .home-win-top { display: flex; align-items: center; gap: 12px; height: 40px; padding: 0 14px; border-bottom: 1px solid var(--s-border); background: var(--s-soft); }
  .home-dots { display: flex; gap: 6px; }
  .home-dots i { width: 10px; height: 10px; border-radius: 50%; background: var(--ads-color-border); }
  .home-win-title { font-size: 12px; color: var(--ads-color-text-secondary); }
  .home-win-body { display: grid; grid-template-columns: 210px minmax(0, 1fr); text-align: left; }
  .home-win-side { border-right: 1px solid var(--s-border); padding: 12px 0; }
  .home-win-side :global(.ads-menu) { border-inline-end: 0 !important; }
  .home-brand { padding: 4px 24px 12px; font-weight: 700; letter-spacing: -0.01em; }
  .home-win-main { padding: 20px 24px 24px; min-width: 0; }
  .home-win-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; margin-bottom: 16px; }
  .home-win-head h2 { font-size: 20px; }
  .home-win-head p { font-size: 13px; color: var(--ads-color-text-secondary); }
  .home-toolbar { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 16px; }
  .home-date { width: 180px; }
  .home-mono { font-family: ui-monospace, monospace; font-size: 13px; }

  .home-facts { border-bottom: 1px solid var(--s-border); padding: 0 24px; }
  .home-facts-in { list-style: none; margin: 0 auto; padding: 0; display: grid; grid-template-columns: repeat(4, 1fr); }
  .home-facts-in > li { padding: 28px 24px; border-left: 1px solid var(--s-border); display: grid; gap: 2px; min-width: 0; }
  .home-facts-in > li:first-child { border-left: 0; }
  .home-facts b { font-size: 26px; letter-spacing: -0.02em; }
  .home-facts span { color: var(--ads-color-text-secondary); font-size: 13px; }

  .home-band { padding: 88px 24px; border-bottom: 1px solid var(--s-border); }
  .home-band.home-soft { background: var(--s-soft); }
  .home-sec-head { text-align: center; margin-bottom: 48px; }
  .home-sec-head h2 { font-size: 34px; letter-spacing: -0.02em; }
  .home-sec-head p { margin-top: 10px; font-size: 16px; color: var(--ads-color-text-secondary); }
  .home-feat { display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px 48px; }
  .home-feat-item { display: grid; grid-template-columns: 40px 1fr; gap: 16px; }
  .home-ico { width: 40px; height: 40px; border-radius: 10px; display: grid; place-items: center; border: 1px solid var(--s-border); color: var(--s-link); }
  .home-ico :global(svg) { width: 20px; height: 20px; }
  .home-feat h3 { font-size: 16px; margin-bottom: 6px; }
  .home-feat p { color: var(--ads-color-text-secondary); }


  .home-catalog { display: grid; grid-template-columns: repeat(6, 1fr); gap: 24px; }
  .home-cat h3 { font-size: 12px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: var(--ads-color-text-secondary); padding-bottom: 10px; border-bottom: 1px solid var(--s-border); margin-bottom: 10px; }
  .home-cat ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
  .home-cat a { color: var(--ads-color-text); }
  .home-cat a:hover { color: var(--s-link); }
  .home-center { display: flex; justify-content: center; margin-top: 40px; gap: 12px; flex-wrap: wrap; }
  .home-sponsor .home-center { margin-top: 0; }

  .home-qs { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 56px; align-items: center; }
  .home-qs h2 { font-size: 34px; letter-spacing: -0.02em; }
  .home-sub { margin-top: 10px; font-size: 16px; color: var(--ads-color-text-secondary); }
  .home-steps { margin: 28px 0 0; padding: 0; list-style: none; counter-reset: s; display: grid; gap: 16px; }
  .home-steps li { counter-increment: s; display: grid; grid-template-columns: 32px minmax(0, 1fr); column-gap: 12px; }
  .home-steps li::before { content: counter(s); grid-row: span 2; width: 28px; height: 28px; border-radius: 50%; display: grid; place-items: center; border: 1px solid var(--s-border); background: var(--ads-color-bg-container); font-size: 13px; font-weight: 600; }
  .home-steps code { font-size: 13px; color: var(--ads-color-text-secondary); overflow-wrap: anywhere; }
  .home-qs-cta { margin-top: 28px; }
  .home-code { border: 1px solid var(--s-border); border-radius: 14px; overflow: hidden; background: var(--ads-color-bg-container); }

  @media (max-width: 1024px) {
    .home-qs { grid-template-columns: minmax(0, 1fr); gap: 40px; }
    .home-catalog { grid-template-columns: repeat(3, 1fr); }
    .home-feat { grid-template-columns: 1fr 1fr; }
    .home-facts-in { grid-template-columns: 1fr 1fr; }
    .home-facts-in > li:nth-child(3) { border-left: 0; }
    .home-facts-in > li:nth-child(n + 3) { border-top: 1px solid var(--s-border); }
  }
  @media (max-width: 760px) {
    .home-facts { padding: 0 8px; }
    .home-facts-in > li { padding: 20px 12px; }
    .home-facts b { font-size: 22px; }
    .home-hero { padding: 56px 16px 0; }
    h1 { font-size: 36px; }
    .home-lead { font-size: 16px; }
    .home-win-body { grid-template-columns: minmax(0, 1fr); }
    .home-win-side { display: none; }
    .home-win-main { padding: 16px 10px; }
    .home-toolbar > :global(*) { width: 100% !important; }
    .home-feat { grid-template-columns: 1fr; }
    .home-qs h2 { font-size: 26px; }
    .home-catalog { grid-template-columns: 1fr 1fr; }
    .home-band { padding: 56px 16px; }
    .home-sec-head h2 { font-size: 26px; }
  }
  @media (max-width: 400px) {
    h1 { font-size: 30px; }
    .home-install { padding-left: 12px; gap: 8px; }
    .home-install code { font-size: 12px; }
  }
</style>
