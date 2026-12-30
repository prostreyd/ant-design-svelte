<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { MediaQuery } from 'svelte/reactivity';
  import { page } from '$app/state';
  import Seo from '#docs/components/Seo.svelte';
  import { createCopier } from '#docs/copy.svelte';
  import { localHref } from '#docs/href';
  import { useT } from '#docs/i18n/use-t';
  import { APP, type CompileResult } from '#docs/playground/compile-files';
  import { compileExample, formatFile, renameFile } from '#docs/playground/compiler';
  import Editor from '#docs/playground/Editor.svelte';
  import Preview from '#docs/playground/Preview.svelte';
  import { componentImport, importHint, loadExample, type PlaygroundExample } from '#docs/playground/sources';
  import { lastProject, restore, saveDraft, type Draft } from '#docs/playground/draft';
  import { readSnapshot, shareUrl } from '#docs/playground/share';
  import { download } from '#docs/playground/download';
  import { componentGroups, type SitePath } from '#docs/pages';
  import { Button, Card, Checkbox, Dropdown, type DropdownMenuProps, Input, message, Modal, Tooltip, TypographyText, VERSION } from 'svelte-ant-design';
  import {
    AlignLeftOutlined, ArrowLeftOutlined, CheckCircleFilled, CheckOutlined, ClearOutlined, CloseOutlined, CodeOutlined, CopyOutlined, DownloadOutlined,
    FileTextOutlined, MoreOutlined, PlayCircleOutlined, PlusOutlined, QuestionCircleOutlined, ReloadOutlined, ShareAltOutlined
  } from 'svelte-ant-design/icons';

  const FIRST = 'starter/focus';
  const actionStyles = { icon: { display: 'var(--pl-action-icon, inline-flex)' } };
  const t = useT();
  const lang = $derived(page.data.lang);
  const copier = createCopier();
  const linkCopier = createCopier();
  const compact = new MediaQuery('(max-width: 600px)');
  let sharing = $state(false);
  let shared = $state('');
  let manualLink = $state('');
  let linkOpen = $state(false);
  let linkField = $state<{ focus: (options: { cursor: 'all' }) => void }>();
  let formatting = $state(false);
  let example = $state<PlaygroundExample>();
  let draft = $state<Draft>();
  let missing = $state(false);
  let problem = $state('');
  let frame = $state<HTMLIFrameElement>();
  let channel = $state.raw<MessagePort>();
  let theme = $state('light');
  let saved = $state(true);
  let pending = $state(true);
  let logs = $state<string[]>([]);
  let logPane = $state<HTMLDivElement>();
  let timer: ReturnType<typeof setTimeout> | undefined;
  let latest: (CompileResult & { ok: true }) | { id: number; starter: string } | undefined;
  let revision = 0;
  let dialogOpen = $state(false);
  let nameField = $state<{ focus: (options?: { cursor: 'all' }) => void }>();
  let target = $state('');
  let returnToFile = '';
  let renaming = $state(false);
  let modal = $state<'new' | 'reset' | 'help' | 'rename' | 'delete'>('new');
  let filename = $state('');
  let invalid = $state(false);
  const naming = $derived(modal === 'new' || modal === 'rename');
  const dialogTitle = $derived(modal === 'delete' ? t('pl.confirmDelete').replace('{name}', target)
    : t(modal === 'rename' ? 'pl.renameFile' : modal === 'help' ? 'pl.help' : modal === 'new' ? 'pl.new' : 'pl.reset'));
  const fileName = $derived(filename.trim().replace(/\.svelte$/, ''));
  const componentName = $derived(fileName.replace(/(?:^|-)([a-zA-Z])/g, (_, letter: string) => letter.toUpperCase()));
  const validName = $derived(fileName.length <= 61 && /^[a-zA-Z]\w*(?:-[a-zA-Z]\w*)*$/.test(fileName)
    && !Object.hasOwn(draft?.files ?? {}, fileName + '.svelte'));
  let pane = $state('source');
  let grid = $state<HTMLDivElement>();
  let dragging = $state(false);
  const narrow = new MediaQuery('(max-width: 960px)');
  const footerActions = new MediaQuery('(max-width: 1220px)');
  const panes = ['tree', 'source', 'output', 'console'] as const;
  const tabList = $derived(narrow.current ? panes.map(key => ({
    key, label: t(`pl.${key}`) + (key === 'source' && problem ? ' !' : '')
  })) : undefined);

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
  const changed = $derived.by(() => {
    if (!example || !draft) return false;
    const files = draft.files;
    return Object.keys(files).length !== Object.keys(example.files).length ||
      Object.entries(example.files).some(([name, code]) => files[name] !== code);
  });
  const origin = $derived(componentGroups.flatMap(group => group.items)
    .find(item => item.path === `/components/${example?.component}/`));

  onMount(() => {
    let alive = true;
    const id = new URLSearchParams(location.search).get('example');
    const shareHash = () => location.hash.startsWith('#share=') ? location.hash : '';
    shared = shareHash();
    // Pasting a link into this tab may change only the fragment. Start the new example in a fresh frame.
    const followLink = () => {
      if (shareHash() !== shared) location.reload();
    };
    async function open() {
      let found: PlaygroundExample | null = null;
      let active = APP;
      if (shared) {
        const snapshot = await readSnapshot(shared);
        if (snapshot) {
          active = snapshot.active;
          found = {
            id: 'shared/snapshot', component: 'shared', slug: 'snapshot',
            title: { en: 'Snapshot', ru: 'Копия', zh: '副本' },
            column: snapshot.column, files: snapshot.files
          };
        }
      } else {
        found = await loadExample(id ?? lastProject() ?? FIRST);
        if (!found && id === null) found = await loadExample(FIRST);
      }
      if (!alive) return;
      if (!found) {
        missing = true;
        return;
      }
      example = found;
      draft = restore(found, shared, active);
      if (draft.auto || !changed) void run();
    }

    const followTheme = () => theme = document.documentElement.dataset.theme ?? 'light';
    followTheme();
    const observer = new MutationObserver(followTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    function receive(event: MessageEvent) {
      if (event.origin !== 'null' || event.source !== frame?.contentWindow) return;
      const data = event.data;
      if (data?.type === 'playground:ready' && event.ports[0] && !channel) {
        channel = event.ports[0];
        send();
      } else if (latest && data?.id === latest.id) {
        if (data.type === 'playground:log') log(String(data.message));
        if (data.type === 'playground:error') {
          const hint = importHint(String(data.message), draft?.files ?? {});
          problem = hint ? t('pl.defaultImport') + ' ' + hint : t('pl.runtime') + ': ' + data.message;
          log(problem);
          pending = false;
        }
        if (data.type === 'playground:ok') {
          pending = false;
          log('✓ ' + t('pl.ok'));
        }
      }
    }
    window.addEventListener('hashchange', followLink);
    window.addEventListener('message', receive);
    void open();
    return () => {
      alive = false;
      revision++;
      observer.disconnect();
      channel?.close();
      window.removeEventListener('hashchange', followLink);
      window.removeEventListener('message', receive);
      clearTimeout(timer);
    };
  });

  $effect(() => {
    if (draft && example) saved = saveDraft(example.id, draft, changed, shared);
  });

  $effect(() => {
    channel?.postMessage({ type: 'playground:theme', theme, rtl: draft?.rtl });
  });

  function log(text: string) {
    logs = [...logs.slice(-99), text];
    void tick().then(() => logPane?.scrollTo(0, logPane.scrollHeight));
  }

  function send() {
    if (latest) channel?.postMessage({ type: 'playground:run', ...latest, column: example?.column });
  }

  async function run() {
    if (!draft) return;
    clearTimeout(timer);
    const request = ++revision;
    pending = true;
    problem = '';
    if (import.meta.env.PROD && example?.component === 'starter' && !changed) {
      latest = { id: request, starter: example.slug };
      send();
      return;
    }
    const result = await compileExample($state.snapshot(draft.files));
    if (!result || request !== revision) return;
    if (!result.ok) {
      const place = result.line ? ` (${result.file}:${result.line}:${(result.column ?? 0) + 1})` : ` (${result.file})`;
      problem = `${t('pl.compile')}${place}: ${result.message}`;
      log(problem);
      pending = false;
      return;
    }
    latest = result;
    send();
  }

  function schedule() {
    revision++;
    clearTimeout(timer);
    pending = true;
    if (draft?.auto) timer = setTimeout(run, 300);
  }

  function edit(text: string) {
    if (!draft || draft.files[draft.active] === text) return;
    draft.files[draft.active] = text;
    schedule();
  }

  async function formatActiveFile() {
    if (!draft || formatting) return;
    const name = draft.active;
    const source = draft.files[name];
    formatting = true;
    try {
      const formatted = await formatFile(source);
      // The user may keep typing, reset the example or select another file while Prettier loads.
      if (!grid || draft.active !== name || draft.files[name] !== source) return;
      if (formatted === null) {
        message.error(t('pl.formatFailed'));
        return;
      }
      edit(formatted);
      message.success({ key: 'playground-format', content: t('pl.formatted'), duration: 1.5 });
    } finally {
      formatting = false;
    }
  }

  async function share() {
    if (!draft || !example || sharing) return;
    sharing = true;
    try {
      const url = await shareUrl(new URL(location.href), {
        files: $state.snapshot(draft.files), active: draft.active, column: example.column
      });
      if (!grid) return;
      if (!url) {
        message.error(t('pl.tooLarge'));
        return;
      }
      await linkCopier.copy(url);
      if (linkCopier.copied) {
        message.success({ key: 'playground-share', content: t('pl.shared'), duration: 1.5 });
      } else {
        manualLink = url;
        linkOpen = true;
      }
    } catch {
      message.error(t('pl.shareFailed'));
    } finally {
      sharing = false;
    }
  }

  async function copyActiveFile() {
    if (!draft) return;
    await copier.copy(draft.files[draft.active]);
    message.open({
      key: 'playground-copy',
      type: copier.copied ? 'success' : 'error',
      content: t(copier.copied ? 'copy.done' : 'copy.failed'),
      duration: copier.copied ? 1.5 : 3
    });
  }

  function select(name: string) {
    if (draft) draft.active = name;
    pane = 'source';
  }

  function fileMenu(name: string): DropdownMenuProps {
    return {
      'aria-label': t('pl.actions').replace('{name}', name),
      items: [
        { key: 'rename', label: t('pl.rename') },
        { key: 'delete', label: t('pl.delete'), danger: true }
      ],
      onclick: ({ key }) => ask(key === 'rename' ? 'rename' : 'delete', name)
    };
  }

  function ask(which: typeof modal, name = '') {
    if ((which === 'rename' || which === 'delete') && (name === APP || !Object.hasOwn(draft?.files ?? {}, name))) return;
    modal = which;
    target = name;
    returnToFile = '';
    filename = which === 'rename' ? name : '';
    invalid = false;
    dialogOpen = true;
  }

  function afterDialog(open: boolean) {
    if (open && naming) nameField?.focus({ cursor: 'all' });
    if (!open && returnToFile) {
      // The old trigger disappeared. Give the keyboard a new starting point.
      const selector = narrow.current && pane !== 'tree' ? '.cm-content' : `[data-file="${returnToFile}"]`;
      void tick().then(() => grid?.querySelector<HTMLElement>(selector)?.focus());
    }
  }

  async function submit() {
    if (!example || !draft || renaming) return;
    if (naming) {
      const name = fileName + '.svelte';
      if (!validName) {
        invalid = true;
        nameField?.focus();
        return;
      }
      if (modal === 'rename') {
        renaming = true;
        const version = revision;
        try {
          const updated = await renameFile({ files: $state.snapshot(draft.files), from: target, to: name });
          if (!dialogOpen || version !== revision) return;
          draft.files = updated;
          if (draft.active === target) draft.active = name;
          returnToFile = name;
        } finally {
          renaming = false;
        }
      } else {
        draft.files[name] = '<p>' + componentName + '</p>';
        select(name);
      }
      schedule();
    } else if (modal === 'delete') {
      delete draft.files[target];
      if (draft.active === target) draft.active = APP;
      returnToFile = draft.active;
      schedule();
    } else if (modal === 'reset') {
      draft.files = { ...example.files };
      select(APP);
      logs = [];
      void run();
    }
    dialogOpen = false;
  }

  function split(value: number) {
    if (draft) draft.split = Math.round(Math.max(30, Math.min(68, value)));
  }
  function drag(event: PointerEvent) {
    if (!dragging || !grid) return;
    const rect = grid.getBoundingClientRect();
    const tree = grid.querySelector('.tree')!.getBoundingClientRect();
    split((event.clientX - tree.right - 20) * 100 / (rect.right - tree.right - 28));
  }
</script>

<Seo path="/playground/" />
{#snippet editorActions()}
  <Tooltip title={t('pl.format') + ' · Prettier'}>
    <Button type="text" aria-label={t('pl.format')} loading={formatting} onclick={formatActiveFile}
      style="width: 32px; padding: 0">
      {#snippet icon()}<AlignLeftOutlined style="font-size: 16px" />{/snippet}
    </Button>
  </Tooltip>
  <Tooltip title={t('demo.copy')}>
    <Button type="text" aria-label={t('demo.copy')} onclick={copyActiveFile}
      style="width: 32px; padding: 0">
      {#snippet icon()}{#if copier.copied}<CheckOutlined />{:else}<CopyOutlined />{/if}{/snippet}
    </Button>
  </Tooltip>
{/snippet}

{#snippet fileButton(name: string, active: boolean, column?: number)}
  <Dropdown trigger="contextMenu" disabled={name === APP} menu={fileMenu(name)}>
    <button type="button" class="file-name" class:removable={name !== APP} data-file={name} style:grid-column={column}
      role={column ? 'tab' : undefined} aria-selected={column ? active : undefined} aria-pressed={column ? undefined : active}
      onclick={() => select(name)}>
      {#if column}
        {name}
      {:else}
        <span aria-hidden="true">S</span>
        <TypographyText ellipsis={{ tooltip: true }} style="color: inherit; font: inherit">{name}</TypographyText>
      {/if}
    </button>
  </Dropdown>
{/snippet}

{#snippet removeButton(name: string, column?: number)}
  <Button type="text" class="file-remove" size={narrow.current ? 'middle' : 'small'}
    style={column ? `grid-column: ${column}` : undefined}
    aria-label={t('pl.deleteFile').replace('{name}', name)} onclick={() => ask('delete', name)}>
    {#snippet icon()}<CloseOutlined />{/snippet}
  </Button>
{/snippet}

<main id="main" class="playground">
  <div class="tools">
    {#if draft && example}
      <div class="project">
        {#if origin?.path}
          <a class="back" href="{localHref(origin.path)}#example-{example.slug}"
            aria-label="{t('pl.back')} · {origin.name} · {example.title[lang]}">
            <ArrowLeftOutlined />{origin.name}
          </a>
        {/if}
        <h1><FileTextOutlined /><span>{draft.active}</span></h1>
        {#if saved}
          <Tooltip title={t('pl.saved')}>
            <span class="saved" role="status" aria-label={t('pl.saved')}><CheckCircleFilled /></span>
          </Tooltip>
        {:else}
          <span class="save-error" role="status">{t('pl.unsaved')}</span>
        {/if}
      </div>
      <div class="actions">
        <Checkbox checked={draft.auto} onchange={checked => {
          if (!draft) return;
          draft.auto = checked;
          clearTimeout(timer);
          if (checked && pending) void run();
        }}>{t('pl.auto')}</Checkbox>
        <div class="spacer"></div>
        {#if compact.current}
          <Tooltip title={t('pl.reset')}>
            <Button disabled={!changed} aria-label={t('pl.reset')} onclick={() => ask('reset')}>
              {#snippet icon()}<ReloadOutlined />{/snippet}
            </Button>
          </Tooltip>
        {:else}
          <Button disabled={!changed} onclick={() => ask('reset')}>{t('pl.reset')}</Button>
        {/if}
        <Tooltip title={t('pl.shareTip')}>
          <Button aria-label={t('pl.share')} loading={sharing} onclick={share}>
            {#snippet icon()}<ShareAltOutlined />{/snippet}
            {#if !compact.current}{t('pl.share')}{/if}
          </Button>
        </Tooltip>
        <Tooltip title={t('pl.export')}>
          <Button aria-label={t('pl.export')} onclick={() => draft && example && download(draft.files, example.id)}>
            {#snippet icon()}<DownloadOutlined />{/snippet}
            {#if !compact.current}ZIP{/if}
          </Button>
        </Tooltip>
        <Button type="primary" styles={actionStyles} onclick={() => { pane = 'output'; void run(); }}>
          {#snippet icon()}<PlayCircleOutlined />{/snippet}
          {t('pl.run')}
        </Button>
      </div>
    {:else}
      <h1>{t('pl.title')}</h1>
    {/if}
  </div>

  {#if missing && shared}
    <p role="alert">{t('pl.invalidLink')} <a data-sveltekit-reload href={localHref('/playground/')}>{t('pl.myPlayground')}</a></p>
  {:else if missing}
    <p role="alert">{t('pl.missing')} <a href={localHref('/components/')}>{t('c.overview')}</a></p>
  {:else if draft && example}
    <!-- Card connects its Tabs to one persistent panel so switching views keeps the editor and iframe alive. -->
    <Card class="workspace" size="small" {tabList} bind:activeTabKey={pane}
      tabProps={{
        centered: true, 'aria-label': t('pl.title'),
        classNames: { item: 'pane-tab' }, styles: { indicator: { display: 'none' } }
      }}
      classNames={{ body: 'workspace-body' }} styles={{ header: { 'padding-inline': '0' }, body: { padding: '0' } }}>
      <div class="pl-grid" bind:this={grid} data-pane={pane} class:dragging style:--split="{draft.split}fr" style:--rest="{100 - draft.split}fr">
        <aside class="tree pl-pane" aria-label={t('pl.tree')}>
          <div class="pl-bar">
            <strong>{t('pl.tree')}</strong>
            <div class="spacer"></div>
            <Tooltip title={t('pl.new')}>
              <Button type="text" aria-label={t('pl.new')} onclick={() => ask('new')} style="width: 32px; padding: 0">
                {#snippet icon()}<PlusOutlined />{/snippet}
              </Button>
            </Tooltip>
          </div>
          <div class="file-list">
            <strong>⌄ &nbsp; src</strong>
            {#each Object.keys(draft.files) as name (name)}
              <div class="file-item" class:active={draft.active === name}>
                {@render fileButton(name, draft.active === name)}
                {#if name !== APP}
                  {#if narrow.current}
                    <Dropdown trigger="click" placement="bottomRight" menu={fileMenu(name)}>
                      <Button type="text" aria-label={t('pl.actions').replace('{name}', name)} style="width: 32px; padding: 0">
                        {#snippet icon()}<MoreOutlined />{/snippet}
                      </Button>
                    </Dropdown>
                  {/if}
                  {@render removeButton(name)}
                {/if}
              </div>
            {/each}
          </div>
          <div class="deps">
            <strong>{t('pl.dependencies')}</strong>
            <div>Svelte 5</div>
            <div>svelte-ant-design<br />v{VERSION}</div>
          </div>
        </aside>
        <section class="pl-pane pl-code" aria-label={t('pl.code')}>
          {#if !narrow.current}
            <div class="pl-bar">
              <div class="pl-tabs">
                <div role="tablist" aria-label={t('pl.files')}>
                  {#each Object.keys(draft.files) as name, index (name)}
                    {@render fileButton(name, draft.active === name, index + 1)}
                  {/each}
                </div>
                <!-- Place each delete button in its tab's column, outside the ARIA tablist. -->
                {#each Object.keys(draft.files) as name, index (name)}
                  {#if name !== APP}{@render removeButton(name, index + 1)}{/if}
                {/each}
              </div>
              {#if !footerActions.current}<div class="editor-actions">{@render editorActions()}</div>{/if}
            </div>
          {/if}
          <div class="pl-editor">
            {#if channel}
              {#key draft.active}
                <Editor value={draft.files[draft.active]} label="{t('pl.code')}: {draft.active}" {assistOptions} onchange={edit} />
              {/key}
            {:else}
              <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
              <pre tabindex="0">{draft.files[draft.active]}</pre>
            {/if}
          </div>
          <p class="pl-problem" class:shown={!!problem} role="status">{problem}</p>
          <div class="pl-foot">
            <Button type="text" size="small" onclick={() => ask('help')}>
              {#snippet icon()}<QuestionCircleOutlined />{/snippet}
              {t('pl.help')}
            </Button>
            {#if footerActions.current}
              <div class="editor-actions">{@render editorActions()}</div>
            {:else}
              <span>Svelte</span>
            {/if}
          </div>
        </section>
        <!-- A focusable ARIA window splitter supports arrow keys as well as dragging. -->
        <!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
        <div class="split" role="separator" aria-label={t('pl.resize')} aria-orientation="vertical" aria-valuenow={draft.split}
          aria-valuemin="30" aria-valuemax="68" tabindex="0"
          onpointerdown={(event) => { event.currentTarget.setPointerCapture(event.pointerId); dragging = true; }}
          onlostpointercapture={() => dragging = false} onpointermove={drag}
          onkeydown={e => {
            if (draft && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
              e.preventDefault();
              split(draft.split + (e.key === 'ArrowRight' ? 2 : -2));
            }
          }}
        ></div>
        <Preview ready={!!channel} bind:draft bind:frame bind:theme {run} {problem} {pending} />
        <section class="console pl-pane" aria-label={t('pl.console')}>
          <div class="pl-bar">
            <CodeOutlined /><strong>{t('pl.console')}</strong>
            <div class="spacer"></div>
            <Button type="text" size="small" onclick={() => logs = []}>
              {#snippet icon()}<ClearOutlined />{/snippet}
              {t('pl.clear')}
            </Button>
          </div>
          <!-- Keyboard users scroll the log independently of the editor. -->
          <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
          <div class="logs" bind:this={logPane} tabindex="0" role="log" aria-label={t('pl.console')}>
            {#each logs as text, index (index)}<div>{text}</div>{/each}
          </div>
        </section>
      </div>
    </Card>
  {/if}

  <Modal bind:open={linkOpen} centered width={480} title={t('pl.link')} footer={null}
    closable={{ 'aria-label': t('pl.close') }} destroyOnHidden
    onafteropenchange={open => { if (open) linkField?.focus({ cursor: 'all' }); }}>
    <p class="copy-note">{t('pl.manualCopy')}</p>
    <Input bind:this={linkField} readonly aria-label={t('pl.link')} value={manualLink} />
  </Modal>

  {#snippet closeHelp()}
    <Button type="primary" onclick={() => dialogOpen = false}>{t('pl.close')}</Button>
  {/snippet}
  <Modal bind:open={dialogOpen} centered width={440} destroyOnHidden
    title={dialogTitle}
    closable={{ 'aria-label': t('pl.close') }} footer={modal === 'help' ? closeHelp : undefined}
    okText={t(modal === 'new' ? 'pl.create' : modal === 'rename' ? 'pl.rename' : modal === 'delete' ? 'pl.delete' : 'pl.reset')} cancelText={t('pl.cancel')}
    okButtonProps={{ danger: modal === 'reset' || modal === 'delete' }} onok={submit}
    confirmLoading={renaming} onafteropenchange={afterDialog}>
    {#if naming}
      <label for="pl-filename">{t('pl.name')}</label>
      <Input id="pl-filename" bind:this={nameField} bind:value={filename} placeholder="Greeting.svelte"
        status={invalid ? 'error' : undefined} aria-describedby={invalid ? 'pl-invalid' : undefined}
        onchange={() => invalid = false}
        onpressenter={event => {
          // Otherwise Enter also clicks the New file button when the dialog restores focus.
          event.preventDefault();
          submit();
        }} />
      {#if invalid}
        <p id="pl-invalid" role="alert">{t('pl.invalid')}</p>
      {:else if modal === 'rename'}
        <p class="rename-hint">{t('pl.renameHint')}</p>
      {:else if validName}
        <div class="import-tip">
          {t('pl.import')}<code>{componentImport(componentName, fileName + '.svelte')}</code>
          {t('pl.markup')}<code>{`<${componentName} />`}</code>
        </div>
      {/if}
    {:else}
      <p>{t(modal === 'help' ? 'pl.hint' : modal === 'delete' ? 'pl.deleteHint' : 'pl.discard')}</p>
    {/if}
  </Modal>
</main>

<style>
  /* Back restores the scroll position before the asynchronous example has filled the workspace. */
  .playground { display: flex; flex-direction: column; min-height: calc(100dvh - 65px); max-width: 1800px; margin: 0 auto; padding: 12px 20px 20px; background: var(--s-soft); }
  .tools, .playground :global(.pl-bar), .playground :global(.pl-foot) {
    display: flex; align-items: center; gap: 7px;
  }
  .actions { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; --ads-control-padding-inline: 11px; }
  .tools { flex-wrap: wrap; margin-bottom: 14px; font-size: 13px; }
  .project, .back, h1, .saved { display: flex; align-items: center; gap: 7px; }
  .project { max-width: 100%; min-width: 0; min-height: 25px; gap: 11px; margin-inline-end: auto; }
  .back { flex: none; gap: 5px; color: var(--s-link); }
  .back::after { content: ''; height: 15px; margin-inline-start: 6px; border-inline-end: 1px solid var(--s-border); }
  h1 { font-size: 14px; font-weight: 600; min-width: 0; }
  h1 :global(.ads-icon) { flex: none; color: var(--s-link); }
  h1 span { overflow-wrap: anywhere; }
  .saved { color: var(--s-hl-str); font-size: 14px; }
  .save-error { font-size: 12px; color: var(--ads-color-error-text); }
  .playground :global(.spacer) { flex: 1; }
  .file-item { display: flex; align-items: center; flex: none; border-radius: 6px; }
  .file-item:is(:hover, .active), .pl-tabs .file-name:is(:hover, [aria-selected='true']) { color: var(--s-link); background: var(--s-primary-soft); }
  .file-name {
    display: inline-flex; align-items: center; gap: 6px; padding: 0 8px; min-height: 32px; min-width: 0;
    background: transparent; border: 0; color: inherit; border-radius: 6px; cursor: pointer; font-size: 13px;
  }
  .file-item .file-name.removable { padding-inline-end: 0; margin-inline-end: var(--file-gap); }
  .pl-grid :global(.file-remove) {
    flex: none; padding: 0; width: var(--remove-size); height: var(--remove-size);
    color: var(--ads-color-text-secondary); font-size: 11px;
  }
  .pl-grid :global(.file-remove:hover) { color: var(--ads-color-error-text); background: var(--ads-color-error-bg); }
  .pl-grid {
    --file-gap: 5px; --remove-size: 24px;
    display: grid; flex: 1 0 580px; min-height: 580px;
    grid-template-columns: fit-content(clamp(232px, 22vw, 320px)) minmax(260px, var(--split)) 16px minmax(323px, var(--rest));
    grid-template-rows: minmax(0, 1fr) clamp(115px, 19%, 190px);
    grid-template-areas: 'tree code split preview' 'tree console console console'; row-gap: 12px;
  }
  .pl-grid :global(.pl-pane) {
    min-width: 0; min-height: 0; display: flex; flex-direction: column; overflow: hidden;
    border: 1px solid var(--s-border); border-radius: 11px; background: var(--ads-color-bg-container);
  }
  .pl-grid :global(.pl-bar) { min-height: 44px; padding: 5px 10px; border-bottom: 1px solid var(--s-border); font-size: 13px; }
  .pl-grid :global(.pl-foot) { justify-content: space-between; padding: 0 12px; font-size: 12px; min-height: 34px; border-top: 1px solid var(--s-border); }
  /* Size the sidebar to its longest name, with a floor for the starter and a cap for the editor. */
  .tree { grid-area: tree; margin-right: 12px; }
  @media (min-width: 961px) {
    .pl-grid .tree { min-width: 220px; }
  }
  .file-list { flex: 1; overflow: auto; padding: 10px 7px; }
  .file-list strong { display: block; padding: 4px 10px; font-size: 13px; }
  .file-list .file-name { flex: 1 1 auto; min-height: 36px; text-align: left; }
  .file-name span { color: var(--s-hl-tag); font-weight: bold; font-style: italic; }
  .deps { border-top: 1px solid var(--s-border); padding: 14px; font-size: 12px; line-height: 2; }
  .pl-code { grid-area: code; }
  .editor-actions { display: flex; flex: none; align-items: center; }
  .pl-grid .pl-code:has(:global(.cm-focused)) { border-color: var(--s-link); box-shadow: 0 0 0 1px var(--s-link); }
  .pl-tabs {
    display: grid; grid-auto-columns: max-content; align-items: center;
    overflow-x: auto; flex: 1; scrollbar-width: thin;
  }
  .pl-tabs [role='tablist'] { display: contents; }
  .pl-tabs .file-name { grid-row: 1; white-space: nowrap; }
  .pl-tabs .file-name[aria-selected='true'] { font-weight: 600; }
  /* The tab and its delete button share a grid cell. Reserve the button width and the gap. */
  .pl-tabs .file-name.removable { padding-inline-end: calc(var(--remove-size) + var(--file-gap)); }
  .pl-tabs :global(.file-remove) { grid-row: 1; justify-self: end; }
  .pl-editor { flex: 1; min-height: 0; }
  .pl-editor pre { margin: 0; overflow: auto; height: 100%; }
  .pl-problem { display: none; }
  .pl-problem.shown {
    display: block; padding: 8px 12px; color: var(--ads-color-error-text); font: 13px/1.5 monospace;
    background: var(--ads-color-error-bg); overflow: auto; max-height: 30%; overflow-wrap: anywhere;
  }
  .split { grid-area: split; cursor: col-resize; display: grid; place-items: center; touch-action: none; }
  .split::before { content: ''; width: 4px; height: 34px; border-radius: 3px; background: var(--ads-color-border); }
  .split:hover::before { background: var(--s-link); }
  .dragging :global(iframe) { pointer-events: none; }
  .console { grid-area: console; }
  .pl-grid .console .pl-bar { min-height: 36px; padding-block: 2px; }
  .logs { padding: 6px 14px; overflow: auto; font: 13px/1.7 monospace; white-space: pre-wrap; overflow-wrap: anywhere; }
  .logs div:last-child { color: var(--s-hl-str); }
  .playground :global(.workspace), .playground :global(.workspace-body) { display: contents; }
  label[for='pl-filename'] { display: block; margin-bottom: 6px; }
  .copy-note { margin-bottom: 12px; }
  .rename-hint { margin-top: 10px; color: var(--ads-color-text-secondary); }
  .import-tip { display: block; margin-top: 12px; }
  .import-tip code { display: block; margin: 4px 0 8px; padding: 8px; background: var(--s-code); border-radius: 6px; overflow-wrap: anywhere; }
  #pl-invalid { margin-top: 6px; color: var(--ads-color-error-text); }
  @media (max-width: 1140px) {
    .pl-grid .pl-code .pl-bar { padding-inline: 4px; gap: 2px; }
    .playground .pl-tabs .file-name { padding-inline-start: 4px; font-size: 12px; }
    .pl-tabs .file-name:not(.removable) { padding-inline-end: 4px; }
    .file-list .file-name { font-size: 12px; padding-inline-start: 5px; }
  }
  @media (max-width: 1024px) {
    .playground { padding-inline: 10px; }
  }
  @media (max-width: 960px) {
    .playground { padding: 10px; }
    .playground :global(.workspace) {
      display: flex; flex: 1 0 473px; min-height: 473px;
      --ads-tabs-gutter: clamp(3px, 7vw - 18px, 28px);
      --ads-tabs-item-padding-sm: 7px clamp(8px, 7vw - 14px, 24px);
    }
    .playground :global(.pane-tab) { margin-block: 6px; border-radius: 8px; }
    .playground :global(.pane-tab[aria-selected='true']) { background: var(--s-primary-soft); color: var(--s-link); }
    @media (forced-colors: active) {
      .playground :global(.pane-tab[aria-selected='true']) { outline: 2px solid Highlight; outline-offset: -2px; }
    }
    .playground :global(.workspace-body) { display: flex; flex-direction: column; min-height: 0; flex: 1; }
    .pl-grid { display: flex; flex-direction: column; flex: 1; min-height: 0; }
    .pl-grid :global(.pl-pane) { border: 0; border-radius: 0 0 var(--ads-card-radius) var(--ads-card-radius); flex: 1; }
    .pl-grid:not([data-pane='tree']) .tree, .pl-grid:not([data-pane='output']) :global(.pl-preview),
    .pl-grid:not([data-pane='source']) .pl-code, .pl-grid:not([data-pane='console']) .console, .split { display: none; }
    .tree { margin: 0; }
    .file-list .file-name { min-height: 44px; font-size: 14px; }
    .file-item :global(.file-remove) { --remove-size: 32px; font-size: 13px; }
    .actions { width: 100%; gap: 4px; }
    .tools { gap: 5px; margin-bottom: 8px; }
    .project { width: 100%; margin-bottom: 2px; }
    .project h1 { margin-inline-end: auto; }
  }
  @media (max-width: 600px) {
    .actions :global(button[aria-label]) { width: 32px; padding-inline: 0; }
  }
  @media (max-width: 440px) {
    .actions {
      gap: 4px; --ads-control-gap: 5px; --ads-control-padding-inline: 7px; --ads-font-size: 13px;
      --ads-checkbox-font-size: 13px; --ads-checkbox-label-padding: 4px;
    }
  }
  @media (max-width: 365px) {
    .playground :global(.workspace) { --ads-tabs-font-size: 13px; }
    .actions {
      --pl-action-icon: none; --ads-control-padding-inline: 5px;
      --ads-font-size: 12px; --ads-checkbox-font-size: 12px;
    }
  }
</style>
