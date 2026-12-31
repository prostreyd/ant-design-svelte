<script lang="ts">
  import { tick } from 'svelte';
  import { Button, Input, Tag } from 'svelte-ant-design';

  let tags = $state(['Unremovable', 'Tag 2', 'Tag 3']);
  let draft = $state('');
  let list: HTMLElement;
  let addRow: HTMLElement;

  // A removed tag takes its focused cross with it: the page gives the focus to the next cross, or to the button.
  async function remove(index: number) {
    tags = tags.filter((_, i) => i !== index);
    await tick();
    const crosses = list.querySelectorAll<HTMLButtonElement>('.ads-tag-close');
    if (crosses.length > 0) crosses[Math.min(index - 1, crosses.length - 1)].focus();
    else addRow.querySelector('button')?.focus();
  }

  function add() {
    const name = draft.trim();
    if (name && !tags.includes(name)) tags = [...tags, name];
    draft = '';
  }
</script>

<div class="stack">
  <div class="field">
    <span class="caption">Tags of a list</span>
    <div class="row" bind:this={list}>
      {#each tags as tag, index (tag)}
        <Tag
          closable={index === 0 ? false : { 'aria-label': `Remove ${tag}` }}
          onclose={(event) => {
            // The list draws the tags, so the list removes one: the tag does not hide itself.
            event.preventDefault();
            remove(index);
          }}
        >{tag}</Tag
        >
      {/each}
    </div>
  </div>
  <div class="field">
    <span class="caption">New tag</span>
    <div class="row" bind:this={addRow}>
      <Input
        bind:value={draft}
        placeholder="Tag name"
        aria-label="New tag"
        style="width: 160px"
        onkeydown={(event) => event.key === 'Enter' && add()}
      />
      <Button onclick={add}>Add</Button>
    </div>
    <span class="status" role="status">Tags: {tags.length}</span>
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
