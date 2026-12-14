<script lang="ts">
  // The playground: the code of one example in an editor, and the example running in a frame of its own beside it. The example
  // comes from the address (?example=button/types); its code is compiled in the browser on every change and run with the
  // library of this site (docs/scripts/build-playground.mjs). Changes live until the page is reloaded.
  import { onMount } from 'svelte';
  import { asset } from '$app/paths';
  import { page } from '$app/state';
  import Crumbs from '#docs/components/Crumbs.svelte';
  import Icon from '#docs/components/Icon.svelte';
  import Seo from '#docs/components/Seo.svelte';
  import { createCopier } from '#docs/copy.svelte';
  import { localHref } from '#docs/href';
  import { useT } from '#docs/i18n/use-t';
  import { APP, type CompileResult } from '#docs/playground/compile-files';
  import { compileExample } from '#docs/playground/compiler';
  import Editor from '#docs/playground/Editor.svelte';
  import { loadExample, type PlaygroundExample } from '#docs/playground/sources';
  import { componentGroups, type SitePath } from '#docs/pages';

  /** The example the playground opens without an address of its own. */
  const FIRST = 'button/types';
  /** How long the typing has to pause before the code is compiled again, in ms. */
  const PAUSE = 300;

  // The frame is built by docs/scripts/build-playground.mjs, so the list of static files that types `asset` lacks it until a build.
  const frameSrc = (asset as unknown as (file: string) => string)('playground/frame.html');

  const t = useT();
  const lang = $derived(page.data.lang);
  const copier = createCopier();

  let example = $state<PlaygroundExample | null>(null);
  let missing = $state(false);
  /** The edited files, by name. */
  let files = $state<Record<string, string>>({});
  let active = $state(APP);
  /** What went wrong: a compile error with its place, or an error of the running example. Empty while all is well. */
  let problem = $state('');
  let frame: HTMLIFrameElement | undefined = $state();
  let frameReady = false;
  /**
   * The editor starts once the frame has loaded: CodeMirror measures the page as it starts, and Firefox then lays out the frame
   * that is still loading (and warns). Until then the code is shown as plain text.
   */
  let editorOn = $state(false);
  /** The last example that compiled: sent when it is made, and again whenever the frame (re)loads. */
  let latest: (CompileResult & { ok: true }) | null = null;
  let timer: ReturnType<typeof setTimeout> | undefined;

  /** The help of the editor speaks the language of the page and links to the API of the component pages. */
  const assistOptions = $derived({
    lang,
    pageHref: (slug: string) => `${localHref(`/components/${slug}/` as SitePath)}#api`,
    labels: {
      default: t('pl.default'),
      docs: (component: string) => t('pl.docs').replace('{name}', component),
      props: (count: number) => t('pl.props').replace('{count}', String(count)),
      propsSection: (component: string) => t('pl.sec.props').replace('{name}', component),
      htmlSection: t('pl.sec.html')
    }
  });
  const changed = $derived(!!example && Object.entries(example.files).some(([name, code]) => files[name] !== code));
  const componentPath = $derived(example ? (`/components/${example.component}/` as SitePath) : ('/components/' as SitePath));
  /** The name of the component as the menus write it (DatePicker, not date-picker). */
  const componentName = $derived(componentGroups.flatMap((group) => group.items).find((item) => item.path === componentPath)?.name);

  onMount(() => {
    const id = new URLSearchParams(location.search).get('example') ?? FIRST;
    loadExample(id).then((found) => {
      if (!found) {
        missing = true;
        return;
      }
      example = found;
      files = { ...found.files };
      run();
    });

    // The frame follows the theme of the site.
    const theme = new MutationObserver(sendTheme);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    const onmessage = (event: MessageEvent) => {
      if (event.origin !== location.origin || event.source !== frame?.contentWindow) return;
      const data = event.data as { type?: string; message?: string };
      if (data.type === 'playground:ready') {
        ready();
      } else if (data.type === 'playground:error') {
        problem = `${t('pl.runtime')}: ${data.message}`;
      } else if (data.type === 'playground:ok') {
        problem = '';
      }
    };
    addEventListener('message', onmessage);
    return () => {
      theme.disconnect();
      removeEventListener('message', onmessage);
      clearTimeout(timer);
    };
  });

  /** The frame listens: by its own message, or by its load event (the module of the frame runs before it), whichever comes first. */
  function ready() {
    // Only the frame page itself: a load event of the empty document a frame starts with is not one.
    let loaded = false;
    try {
      loaded = !!frame?.contentWindow?.location.pathname.endsWith('/playground/frame.html');
    } catch {
      loaded = false;
    }
    if (!loaded) return;
    frameReady = true;
    editorOn = true;
    sendTheme();
    send();
  }

  function sendTheme() {
    if (frameReady) frame?.contentWindow?.postMessage({ type: 'playground:theme', theme: document.documentElement.dataset.theme ?? 'light' }, location.origin);
  }

  function send() {
    if (!frameReady || !latest) return;
    frame?.contentWindow?.postMessage(
      { type: 'playground:run', id: latest.id, app: latest.app, parts: latest.parts, column: example?.column },
      location.origin
    );
  }

  async function run() {
    const result = await compileExample($state.snapshot(files));
    if (!result) return; // a newer change is on its way
    if (!result.ok) {
      const place = result.line ? ` (${result.file}:${result.line}:${(result.column ?? 0) + 1})` : ` (${result.file})`;
      problem = `${t('pl.compile')}${place}: ${result.message}`;
      return; // the frame keeps the last example that compiled
    }
    latest = result;
    send();
  }

  function edit(text: string) {
    files[active] = text;
    clearTimeout(timer);
    timer = setTimeout(run, PAUSE);
  }

  function reset() {
    if (!example) return;
    files = { ...example.files };
    clearTimeout(timer);
    run();
  }
