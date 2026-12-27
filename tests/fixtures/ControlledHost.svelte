<script lang="ts">
  // One value of a component held by an app: `bind:` to a state, inside a form of the browser. The name of the prop is
  // data here, so the binding is written as the getter and the setter that `bind:` stands for.
  import type { Component } from 'svelte';
  import * as library from '../../src/lib/index';

  let { of, prop, start, props }: { of: string; prop: string; start: unknown; props: Record<string, unknown> } = $props();

  const Drawn = $derived((library as unknown as Record<string, Component<Record<string, unknown>>>)[of]!);
  // svelte-ignore state_referenced_locally
  let value = $state.raw(start);
  const bound = $derived(
    Object.defineProperty({}, prop, { enumerable: true, get: () => value, set: (next: unknown) => (value = next) })
  );

  export function give(next: unknown) {
    value = next;
  }
  export function held() {
    return value;
  }
</script>

<form><Drawn {...props} {...bound} /></form>
