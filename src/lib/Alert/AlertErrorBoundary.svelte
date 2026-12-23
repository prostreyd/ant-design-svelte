<script lang="ts">
  /*
   * An error alert in place of content that failed while it was drawn (specs/alert.md, E1 to E5): the boundary is the one of
   * Svelte, so what it catches is what Svelte catches: drawing and effects, not event handlers or timers.
   */
  import { isProduction } from '../internal/env.js';
  import Alert from './Alert.svelte';
  import type { AlertErrorBoundaryProps } from './types.js';

  let { title = undefined, description = undefined, onerror = undefined, children }: AlertErrorBoundaryProps = $props();

  /** A string field of what was thrown: an Error, or the plain object a server sends instead of one. */
  function field(error: unknown, name: 'name' | 'message' | 'stack'): string | undefined {
    const value = typeof error === 'object' && error !== null ? (error as Record<string, unknown>)[name] : undefined;
    return typeof value === 'string' && value !== '' ? value : undefined;
  }

  const messageOf = (error: unknown): string => field(error, 'message') ?? String(error);

  /**
   * The calls that led to the error, one per line. Chromium puts the message before them, Firefox and Safari do not: here it is
   * left out where the title says it already, and stands first under a title of the owner.
   */
  function stackOf(error: unknown): string | undefined {
    const stack = field(error, 'stack');
    if (stack === undefined || isProduction()) return undefined;
    const message = messageOf(error);
    const start = stack.indexOf(message);
    const after = stack.slice(start + message.length);
    // "TypeError: message" and a new line; a call that only contains the same word is not it.
    const headed = start >= 0 && /^(?:[^\n@]*: )?$/.test(stack.slice(0, start)) && /^(?:\n|$)/.test(after);
    const calls = (headed ? after : stack).replace(/^[ \t]+/gm, '').trim();
    const first = title === undefined ? '' : headed ? stack.slice(0, start + message.length) : `${field(error, 'name') ?? 'Error'}: ${message}`;
    return [first, calls].filter(Boolean).join('\n') || undefined;
  }
</script>

<svelte:boundary {onerror}>
  {@render children?.()}
  {#snippet failed(error)}
    {@const stack = stackOf(error)}
    {#snippet trace()}
      <div class="ads-alert-trace">
        <!-- It scrolls, so the keyboard has to reach it (WCAG 2.1.1); Safari does not make a scrolling box focusable by itself. -->
        <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
        <div class="ads-alert-stack" role="group" aria-label="Stack trace" tabindex="0">{stack}</div>
      </div>
    {/snippet}
    <Alert type="error" showIcon title={title ?? messageOf(error)} description={description ?? (stack ? trace : undefined)} />
  {/snippet}
</svelte:boundary>

<style>
  /* The long lines ask for no width of their own, so in a flex row or a grid they do not push the alert out of it. */
  .ads-alert-trace {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
  }

  /* Not a <pre>: pages style theirs, with a background and a padding that do not belong in an alert. */
  .ads-alert-stack {
    max-height: calc(12 * 1.6em);
    overflow: auto;
    direction: ltr;
    font-family: ui-monospace, SFMono-Regular, Consolas, 'Liberation Mono', monospace;
    font-size: 0.85em;
    line-height: 1.6;
    text-align: left;
    white-space: pre;
  }

  .ads-alert-stack:focus-visible {
    outline: var(--ads-focus-outline-width) solid var(--ads-color-focus-outline);
    outline-offset: var(--ads-focus-outline-offset);
  }
</style>
