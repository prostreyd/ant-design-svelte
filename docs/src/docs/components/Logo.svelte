<script lang="ts">
  import { LOGO_ROTATE, LOGO_TILE, LOGO_TILES, LOGO_VIEWBOX } from '#docs/logo-mark';

  // Several logos can be on one page (header, footer): each needs its own gradient id.
  const id = $props.id();
</script>

<svg viewBox={LOGO_VIEWBOX} aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="{id}-red" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="var(--logo-red-1)" />
      <stop offset="1" stop-color="var(--logo-red-2)" />
    </linearGradient>
  </defs>
  <g transform={LOGO_ROTATE}>
    {#each LOGO_TILES as tile (tile.tone)}
      <rect
        x={tile.x}
        y={tile.y}
        width={LOGO_TILE.size}
        height={LOGO_TILE.size}
        rx={LOGO_TILE.radius}
        fill={tile.tone === 'red' ? `url(#${id}-red)` : `var(--logo-${tile.tone})`}
      />
    {/each}
  </g>
</svg>
