<!-- An owner that holds the value of a picker: a button of its own in the panel, and an answer to every step of a choice. -->
<script lang="ts">
  import { untrack, type Component } from 'svelte';

  interface Props {
    /** The picker under test. */
    picker: Component<Record<string, unknown>>;
    value: unknown;
    /** What the button "Set" in the footer of the panel gives. */
    given?: unknown;
    /** What the owner writes into the value when `name` is called; without it the value is only what is chosen. */
    answer?: (value: unknown) => unknown;
    /** The callback that is answered. */
    name?: 'onchange' | 'oncalendarchange';
    onchange?: (value: unknown) => void;
    [prop: string]: unknown;
  }

  let { picker: Picker, value: first, given, answer, name = 'onchange', onchange, ...rest }: Props = $props();
  let value = $state.raw(untrack(() => first));

  function told(from: string, next: unknown): void {
    if (from === 'onchange') onchange?.(next);
    if (answer && from === name) value = answer(next);
    else if (from === 'onchange') value = next;
  }
</script>

{#snippet set()}<button type="button" onclick={() => (value = given)}>Set</button>{/snippet}

<Picker
  {...rest}
  {value}
  extraFooter={set}
  onchange={(next: unknown) => told('onchange', next)}
  oncalendarchange={(next: unknown) => told('oncalendarchange', next)}
/>
