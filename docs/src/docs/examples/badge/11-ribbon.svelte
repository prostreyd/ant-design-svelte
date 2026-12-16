<script lang="ts">
  import { BadgeRibbon } from 'svelte-ant-design';
</script>

<div class="stack">
  <div class="field">
    <span class="caption">text</span>
    <BadgeRibbon text="New">
      <div class="card">
        <strong>Release 1.0</strong>
        <p>The ribbon stands on the end of the card.</p>
      </div>
    </BadgeRibbon>
  </div>
  <div class="field">
    <span class="caption">placement is start</span>
    <BadgeRibbon text="New" placement="start">
      <div class="card">
        <strong class="end">Release 1.1</strong>
        <p>The ribbon follows the direction of the text.</p>
      </div>
    </BadgeRibbon>
  </div>
  <div class="field">
    <span class="caption">color</span>
    <BadgeRibbon text="Sale" color="gold">
      <div class="card">
        <strong>A preset</strong>
        <p>Black text, because white is hard to read on gold.</p>
      </div>
    </BadgeRibbon>
    <BadgeRibbon text="Draft" color="#003a8c">
      <div class="card">
        <strong>A CSS color</strong>
        <p>White text.</p>
      </div>
    </BadgeRibbon>
  </div>
  <div class="field">
    <span class="caption">A long text ends with an ellipsis</span>
    <BadgeRibbon text="A long text that does not fit on the card, however wide the screen of the reader happens to be today, at least not on one line">
      <div class="card">
        <strong>&nbsp;</strong>
        <p>The ribbon is never wider than the card.</p>
      </div>
    </BadgeRibbon>
  </div>
</div>

<style>
  /* The ribbon reaches 8 px past the card: the padding keeps that place free. */
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
    box-sizing: border-box;
    width: 100%;
    max-width: 420px;
    padding-inline: 8px;
  }

  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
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

  .end {
    text-align: end;
  }
</style>
