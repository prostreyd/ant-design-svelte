<script lang="ts">
  import { afterNavigate } from '$app/navigation';
  import { onMount } from 'svelte';
  import { useT } from '#docs/i18n/use-t';
  import { currentAnchor } from '#docs/toc';

  interface Link {
    id: string;
    text: string;
  }
  /** A heading of the page and the examples that stand under it. */
  interface Entry extends Link {
    examples: Link[];
  }

  /** Room kept between the current link and the edges of a list that scrolls. */
  const EDGE = 32;

  const t = useT();
  let entries = $state<Entry[]>([]);
  let active = $state('');
  let nav = $state<HTMLElement>();
  let targets: HTMLElement[] = [];
  let frame = 0;

  /** The table of contents is built from what is on the page: its headings and, under them, the examples that follow. */
  function rebuild() {
    targets = [...document.querySelectorAll<HTMLElement>('.art h2[id], .art .demos > .demo[id]')];
    const found: Entry[] = [];
    for (const target of targets) {
      if (target.matches('h2')) found.push({ id: target.id, text: target.textContent ?? '', examples: [] });
      else found.at(-1)?.examples.push({ id: target.id, text: target.querySelector('.demo-title')?.textContent ?? '' });
    }
    entries = found;
    update();
  }

  function update() {
    const page = document.documentElement;
    active = currentAnchor(
      targets.map((target) => ({ id: target.id, top: target.getBoundingClientRect().top })),
      location.hash.slice(1),
      window.scrollY > 0 && window.scrollY + window.innerHeight >= page.scrollHeight - 2,
      window.innerHeight
    );
  }

  /** At most one reading of the positions per frame. */
  function schedule() {
    frame ||= requestAnimationFrame(() => {
      frame = 0;
      update();
    });
  }

  onMount(() => {
    rebuild();
    return () => cancelAnimationFrame(frame);
  });
  afterNavigate(rebuild);

  // A page with many examples makes a list longer than the window: it scrolls by itself to keep the current link in sight.
  // Only the list is scrolled; `scrollIntoView` would move the page as well.
  $effect(() => {
    if (!active || !nav) return;
    const link = nav.querySelector('a.active');
    if (!link) return;
    // The first link takes the list back to its very top, where the title stands over it.
    if (link === nav.querySelector('a')) {
      nav.scrollTop = 0;
      return;
    }
    const view = nav.getBoundingClientRect();
    const box = link.getBoundingClientRect();
    if (box.top - EDGE < view.top) nav.scrollTop -= view.top - box.top + EDGE;
    else if (box.bottom + EDGE > view.bottom) nav.scrollTop += box.bottom - view.bottom + EDGE;
  });
</script>

<svelte:window onscroll={schedule} onresize={schedule} onhashchange={schedule} />

{#snippet anchor(item: Link)}
  <a href="#{item.id}" class:active={active === item.id} aria-current={active === item.id ? 'location' : undefined} onclick={schedule}>{item.text}</a>
{/snippet}

<nav class="toc" aria-label={t('toc.title')} hidden={!entries.length} bind:this={nav}>
  <b>{t('toc.title')}</b>
  <ul>
    {#each entries as entry (entry.id)}
      <li>
        {@render anchor(entry)}
        {#if entry.examples.length}
          <ul>
            {#each entry.examples as example (example.id)}
              <li>{@render anchor(example)}</li>
            {/each}
          </ul>
        {/if}
      </li>
    {/each}
  </ul>
</nav>
