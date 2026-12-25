<script lang="ts">
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { Input } from 'svelte-ant-design';
  import Crumbs from '#docs/components/Crumbs.svelte';
  import Icon from '#docs/components/Icon.svelte';
  import Seo from '#docs/components/Seo.svelte';
  import T from '#docs/components/T.svelte';
  import Wireframe from '#docs/components/Wireframe.svelte';
  import { localHref } from '#docs/href';
  import { useT } from '#docs/i18n/use-t';
  import { componentGroups, type ComponentItem, type SitePath } from '#docs/pages';

  const t = useT();

  let query = $state('');
  let field = $state<ReturnType<typeof Input>>();
  let finder: HTMLDivElement;

  // "date picker", "date-picker" and "DatePicker" find the same component; so does its translated name.
  const squash = (text: string) => text.toLowerCase().replace(/[\s\-_]/g, '');
  const matches = (item: ComponentItem) => {
    const q = squash(query);
    return !q || squash(item.name).includes(q) || squash(t(item.note)).includes(q);
  };
  const groups = $derived(componentGroups.map((group) => ({ ...group, items: group.items.filter(matches) })).filter((group) => group.items.length));
  const first = $derived(groups.flatMap((group) => group.items).find((item) => item.path));

  function visit(path: SitePath) {
    void goto(localHref(path), { shallow: true, reset: true });
  }

  function follow(event: MouseEvent, path?: SitePath) {
    if (!path || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    visit(path);
  }

  function onkeydown(event: KeyboardEvent) {
    if (event.key === 'Enter' && query.trim() && first?.path) {
      event.preventDefault();
      visit(first.path);
    } else if (event.key === 'Escape' && query) {
      query = '';
    }
  }

  // The field takes the focus so a component is a few keys away. Not on touch screens: there the focus
  // would open the on-screen keyboard over the list. Not on the way back to a card further down either:
  // WebKit scrolls to a focused field that is out of view, even with `preventScroll`.
  onMount(() => {
    if (matchMedia('(pointer: fine)').matches && finder.getBoundingClientRect().top >= 0) field?.focus({ preventScroll: true });
  });
</script>

{#snippet searchIcon()}<Icon name="search" />{/snippet}

<Seo path="/components/" />
<Crumbs items={[{ label: t('nav.components'), href: localHref('/components/') }, { label: t('c.overview') }]} />
<h1><T k="c.overview" /></h1>
<p class="lede"><T k="ov.lead" /></p>

<div class="ov-find" bind:this={finder}>
  <Input
    bind:this={field}
    bind:value={query}
    type="search"
    size="large"
    allowClear
    prefix={searchIcon}
    aria-label={t('ov.find')}
    aria-describedby="ov-find-hint"
    placeholder={t('ov.find')}
    {onkeydown}
  />
  <p id="ov-find-hint" class="ov-hint">{t('ov.hint')}</p>
</div>

<p class="sr-only" role="status">{query.trim() && !groups.length ? t('ov.none') : ''}</p>
{#if !groups.length}
  <p class="ov-none" aria-hidden="true">{t('ov.none')}</p>
{/if}

{#each groups as group (group.title)}
  <h2 id={group.title.replace('.', '-')}><T k={group.title} /></h2>
  <div class="ov">
    {#each group.items as item (item.name)}
      {#if item.path}
        <!-- The whole card is the link. Only the name and a silhouette are drawn; the state is told to a screen reader. -->
        <a
          class="card" href={localHref(item.path)} data-component={item.name}
          onclick={(event) => follow(event, item.path)}
          data-sveltekit-preload-data="off"
          data-sveltekit-preload-code="off"
        >
          <span class="pic" aria-hidden="true"><Wireframe name={item.name} tone="ready" /></span>
          <span class="foot"><span class="nm">{item.name}</span><span class="go" aria-hidden="true">→</span></span>
          <span class="sr">{t('tag.ready')}</span>
        </a>
      {:else}
        <div class="card soon" data-component={item.name}>
          <span class="pic" aria-hidden="true"><Wireframe name={item.name} tone="planned" /></span>
          <span class="foot"><span class="nm">{item.name}</span></span>
          <span class="sr">{t('tag.plan')}</span>
        </div>
      {/if}
    {/each}
  </div>
{/each}

<style>
  .ov-find {
    display: grid;
    gap: 6px;
    max-width: 480px;
    margin: 20px 0 8px;
  }

  .ov-find :global(svg.i) {
    color: var(--ads-color-text-secondary);
  }

  .ov-hint,
  .ov-none {
    font-size: 13px;
    color: var(--ads-color-text-secondary);
  }

  .ov-none {
    margin-top: 24px;
  }
</style>
