<script lang="ts">
  import { Card, CardMeta } from 'svelte-ant-design';
</script>

<div class="box">
  <Card>
    {#snippet cover()}
      <svg viewBox="0 0 300 150" role="img" aria-label="Hills at sunrise">
        <rect width="300" height="150" fill="#ffd8bf" />
        <circle cx="210" cy="62" r="24" fill="#fff7e6" />
        <path d="M0 112 80 58l66 46 58-30 96 46v30H0z" fill="#5cdbd3" />
        <path d="M0 132l96-30 84 30 120-22v40H0z" fill="#13a8a8" />
      </svg>
    {/snippet}
    <CardMeta title="Morning in the hills" description="A walk of 8 km, two hours and a half" />
  </Card>
</div>

<style>
  .box {
    width: 100%;
    max-width: 300px;
  }
</style>
