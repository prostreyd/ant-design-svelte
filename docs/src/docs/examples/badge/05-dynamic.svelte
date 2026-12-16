<script lang="ts">
  import { Badge, Button, SpaceCompact, Switch } from 'svelte-ant-design';
  import { MinusOutlined, PlusOutlined, QuestionOutlined } from 'svelte-ant-design/icons';

  let count = $state(5);
  let dot = $state(true);
</script>

<div class="stack">
  <div class="row">
    <Badge {count}>
      <span class="box"></span>
    </Badge>
    <SpaceCompact>
      <Button aria-label="Less" onclick={() => (count = Math.max(0, count - 1))}>
        {#snippet icon()}
          <MinusOutlined />
        {/snippet}
      </Button>
      <Button aria-label="More" onclick={() => (count += 1)}>
        {#snippet icon()}
          <PlusOutlined />
        {/snippet}
      </Button>
      <Button aria-label="Random" onclick={() => (count = Math.floor(Math.random() * 100))}>
        {#snippet icon()}
          <QuestionOutlined />
        {/snippet}
      </Button>
    </SpaceCompact>
  </div>
  <div class="row">
    <Badge {dot}>
      <span class="box"></span>
    </Badge>
    <Switch bind:checked={dot} aria-label="Show the dot" />
  </div>
</div>

<style>
  .stack {
    display: grid;
    justify-items: start;
    gap: 16px;
  }

  .row {
    display: flex;
    align-items: center;
    gap: 24px;
  }

  /* Stands for an avatar or a picture. */
  .box {
    display: block;
    width: 40px;
    height: 40px;
    border-radius: 8px;
    background: var(--ads-color-border);
  }
</style>