</script>

<Seo path="/playground/" />
<main id="main" class="playground">
  <Crumbs
    items={[
      { label: t('nav.components'), href: localHref('/components/') },
      ...(componentName ? [{ label: componentName, href: localHref(componentPath) }] : []),
      { label: t('pl.title') }
    ]}
  />
  <div class="pl-head">
    <h1>{t('pl.title')}{#if example}<small>{example.title[lang]}</small>{/if}</h1>
    {#if example}
      <div class="pl-actions">
        <a class="pl-btn" href="{localHref(componentPath)}#example-{example.slug}">{t('pl.back')}</a>
        <button class="pl-btn" type="button" onclick={() => copier.copy(files[active])}>
          <Icon name={copier.copied ? 'check' : 'copy'} />{t('demo.copy')}
        </button>
        <button class="pl-btn" type="button" onclick={reset} disabled={!changed}>{t('pl.reset')}</button>
        <span class="sr-only" role="status">{copier.copied ? t('copy.done') : copier.failed ? t('copy.failed') : ''}</span>
      </div>
    {/if}
  </div>
  <p class="pl-lede">{t('pl.lede')}</p>

  {#if missing}
    <p class="pl-missing" role="alert">{t('pl.missing')} <a href={localHref('/components/')}>{t('c.overview')}</a></p>
  {:else}
    <div class="pl-grid">
      <section class="pl-pane pl-code" aria-label={t('pl.code')}>
        {#if Object.keys(files).length > 1}
          <div class="pl-tabs" role="tablist" aria-label={t('pl.files')}>
            {#each Object.keys(files) as name (name)}
              <button type="button" role="tab" aria-selected={active === name} onclick={() => (active = name)}>{name}</button>
            {/each}
          </div>
        {/if}
        <div class="pl-editor">
          {#if example && editorOn}
            {#key active}
              <Editor value={files[active]} label="{t('pl.code')}: {active}" {assistOptions} onchange={edit} />
            {/key}
          {:else if example}
            <!-- Long lines scroll sideways, so keyboard users need to be able to focus the block. -->
            <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
            <pre class="pl-wait" tabindex="0">{files[active]}</pre>
          {/if}
        </div>
        <p class="pl-problem" class:shown={!!problem} role="status">{problem}</p>
        <p class="pl-hint">{t('pl.hint')}</p>
      </section>
      <section class="pl-pane pl-preview" aria-label={t('pl.preview')}>
        <!-- Made once the example is known, so the page already listens when the frame says it is ready. -->
        {#if example}
          <iframe bind:this={frame} src={frameSrc} title={t('pl.preview')} onload={ready}></iframe>
        {/if}
      </section>
    </div>
  {/if}
</main>

<style>
  .playground { max-width: 1600px; margin: 0 auto; padding: 16px 24px 40px; }
  .pl-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; }
  .pl-head h1 { margin: 8px 0 4px; }
  .pl-head h1 small { margin-left: 12px; font-size: 0.6em; font-weight: 400; color: var(--ads-color-text-secondary); }
  .pl-actions { display: flex; flex-wrap: wrap; gap: 8px; }
  .pl-btn { display: inline-flex; align-items: center; gap: 6px; height: 32px; padding: 0 12px; border: 1px solid var(--s-border); border-radius: 6px; background: var(--ads-color-bg-container); color: var(--ads-color-text); font: inherit; font-size: 13px; text-decoration: none; cursor: pointer; }
  .pl-btn:hover:not(:disabled) { color: var(--s-link); border-color: var(--s-link); }
  .pl-btn:disabled { color: var(--ads-color-text-disabled, var(--ads-color-text-secondary)); cursor: not-allowed; opacity: 0.6; }
  .pl-lede { margin: 4px 0 16px; color: var(--ads-color-text-secondary); }
  .pl-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 16px; height: calc(100vh - 220px); min-height: 480px; }
  .pl-pane { display: flex; flex-direction: column; min-height: 0; border: 1px solid var(--s-border); border-radius: 8px; overflow: hidden; background: var(--ads-color-bg-container); }
  .pl-editor { flex: 1; min-height: 0; }
  /* While the editor has the focus, the whole code block (tabs, code, messages) is framed. */
  .pl-code:has(:global(.cm-focused)) { border-color: var(--s-link); box-shadow: 0 0 0 1px var(--s-link); }
  .pl-tabs { display: flex; gap: 2px; padding: 6px 8px 0; background: var(--s-soft); border-bottom: 1px solid var(--s-border); }
  .pl-tabs button { border: 0; background: none; padding: 6px 12px; border-radius: 6px 6px 0 0; cursor: pointer; color: var(--ads-color-text-secondary); font: inherit; font-size: 13px; }
  .pl-tabs button[aria-selected='true'] { background: var(--s-code); color: var(--s-link); font-weight: 500; }
  .pl-problem { display: none; margin: 0; padding: 8px 12px; border-top: 1px solid var(--s-border); background: color-mix(in srgb, var(--ads-color-error, #ff4d4f) 10%, var(--ads-color-bg-container)); color: var(--ads-color-error-text, var(--ads-color-error, #cf1322)); font-family: ui-monospace, SFMono-Regular, Consolas, monospace; font-size: 12.5px; white-space: pre-wrap; }
  .pl-problem.shown { display: block; }
  .pl-hint { margin: 0; padding: 6px 12px; border-top: 1px solid var(--s-border); color: var(--ads-color-text-secondary); font-size: 12px; }
  .pl-preview iframe { flex: 1; width: 100%; border: 0; background: var(--ads-color-bg-container); }
  .pl-wait { margin: 0; height: 100%; padding: 4px 16px; overflow: auto; background: var(--s-code); }
  .pl-missing { padding: 24px; border: 1px solid var(--s-border); border-radius: 8px; }
  /* Below a laptop the code and the example stand one under the other. */
  @media (max-width: 1023px) {
    .pl-grid { grid-template-columns: minmax(0, 1fr); grid-template-rows: 60vh 60vh; height: auto; }
    .playground { padding: 12px 12px 32px; }
  }
</style>
