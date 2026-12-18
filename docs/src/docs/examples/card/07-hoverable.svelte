<script lang="ts">
  import { Card } from 'svelte-ant-design';
</script>

<div class="box">
  <Card hoverable>
    {#snippet title()}
      <h3>
        <a href="#api">Bread without kneading</a>
      </h3>
    {/snippet}
    Four ingredients, a night of rest and an hour in the oven.
  </Card>
</div>

<style>
  .box {
    width: 100%;
    max-width: 360px;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  /* The link covers the whole card, so the card is pressed anywhere and has one name for a screen reader. */
  a::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 8px;
  }

  a:focus-visible {
    outline: none;
  }

  a:focus-visible::after {
    outline: 2px solid var(--ads-color-focus-outline);
    outline-offset: 2px;
  }
</style>
