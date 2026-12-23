<script lang="ts" module>
  /** How many times a code panel was opened on the page: the newest panel has the highest number. */
  const opened = { count: 0 };
</script>

<script lang="ts">
  import { tick, type Component } from 'svelte';
  import { preview } from '#docs/preview';
  import { Tooltip } from 'svelte-ant-design';
  import { highlight } from '#docs/highlight';
  import { createCopier } from '#docs/copy.svelte';
  import { localHref } from '#docs/href';
  import { currentPath } from '#docs/navigation';
  import { useT } from '#docs/i18n/use-t';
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
    wide = false,
    eager = false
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
    /** The example starts with the page, not near the viewport: its height changes when it does. */
    eager?: boolean;
  } = $props();

  const t = useT();
  /** The component of the page (`button` on /components/button/): the playground finds the example by it and the id. */
  const component = $derived(currentPath().split('/')[2]);
  const playground = $derived(`${localHref('/playground/')}?example=${component}/${id}`);
  let open = $state(false);
  let hasOpened = $state(false);
  let enhanced = $state(false);

  // A reader can open the native disclosure before the application has loaded.
  function enhance(details: HTMLDetailsElement) {
    if (details.open) {
      hasOpened = open = true;
      layer = ++opened.count;
    }
    const focused = details.contains(document.activeElement);
    enhanced = true;
    if (focused) void tick().then(() => toggle?.focus({ preventScroll: true }));
  }

  /** Open panels lie over the other column: the one opened last lies on top, and Escape closes it first. */
  let layer = $state(0);
  const copier = createCopier();
  let section: HTMLElement;
  let toggle = $state<HTMLButtonElement>();

  let panel: HTMLDivElement;
  let motion: Animation | undefined;
  let scrollable = $state(false);

  // Only long lines need a keyboard stop. Recheck when the columns or viewport resize.
  function watchOverflow(pre: HTMLPreElement) {
    if (!open) return;
    const measure = () => {
      scrollable = pre.scrollWidth > pre.clientWidth;
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(pre);
    return () => observer.disconnect();
  }

  async function setOpen(next: boolean) {
    open = next;
    // Keep the panel above its neighbours until it has finished closing.
    if (next) {
      hasOpened = true;
      layer = ++opened.count;
    }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      motion?.cancel();
      motion = undefined;
    } else if (motion) {
      motion.reverse();
    } else {
      await tick();
      if (next !== open) return;
      const expanded = { height: `${panel.offsetHeight}px`, opacity: 1, overflow: 'hidden' };
      const collapsed = { height: '0px', opacity: 0, overflow: 'hidden' };
      motion = panel.animate(next ? [collapsed, expanded] : [expanded, collapsed], {
        duration: 200, easing: next ? 'ease-out' : 'ease-in', fill: 'both'
      });
    }
    if (motion) {
      const current = motion;
      await current.finished.catch(() => {});
      if (motion !== current || next !== open) return;
      motion = undefined;
      current.cancel();
    }
    if (!next) layer = 0;
  }

  /** Closing from the panel: the focus goes back to the toggle, and the example comes back into view if it left it. */
  async function hide() {
    // Before the panel turns inert: otherwise nothing has the focus until the animation ends.
    toggle?.focus({ preventScroll: true });
    await setOpen(false);
    if (open) return;
    await tick();
    const box = section.getBoundingClientRect();
    if (box.top < 0 || box.bottom > innerHeight) {
      const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
      section.scrollIntoView({ block: 'nearest', behavior: smooth ? 'smooth' : 'instant' });
    }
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
<section bind:this={section} class="demo" style:z-index={layer || null} id="example-{id}" class:open={layer > 0} class:wide aria-labelledby="demo-{id}">
  {@render preview(Example, id, column, surface, eager)}
  <div class="demo-meta">
    <h3 class="demo-title" id="demo-{id}">{title}</h3>
    <p class="demo-desc"><Html html={description} /></p>
  </div>
  <!-- Copy, the playground, then the code on the right. Each button names itself in a Tooltip of the library (hover and focus). -->
  <div class="demo-act" class:pending={!enhanced}>
    <Tooltip title={copier.copied ? t('copy.done') : t('demo.copy')}>
      <button class="icon-btn" type="button" aria-label={t('demo.copy')}
        data-copy-done={!enhanced ? t('copy.done') : undefined}
        data-copy-failed={!enhanced ? t('copy.failed') : undefined}
        onclick={() => copier.copy(code)}>
        <Icon name={copier.copied ? 'check' : 'copy'} />
      </button>
    </Tooltip>
    <!-- The playground opens this example in an editor, with the example running beside it, in a new tab: the page stays as it was. -->
    <Tooltip title={t('demo.edit')}>
      <a
        class="icon-btn"
        href={playground}
        target="_blank"
        rel="noopener"
        aria-label="{t('demo.edit')} ({t('demo.newtab')})"
      >
        <Icon name="bolt" />
      </a>
    </Tooltip>
    {#if enhanced}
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
    {/if}
    <span class="sr-only" role="status">{copier.copied ? t('copy.done') : copier.failed ? t('copy.failed') : ''}</span>
  </div>
  {#if !enhanced}
    <details class="demo-source" {@attach enhance}>
      <summary class="icon-btn">
        <span><Icon name="code" /><span class="sr-only">{t('demo.show')}</span></span>
        <span><Icon name="code-slash" /><span class="sr-only">{t('demo.hide')}</span></span>
      </summary>
      <pre><code data-source="{component}/{id}">{code}</code></pre>
    </details>
  {/if}
  <div bind:this={panel} class="demo-code" id="code-{id}" hidden={!layer} inert={!open}>
    <!-- Keep the highlighted markup after the first reveal, including during the closing animation. -->
    {#if hasOpened}
      <div class="demo-hide">
        <div class="demo-code-actions">
          <button type="button" aria-controls="code-{id}" onclick={hide}>
            <Icon name="code-slash" />{t('demo.hide')}<kbd aria-hidden="true">Esc</kbd>
          </button>
          <a href={playground} target="_blank" rel="noopener" aria-label="{t('demo.editCode')} ({t('demo.newtab')})">
            <Icon name="bolt" />{t('demo.editCode')}
          </a>
        </div>
      </div>
      <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
      <pre {@attach watchOverflow} tabindex={scrollable ? 0 : -1}><code><Html html={highlight(code, 'svelte')} /></code></pre>
    {/if}
  </div>
</section>
