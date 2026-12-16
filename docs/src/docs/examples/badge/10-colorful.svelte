<script lang="ts">
  import { Badge } from 'svelte-ant-design';

  const presets = [
    'pink', 'red', 'yellow', 'orange', 'cyan', 'green', 'blue', 'purple', 'geekblue', 'magenta', 'volcano', 'gold', 'lime'
  ];
  const css = ['#f50', 'rgb(45, 183, 245)', 'hsl(102, 53%, 61%)', '#003a8c'];
</script>

<div class="stack">
  <div class="field">
    <span class="caption">Presets: a dot with a text</span>
    <div class="dots">
      {#each presets as color (color)}
        <Badge {color} text={color} />
      {/each}
    </div>
  </div>
  <div class="field">
    <span class="caption">Presets: a number, white or black</span>
    <div class="row">
      {#each presets as color (color)}
        <Badge {color} count={25} />
      {/each}
    </div>
  </div>
  <div class="field">
    <span class="caption">CSS colors</span>
    <div class="row">
      {#each css as color (color)}
        <Badge {color} count={25} />
      {/each}
    </div>
  </div>
  <!-- Your own color of the text wins over the one the Badge picks. -->
  <div class="field">
    <span class="caption">Your own fill and text</span>
    <div class="row">
      <Badge count={25} color="#000" styles={{ indicator: { color: '#fadb14' } }} />
      <Badge count={25} color="#ffe58f" styles={{ indicator: { color: '#874d00' } }} />
    </div>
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

  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
    max-width: 100%;
  }

  .field {
    width: 100%;
  }

  .dots {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(90px, 1fr));
    gap: 4px 12px;
    width: 100%;
  }
</style>
