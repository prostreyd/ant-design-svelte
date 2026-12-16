<script lang="ts">
  import { Badge, BadgeRibbon } from 'svelte-ant-design';
</script>

<div class="stack">
  <div class="field">
    <span class="caption">Badge: classNames and styles</span>
    <Badge count={5} classNames={{ indicator: 'square' }} styles={{ root: { padding: '4px' } }}>
      <span class="box"></span>
    </Badge>
  </div>
  <div class="field block">
    <span class="caption">BadgeRibbon: styles of the content</span>
    <BadgeRibbon
      text="Beta"
      color="#f0f5ff"
      styles={{ indicator: { top: '12px' }, content: { color: '#1d39c4', 'font-weight': 600 } }}
    >
      <div class="card">
        <strong>Own colors</strong>
        <p>The fill comes from color, the text from styles.</p>
      </div>
    </BadgeRibbon>
  </div>
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 24px;
  }

  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 14px;
    max-width: 100%;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }

  /* Stands for an avatar or a picture. */
  .box {
    display: block;
    width: 40px;
    height: 40px;
    border-radius: 8px;
    background: var(--ads-color-border);
  }

  .card {
    box-sizing: border-box;
    padding: 12px 16px;
    border: 1px solid var(--ads-color-border);
    border-radius: 8px;
    background: var(--ads-color-bg-container);
  }

  .card strong {
    display: block;
    padding-block-end: 8px;
  }

  .card p {
    margin: 0;
  }

  .stack {
    width: 100%;
    max-width: 420px;
    box-sizing: border-box;
    padding-inline: 8px;
  }

  .field {
    width: 100%;
  }

  /* The card takes the whole width. */
  .block {
    justify-items: stretch;
  }

  /* The class of a part is set on an element of the Badge, so the rule reaches it through :global. */
  .stack :global(.square) {
    border-radius: 4px;
  }
</style>
