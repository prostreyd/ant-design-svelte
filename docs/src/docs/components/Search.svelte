<script lang="ts">
  import { goto } from '$app/navigation';
  import { page } from '$app/state';
  import { href, localHref } from '#docs/href';
  import { useT } from '#docs/i18n/use-t';
  import { plain, translate } from '#docs/i18n';
  import { componentPages, docsPages, localize, type PageDef } from '#docs/pages';
  import Icon from './Icon.svelte';

  const t = useT();
  let query = $state('');
  /** The reader is in the search: the field has the focus or was pressed. The list of results shows only then. */
  let active = $state(false);
  let root: HTMLElement | undefined = $state();
  let input: HTMLInputElement | undefined = $state();
  let fieldWidth = $state(0);

  interface Entry {
    page: PageDef;
    label: string;
  }

  const entries = $derived<Entry[]>(
    [...docsPages, ...componentPages].map((p) => ({ page: p, label: plain(translate(page.data.lang, p.title)) }))
  );
  const term = $derived(query.trim().toLowerCase());
  const results = $derived(
    term
      ? entries
          .filter((e) => e.label.toLowerCase().includes(term))
          .sort((a, b) => Number(b.label.toLowerCase().startsWith(term)) - Number(a.label.toLowerCase().startsWith(term)))
      : []
  );

  function go(entry: Entry) {
    query = '';
    void goto(href(localize(entry.page.path, page.data.lang)));
  }

  function onInputKeydown(event: KeyboardEvent) {
    if (event.key === 'Enter' && results[0]) go(results[0]);
    if (event.key === 'Escape') query = '';
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      document.querySelector<HTMLElement>('.sres a')?.focus();
    }
  }

  function onResultKeydown(event: KeyboardEvent) {
    const links = [...document.querySelectorAll<HTMLElement>('.sres a')];
    const i = links.indexOf(event.currentTarget as HTMLElement);
    if (event.key === 'ArrowDown') (links[i + 1] ?? links[i])?.focus();
    if (event.key === 'ArrowUp') (i > 0 ? links[i - 1] : input)?.focus();
    if (event.key === 'Escape') input?.focus();
    if (['ArrowDown', 'ArrowUp', 'Escape'].includes(event.key)) event.preventDefault();
  }

  /** A press may leave the focus where it was (a finger) or take it to nothing, so it is told apart by its place. */
  function onWindowPointerdown(event: PointerEvent) {
    active = !!root?.contains(event.target as Node);
  }

  function onFocusout(event: FocusEvent) {
    // Without a new owner of the focus it is a press (Safari gives a pressed link no focus) or another window.
    if (event.relatedTarget && !root?.contains(event.relatedTarget as Node)) active = false;
  }

  /** "/" anywhere on the page, but not where a text is typed. */
  function onWindowKeydown(event: KeyboardEvent) {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
    // The Cyrillic layouts have a point on the key of "/".
    if (event.key !== '/' && !(event.key === '.' && event.code === 'Slash')) return;
    const target = event.target as HTMLElement;
    // The editor of the playground is not a field but an editable element.
    if (/INPUT|TEXTAREA|SELECT/.test(target.tagName) || target.isContentEditable) return;
    event.preventDefault();
    input?.focus();
  }
</script>

<svelte:window onkeydown={onWindowKeydown} onpointerdowncapture={onWindowPointerdown} />

<div bind:this={root} class="search" role="search" onfocusin={() => (active = true)} onfocusout={onFocusout}>
  <label class="search-box" bind:clientWidth={fieldWidth}>
    <Icon name="search" />
    <span class="sr-only">{t('search.label')}</span>
    <input
      bind:this={input}
      bind:value={query}
      type="search"
      placeholder={t(fieldWidth && fieldWidth < 245 ? 'search.short' : 'search.ph')}
      autocomplete="off"
      oninput={() => (active = true)}
      onkeydown={onInputKeydown}
    />
    <kbd aria-hidden="true">/</kbd>
  </label>
  {#if term && active}
    <div class="sres" role="region" aria-label={t('search.label')}>
      {#if results.length}
        <ul>
          {#each results as entry (entry.page.path)}
            <li>
              <a
                href={localHref(entry.page.path)}
                onkeydown={onResultKeydown}
                onclick={(event) => {
                  event.preventDefault();
                  go(entry);
                }}
              >
                <span>{entry.label}</span>
                <small>{t(entry.page.section === 'docs' ? 'nav.docs' : 'nav.components')}</small>
              </a>
            </li>
          {/each}
        </ul>
      {:else}
        <p class="none" role="status">{t('search.none')}</p>
      {/if}
    </div>
  {/if}
</div>
