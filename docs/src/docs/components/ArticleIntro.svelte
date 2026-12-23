<script lang="ts">
  import { localHref } from '#docs/href';
  import { useT } from '#docs/i18n/use-t';
  import { componentGroups, componentPages, type SitePath } from '#docs/pages';
  import type { Key } from '#docs/i18n';

  import Crumbs from './Crumbs.svelte';
  import T from './T.svelte';

  let { path }: { path: SitePath } = $props();
  const t = useT();
  const group = $derived(componentGroups.find((group) => group.items.some((item) => item.path === path))!);
  const entry = $derived(group.items.find((item) => item.path === path)!);
  const note = $derived(t(entry.note));
  const lead = $derived(componentPages.find((def) => def.path === path)!.title.replace(/\.title$/, '.lead') as Key);
</script>

<Crumbs
  items={[
    { label: t('nav.components'), href: localHref('/components/') },
    { label: t(group.title), href: `${localHref('/components/')}#${group.title.replace('.', '-')}` },
    { label: entry.name }
  ]}
/>
<div class="title-row">
  <h1>{entry.name}{#if note}<small>{note}</small>{/if}</h1>
</div>
<p class="lede"><T k={lead} /></p>
