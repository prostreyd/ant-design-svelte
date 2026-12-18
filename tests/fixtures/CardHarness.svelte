<script lang="ts">
  /** Cards whose content is markup (tests/Card.test.ts). */
  import { Card, CardGrid, Tabs, type CardProps } from '../../src/lib/index';

  let {
    cells = 0,
    wrapped = false,
    nested = false,
    refuse = false,
    activeTabKey = $bindable(),
    ...rest
  }: { cells?: number; wrapped?: boolean; nested?: boolean; refuse?: boolean } & CardProps = $props();
</script>

{#snippet bar()}
  <Tabs items={[{ key: 'x', label: 'Inside' }]} />
{/snippet}

<Card
  {...rest}
  extra={nested ? bar : rest.extra}
  bind:activeTabKey={() => activeTabKey, (next) => !refuse && (activeTabKey = next)}
>
  {#if wrapped}
    <div>
      <CardGrid>In a box</CardGrid>
    </div>
  {/if}
  {#if nested}
    <Card data-testid="inner">
      <CardGrid>In the inner card</CardGrid>
    </Card>
  {/if}
  {#each Array.from({ length: cells }, (_, index) => index) as index (index)}
    <CardGrid>{index}</CardGrid>
  {/each}
</Card>
<output data-testid="key">{activeTabKey}</output>
