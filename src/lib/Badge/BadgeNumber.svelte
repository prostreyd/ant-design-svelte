<script lang="ts">
  /** The characters of the number on a Badge. A digit that changes rolls: the old one leaves as the new one comes in. */
  import { cellsOf } from './number.js';

  let { text }: { text: string } = $props();

  // The number shown before this one; nothing at first, so the first render stands still.
  let previous: string | null = null;
  const cells = $derived.by(() => {
    const next = cellsOf(previous, text);
    previous = text;
    return next;
  });
</script>

{#each cells as cell (cell.key)}<span
    class="ads-badge-char"
    class:ads-badge-char-up={cell.from !== undefined && cell.up}
    class:ads-badge-char-down={cell.from !== undefined && !cell.up}
    data-from={cell.from}><span class="ads-badge-char-now">{cell.char}</span></span
  >{/each}

<style>
  .ads-badge-char {
    position: relative;
    display: inline-block;
    overflow: hidden;
    height: var(--_line, var(--_height));
    white-space: pre;
  }

  /* A word takes the direction of its own letters; a number has none and stays left to right. */
  .ads-badge-char-now {
    display: block;
    unicode-bidi: plaintext;
  }

  .ads-badge-char-up::before,
  .ads-badge-char-down::before {
    content: attr(data-from);
    position: absolute;
    inset: 0;
    text-align: center;
  }

  .ads-badge-char-up::before {
    transform: translateY(-100%);
    animation: ads-badge-leave-up var(--ads-badge-motion-duration) var(--ads-motion-ease);
  }

  .ads-badge-char-up .ads-badge-char-now {
    animation: ads-badge-come-up var(--ads-badge-motion-duration) var(--ads-motion-ease);
  }

  .ads-badge-char-down::before {
    transform: translateY(100%);
    animation: ads-badge-leave-down var(--ads-badge-motion-duration) var(--ads-motion-ease);
  }

  .ads-badge-char-down .ads-badge-char-now {
    animation: ads-badge-come-down var(--ads-badge-motion-duration) var(--ads-motion-ease);
  }

  @keyframes ads-badge-leave-up {
    from {
      transform: translateY(0);
    }
  }

  @keyframes ads-badge-come-up {
    from {
      transform: translateY(100%);
    }
  }

  @keyframes ads-badge-leave-down {
    from {
      transform: translateY(0);
    }
  }

  @keyframes ads-badge-come-down {
    from {
      transform: translateY(-100%);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .ads-badge-char::before,
    .ads-badge-char .ads-badge-char-now {
      animation: none;
    }
  }
</style>
