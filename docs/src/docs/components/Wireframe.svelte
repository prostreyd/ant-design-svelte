<script lang="ts">
  // A silhouette of a component for its card on the overview page, drawn here from plain shapes (nothing is copied
  // from anywhere): outlines, no text. It shows what the component is without being it.
  // `tone` is for a card that says whether the component is ready: blue lines for a ready one, grey dashes for a
  // planned one. Without it the silhouette keeps its neutral lines.
  let { name, tone }: { name: string; tone?: 'ready' | 'planned' } = $props();
</script>

<svg class="wire" class:ready={tone === 'ready'} class:planned={tone === 'planned'} viewBox="0 0 160 76" aria-hidden="true" focusable="false">
  {#if name === 'Button'}
    <rect class="fl" x="24" y="10" width="112" height="26" rx="7" /><path d="M62 23h36" />
    <rect x="40" y="44" width="80" height="22" rx="6" /><path d="M64 55h32" />
  {:else if name === 'Input'}
    <rect x="18" y="14" width="124" height="28" rx="6" /><path d="M30 28h48" /><path class="fl" d="M86 22v12" />
    <path d="M18 58h64" />
  {:else if name === 'Checkbox'}
    <rect class="fl" x="30" y="10" width="20" height="20" rx="5" /><path d="m35 20 4 4 7-8" /><path d="M60 20h62" />
    <rect x="30" y="44" width="20" height="20" rx="5" /><path d="M60 54h48" />
  {:else if name === 'Switch'}
    <rect class="fl" x="22" y="10" width="48" height="26" rx="13" /><circle class="acc" cx="57" cy="23" r="8" /><path d="M84 23h52" />
    <rect x="22" y="44" width="48" height="26" rx="13" /><circle cx="35" cy="57" r="8" /><path d="M84 57h40" />
  {:else if name === 'Select'}
    <rect x="20" y="8" width="120" height="22" rx="5" /><path d="M32 19h46M118 17l4 4 4-4" />
    <rect class="fl" x="20" y="36" width="120" height="32" rx="5" /><path d="M32 47h58M32 58h40M118 56l3 3 7-7" />
  {:else if name === 'Typography'}
    <rect class="fl" x="14" y="10" width="64" height="10" rx="3" />
    <path d="M14 34h132M14 46h132M14 58h92" />
  {:else if name === 'Icon'}
    <circle cx="34" cy="38" r="14" />
    <rect x="66" y="24" width="28" height="28" rx="7" />
    <path class="fl" d="M114 52l14-28 14 28z" />
  {:else if name === 'Menu'}
    <rect class="fl" x="20" y="8" width="120" height="16" rx="5" />
    <rect x="28" y="12" width="8" height="8" rx="2" /><path d="M44 16h46" />
    <rect x="28" y="33" width="8" height="8" rx="2" /><path d="M44 37h60" />
    <rect x="28" y="54" width="8" height="8" rx="2" /><path d="M44 58h38" />
  {:else if name === 'Pagination'}
    <path d="m22 33-5 5 5 5" /><rect x="32" y="28" width="20" height="20" rx="5" /><rect class="fl" x="58" y="28" width="20" height="20" rx="5" /><rect x="84" y="28" width="20" height="20" rx="5" />
    <path d="M111 38h3M118 38h3M125 38h3M138 33l5 5-5 5" />
  {:else if name === 'Dropdown'}
    <rect x="28" y="8" width="104" height="20" rx="5" /><path d="M40 18h40M112 16l4 4 4-4" />
    <rect class="fl" x="28" y="34" width="104" height="34" rx="5" /><path d="M40 45h60M40 57h44" />
  {:else if name === 'Radio'}
    <circle cx="32" cy="14" r="7" /><circle class="acc" cx="32" cy="14" r="3" /><path d="M50 14h70" />
    <circle cx="32" cy="38" r="7" /><path d="M50 38h56" />
    <circle cx="32" cy="62" r="7" /><path d="M50 62h64" />
  {:else if name === 'Grid'}
    <rect x="14" y="8" width="30" height="16" rx="3" /><rect class="fl" x="50" y="8" width="30" height="16" rx="3" /><rect x="86" y="8" width="30" height="16" rx="3" /><rect x="122" y="8" width="24" height="16" rx="3" />
    <rect x="14" y="30" width="62" height="16" rx="3" /><rect class="fl" x="84" y="30" width="62" height="16" rx="3" />
    <rect x="14" y="52" width="40" height="16" rx="3" /><rect x="86" y="52" width="60" height="16" rx="3" />
  {:else if name === 'Space'}
    <rect x="14" y="14" width="34" height="18" rx="4" /><rect class="fl" x="62" y="14" width="34" height="18" rx="4" /><rect x="110" y="14" width="34" height="18" rx="4" />
    <path d="M26 46h108v18H26zM62 46v18M98 46v18" />
  {:else if name === 'Tree'}
    <path d="M24 12h5M24 30h5M44 46h5M44 62h5M38 12h46M58 30h46M58 46h46M38 62h46" />
    <rect class="fl" x="56" y="40" width="54" height="12" rx="3" />
    <path d="M26 18v44M46 36v26" />
  {:else if name === 'Empty'}
    <rect class="fl" x="58" y="8" width="44" height="30" rx="6" /><path d="M50 50h60" /><rect x="64" y="58" width="32" height="12" rx="4" />
  {:else if name === 'DatePicker'}
    <rect x="20" y="6" width="120" height="20" rx="5" /><rect x="28" y="12" width="9" height="9" rx="2" /><path d="M46 16h44" />
    <path d="M30 40h4M47 40h4M64 40h4M81 40h4M98 40h4M115 40h4M132 40h4M30 52h4M47 52h4M64 52h4M81 52h4M98 52h4M115 52h4M132 52h4M30 64h4M47 64h4M64 64h4" />
    <circle class="acc" cx="83" cy="52" r="4" />
  {:else if name === 'TimePicker'}
    <rect x="20" y="6" width="120" height="20" rx="5" /><circle cx="32" cy="16" r="5" /><path d="M32 13v3h3M46 16h44" />
    <rect x="44" y="32" width="72" height="40" rx="6" /><path d="M68 32v40M92 32v40M52 46h8M76 46h8M100 46h8M52 58h8M76 58h8M100 58h8" />
    <path class="acc" d="M52 40h8M76 40h8M100 40h8" />
  {:else if name === 'Form'}
    <path d="M16 14h30M16 38h30" /><rect x="58" y="6" width="86" height="16" rx="4" /><rect x="58" y="30" width="86" height="16" rx="4" />
    <rect class="fl" x="58" y="54" width="40" height="16" rx="4" />
  {:else if name === 'Table'}
    <rect x="14" y="8" width="132" height="60" rx="6" /><rect class="fl" x="14" y="8" width="132" height="16" rx="6" />
    <path d="M14 38h132M14 53h132M58 8v60M102 8v60" />
  {:else if name === 'Tooltip'}
    <rect class="fl" x="38" y="8" width="84" height="26" rx="6" /><path d="M50 21h40M72 34l8 7 8-7" />
    <rect x="62" y="48" width="36" height="18" rx="5" />
  {:else if name === 'Popover'}
    <rect x="30" y="4" width="100" height="40" rx="6" /><path class="acc" d="M42 16h36" /><path d="M42 30h64M72 44l8 7 8-7" />
    <rect x="62" y="56" width="36" height="16" rx="5" />
  {:else if name === 'Popconfirm'}
    <rect x="30" y="2" width="100" height="44" rx="6" /><circle class="acc" cx="42" cy="13" r="4" /><path d="M52 13h40M72 46l8 7 8-7" />
    <rect x="84" y="26" width="18" height="11" rx="3" /><rect class="fl" x="106" y="26" width="18" height="11" rx="3" />
    <rect x="62" y="58" width="36" height="16" rx="5" />
  {:else if name === 'Badge'}
    <rect x="20" y="22" width="34" height="34" rx="6" /><circle class="acc" cx="54" cy="22" r="9" /><path d="M54 18v8" />
    <rect x="72" y="22" width="68" height="34" rx="4" /><rect class="fl" x="112" y="28" width="33" height="11" rx="2" />
  {:else if name === 'Skeleton'}
    <circle class="acc" cx="30" cy="24" r="12" /><rect class="fl" x="52" y="16" width="44" height="8" rx="4" />
    <rect class="fl" x="52" y="36" width="92" height="8" rx="4" /><rect class="fl" x="52" y="52" width="62" height="8" rx="4" />
  {:else if name === 'Tabs'}
    <path d="M14 28h132" /><path class="acc" d="M14 28h34" /><rect class="fl" x="16" y="14" width="30" height="7" rx="3" />
    <rect class="fl" x="60" y="14" width="30" height="7" rx="3" /><rect class="fl" x="104" y="14" width="30" height="7" rx="3" /><path d="M14 42h110M14 56h76" />
  {:else if name === 'Card'}
    <rect x="36" y="8" width="88" height="56" rx="5" /><path d="M36 23h88" /><rect class="acc" x="44" y="13" width="30" height="6" rx="3" />
    <rect class="fl" x="44" y="32" width="72" height="6" rx="3" /><rect class="fl" x="44" y="45" width="48" height="6" rx="3" />
  {:else if name === 'Divider'}
    <path d="M14 10h132M14 20h92" /><path class="acc" d="M14 38h44M102 38h44" /><rect class="fl" x="64" y="33" width="32" height="10" rx="3" />
    <path d="M14 60h30M58 60h30M102 60h30" /><path class="acc" d="M51 54v12M95 54v12" />
  {:else if name === 'Alert'}
    <rect x="12" y="10" width="136" height="20" rx="5" /><circle class="acc" cx="24" cy="20" r="4" /><path d="M36 20h62M134 17l6 6M140 17l-6 6" />
    <rect class="fl" x="12" y="40" width="136" height="28" rx="5" /><circle class="acc" cx="26" cy="51" r="5" /><path d="M40 50h44M40 59h80" />
  {:else if name === 'ConfigProvider'}
    <rect class="dash" x="8" y="6" width="144" height="64" rx="8" />
    <rect class="fl" x="20" y="16" width="34" height="14" rx="3" /><rect x="60" y="16" width="80" height="14" rx="3" />
    <path d="M20 46h120M20 58h120" /><circle class="acc" cx="52" cy="46" r="4" /><circle class="acc" cx="110" cy="58" r="4" />
  {:else if name === 'Tag'}
    <rect x="14" y="16" width="38" height="16" rx="4" /><rect class="fl" x="58" y="16" width="38" height="16" rx="4" />
    <rect x="102" y="16" width="44" height="16" rx="4" /><path class="acc" d="M134 21l6 6M140 21l-6 6" />
    <rect x="14" y="44" width="50" height="16" rx="4" /><rect class="fl" x="70" y="44" width="34" height="16" rx="4" />
  {:else if name === 'Spin'}
    <circle class="fl" cx="80" cy="14" r="6" /><circle class="acc" cx="94" cy="28" r="6" /><circle cx="80" cy="42" r="6" /><circle cx="66" cy="28" r="6" />
    <path d="M58 62h44" />
  {:else if name === 'Modal'}
    <rect class="dash" x="8" y="4" width="144" height="68" rx="8" />
    <rect x="32" y="12" width="96" height="52" rx="6" /><path d="M42 24h40M42 36h72" />
    <rect x="76" y="46" width="22" height="12" rx="3" /><rect class="fl" x="102" y="46" width="22" height="12" rx="3" />
  {:else if name === 'Drawer'}
    <rect x="10" y="6" width="140" height="64" rx="6" />
    <path class="fl" d="M88 6h56a6 6 0 0 1 6 6v52a6 6 0 0 1-6 6H88z" /><path d="M98 20h40M98 32h40M98 44h26" />
  {:else if name === 'Message'}
    <rect class="dash" x="8" y="4" width="144" height="68" rx="8" />
    <rect class="fl" x="32" y="12" width="96" height="24" rx="12" /><circle class="acc" cx="48" cy="24" r="4" /><path d="M60 24h52" />
  {:else if name === 'Notification'}
    <rect class="dash" x="8" y="4" width="144" height="68" rx="8" />
    <rect class="fl" x="64" y="12" width="86" height="42" rx="6" /><path d="M74 24h40M74 38h60M136 22l6 6M142 22l-6 6" />
  {/if}
</svg>

<style>
  .wire {
    display: block;
    width: 100%;
    max-width: 150px;
    height: auto;
    color: var(--ads-color-text-secondary);
  }

  .wire :global(*) {
    fill: none;
    stroke: currentColor;
    stroke-width: 1.5;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .wire :global(.fl) {
    fill: var(--s-primary-soft);
    stroke: var(--s-link);
  }

  .wire :global(.acc) {
    fill: var(--s-link);
    stroke: none;
  }

  .wire.ready {
    color: var(--s-link);
  }

  .wire.planned :global(*) {
    stroke-dasharray: 4 3;
  }

  .wire.planned :global(.fl) {
    fill: none;
    stroke: currentColor;
  }

  .wire.planned :global(.acc) {
    fill: currentColor;
  }

  .wire :global(.dash) {
    stroke-dasharray: 3 4;
    opacity: 0.7;
  }
</style>
