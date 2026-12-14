<script lang="ts" module>
  /** How many times a code panel was opened on the page: the newest panel has the highest number. */
  const opened = { count: 0 };
</script>

<script lang="ts">
  import { tick, type Component } from 'svelte';
  import { page } from '$app/state';
  import { Tooltip } from 'svelte-ant-design';
  import { highlight } from '#docs/highlight';
  import { createCopier } from '#docs/copy.svelte';
  import { localHref } from '#docs/href';
  import { useT } from '#docs/i18n/use-t';
  import { logicalPath } from '#docs/pages';
  import Html from './Html.svelte';
  import Icon from './Icon.svelte';

  /** One example: the live component, its description, and the code that the live component was built from. */
  let {
    id,
    title,
    description,
    code,
    example: Example,
    surface = false,
    column = false,
    wide = false
  }: {
    id: string;
    title: string;
    description: string;
    code: string;
    example: Component;
    surface?: boolean;
    column?: boolean;
    /** The demo takes both columns of the page. */
    wide?: boolean;
  } = $props();

  const t = useT();
  /** The component of the page (`button` on /components/button/): the playground finds the example by it and the id. */
  const component = $derived(logicalPath(page.route.id).split('/')[2]);
  let open = $state(false);
  /** Open panels lie over the other column: the one opened last lies on top, and Escape closes it first. */
  let layer = $state(0);
  const copier = createCopier();
  let section: HTMLElement;
  let toggle: HTMLButtonElement;

  function setOpen(next: boolean) {
    open = next;
    layer = next ? ++opened.count : 0;
  }

  /** Closing from the panel: the focus goes back to the toggle, and the example comes back into view if it left it. */
  async function hide() {
    setOpen(false);
    await tick();
    const box = section.getBoundingClientRect();
    if (box.top < 0 || box.bottom > innerHeight) {
      const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
      section.scrollIntoView({ block: 'nearest', behavior: smooth ? 'smooth' : 'instant' });
    }
    toggle.focus({ preventScroll: true });
  }

  // Escape belongs to the example while the focus is in it (a list, a dialog): it closes the code only from the buttons of this
  // demo, from its code, or when nothing has the focus, and then the panel opened last.
  function onkeydown(event: KeyboardEvent) {
    if (event.key !== 'Escape' || !open || event.defaultPrevented) return;
    const focus = document.activeElement;
    const here = !!focus && section.contains(focus) && !focus.closest('.demo-pre');
    const nowhere = !focus || focus === document.body;
    if (!here && !(nowhere && layer === opened.count)) return;
    event.preventDefault();
    hide();
  }
</script>

<svelte:window {onkeydown} />

<!-- The id of the block is what the table of contents links to: the whole example comes into view, not only its title. -->
<section bind:this={section} class="demo" style:z-index={layer || null} id="example-{id}" class:open class:wide aria-labelledby="demo-{id}">
  <div class="demo-pre" class:surface class:col={column}>
    <Example />
  </div>
  <div class="demo-meta">
    <h3 class="demo-title" id="demo-{id}">{title}</h3>
    <p class="demo-desc"><Html html={description} /></p>
  </div>
  <!-- Copy, the playground, then the code on the right. Each button names itself in a Tooltip of the library (hover and focus). -->
  <div class="demo-act">
    <Tooltip title={copier.copied ? t('copy.done') : t('demo.copy')}>
      <button class="icon-btn" type="button" aria-label={t('demo.copy')} onclick={() => copier.copy(code)}>
        <Icon name={copier.copied ? 'check' : 'copy'} />
      </button>
    </Tooltip>
    <!-- The playground opens this example in an editor, with the example running beside it, in a new tab: the page stays as it was. -->
    <Tooltip title={t('demo.edit')}>
      <a
        class="icon-btn"
        href="{localHref('/playground/')}?example={component}/{id}"
        target="_blank"
        rel="noopener"
        aria-label="{t('demo.edit')} ({t('demo.newtab')})"
      >
        <Icon name="bolt" />
      </a>
    </Tooltip>
    <Tooltip title={open ? t('demo.hide') : t('demo.show')}>
      <button
        bind:this={toggle}
        class="icon-btn"
        type="button"
        aria-expanded={open}
        aria-controls="code-{id}"
        aria-label={open ? t('demo.hide') : t('demo.show')}
        onclick={() => setOpen(!open)}
      >
        <!-- Two glyphs, as in the demos of Ant Design: brackets while the code is hidden, brackets with a slash while it is shown. -->
        <Icon name={open ? 'code-slash' : 'code'} />
      </button>
    </Tooltip>
    <span class="sr-only" role="status">{copier.copied ? t('copy.done') : copier.failed ? t('copy.failed') : ''}</span>
  </div>
  <div class="demo-code" id="code-{id}" hidden={!open}>
    <!-- Long lines scroll sideways, so keyboard users need to be able to focus the block. -->
    <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
    <pre tabindex="0"><code><Html html={highlight(code, 'svelte')} /></code></pre>
    <!-- Long code goes on past the screen: while any of it is in view, this button stays at the bottom of the screen. -->
    <div class="demo-hide">
      <button type="button" aria-controls="code-{id}" onclick={hide}>
        <Icon name="code-slash" />{t('demo.hide')}<kbd aria-hidden="true">Esc</kbd>
      </button>
    </div>
  </div>
</section>
