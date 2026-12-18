<script lang="ts">
  import { CheckableTag } from 'svelte-ant-design';
  import { TwitterOutlined, YoutubeOutlined } from 'svelte-ant-design/icons';

  let movies = $state(true);
  let books = $state(false);
  let last = $state('no change yet');
</script>

<div class="stack">
  <div class="field">
    <span class="caption">bind:checked, onchange</span>
    <div class="row">
      <CheckableTag
        bind:checked={movies}
        onchange={(checked) => (last = `Movies: ${checked}`)}
      >
        Movies
      </CheckableTag>
      <CheckableTag
        bind:checked={books}
        onchange={(checked) => (last = `Books: ${checked}`)}
      >
        Books
      </CheckableTag>
    </div>
    <span class="status" role="status">{last}</span>
  </div>
  <div class="field">
    <span class="caption">icon</span>
    <div class="row">
      <CheckableTag checked>
        {#snippet icon()}
          <TwitterOutlined />
        {/snippet}
        Twitter
      </CheckableTag>
      <CheckableTag>
        {#snippet icon()}
          <YoutubeOutlined />
        {/snippet}
        Youtube
      </CheckableTag>
    </div>
  </div>
</div>

<style>
  .stack {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 20px;
  }

  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 8px;
    max-width: 100%;
  }

  .caption,
  .status {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }

  .row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    max-width: 100%;
  }
</style>
