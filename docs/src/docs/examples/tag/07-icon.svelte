<script lang="ts">
  import { Tag } from 'svelte-ant-design';
  import { CloseCircleOutlined, FacebookOutlined, LinkedinOutlined, TwitterOutlined, YoutubeOutlined } from 'svelte-ant-design/icons';
</script>

{#snippet circle()}
  <CloseCircleOutlined />
{/snippet}

<div class="stack">
  <div class="field">
    <span class="caption">icon</span>
    <div class="row">
      <Tag color="#55acee">
        {#snippet icon()}
          <TwitterOutlined />
        {/snippet}
        Twitter
      </Tag>
      <Tag color="#cd201f">
        {#snippet icon()}
          <YoutubeOutlined />
        {/snippet}
        Youtube
      </Tag>
      <Tag color="#3b5999">
        {#snippet icon()}
          <FacebookOutlined />
        {/snippet}
        Facebook
      </Tag>
      <Tag color="#55acee">
        {#snippet icon()}
          <LinkedinOutlined />
        {/snippet}
        LinkedIn
      </Tag>
    </div>
  </div>
  <!-- A snippet as closeIcon replaces the cross and shows the button. -->
  <div class="field">
    <span class="caption">closeIcon</span>
    <Tag closeIcon={circle}>Tag 2</Tag>
  </div>
  <!-- The object of closable gives the icon and the name the screen reader says. -->
  <div class="field">
    <span class="caption">closable as an object</span>
    <Tag closable={{ closeIcon: circle, 'aria-label': 'Remove the filter' }}>Filter: open</Tag>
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

  .caption {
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
