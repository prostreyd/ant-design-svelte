<script lang="ts">
  import { Select } from 'svelte-ant-design';
  import type { SelectValue } from 'svelte-ant-design';

  const people = ['Ada Lovelace', 'Grace Hopper', 'Linus Torvalds', 'Margaret Hamilton', 'Dennis Ritchie', 'Barbara Liskov', 'Ken Thompson', 'Radia Perlman'];

  let team = $state<SelectValue[]>(people.slice(0, 5));
  let reviewers = $state<SelectValue[]>(people.slice(0, 6));
</script>

<div class="stack">
  <div class="field">
    <span class="caption">maxTagCount="responsive" (drag the corner to change the width)</span>
    <!-- One row: as many tags as fit, the rest in the last tag; typed text takes room from the tags. -->
    <div class="resizable">
      <Select
        bind:value={team}
        aria-label="Team"
        mode="multiple"
        maxTagCount="responsive"
        options={people}
        placeholder="Pick people"
        allowClear
      />
    </div>
  </div>

  <div class="field">
    <span class="caption">maxTagPlaceholder</span>
    <!-- The snippet gets the hidden options. -->
    <Select
      bind:value={reviewers}
      aria-label="Reviewers"
      mode="multiple"
      maxTagCount="responsive"
      options={people}
      style="width: 320px; max-width: 100%"
    >
      {#snippet maxTagPlaceholder(hidden)}
        <span title={hidden.map((option) => option.label).join(', ')}>{hidden.length} more</span>
      {/snippet}
    </Select>
  </div>
</div>

<style>
  .stack {
    display: grid;
    gap: 16px;
    width: 100%;
  }

  .field {
    display: grid;
    /* The column is as wide as the demo, not as the fields in it ask: on a phone they shrink with it. */
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 6px;
    min-width: 0;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }

  /* The padding leaves room for the shadow of the focused field inside the box that clips. */
  .resizable {
    box-sizing: border-box;
    width: 380px;
    min-width: 140px;
    max-width: calc(100% + 4px);
    margin-inline-start: -4px;
    padding: 4px 16px 4px 4px;
    overflow: hidden;
    resize: horizontal;
  }
</style>
