<script lang="ts">
  import { Switch, TabPane, Tabs } from 'svelte-ant-design';

  let step = $state('address');
  let agreed = $state(false);
  let refused = $state(false);

  function go(next: string | undefined) {
    refused = next === 'payment' && !agreed;
    if (next && !refused) step = next;
  }
</script>

<div class="field">
  <Tabs bind:activeKey={() => step, go} aria-label="Order">
    <TabPane key="address" label="Address">
      <label>
        <Switch bind:checked={agreed} onchange={() => (refused = false)} />
        The address is right
      </label>
    </TabPane>
    <TabPane key="payment" label="Payment">Card or cash.</TabPane>
  </Tabs>
  <span role="status">{refused ? 'Confirm the address first.' : ''}</span>
</div>

<style>
  .field {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
    width: 100%;
  }

  [role='status'] {
    min-height: 22px;
  }
</style>
