<script lang="ts">
  // Real snippets for the tags of a DatePicker with several dates (tests/DatePickerMultiple.test.ts).
  import DatePicker from '../../src/lib/DatePicker/DatePicker.svelte';

  let { value, onchange }: { value: Date[]; onchange?: (value: Date[], text: string[]) => void } = $props();
</script>

<DatePicker aria-label="Custom" multiple maxTagCount={2} {value} {onchange}>
  {#snippet tagRender(tag)}
    <button type="button" class="own" disabled={!tag.closable} onclick={tag.onclose}>{tag.label} {tag.value.getFullYear()}</button>
  {/snippet}
  {#snippet maxTagPlaceholder(omitted)}
    <b>{omitted.map((date) => date.getDate()).join('+')}</b>
  {/snippet}
</DatePicker>
