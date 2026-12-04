<script lang="ts">
  // Controls in less room than they ask for (e2e/narrow.spec.ts). A column is as wide as an example of the site on a phone of 320 px.
  import { Button, DatePicker, Form, FormItem, Input, InputOTP, Select, SpaceCompact, TimePicker } from '$lib';

  const people = [{ value: 'ada', label: 'Ada Lovelace, mathematician, the first of the list' }];
</script>

{#snippet text(label: string, tooltip?: string)}
  <FormItem name={label} {label} {tooltip} initialValue="">
    {#snippet children(field)}
      <Input {...field.attrs} bind:value={field.value} />
    {/snippet}
  </FormItem>
{/snippet}

<main class="lab">
  {#each [['narrow', 238], ['wide', 377]] as const as [room, width] (room)}
    <div data-testid="block-{room}" style="width: {width}px">
      <SpaceCompact block>
        <Select aria-label="Kind of date, {room}" value="Check-in" options={['Check-in', 'Check-out']} style="width: 150px" />
        <DatePicker aria-label="Date, {room}" />
        <Button type="primary">Search</Button>
      </SpaceCompact>
    </div>
    <div data-testid="time-{room}" style="width: {width}px">
      <SpaceCompact block>
        <Select aria-label="Kind of time, {room}" value="Departure" options={['Departure', 'Arrival']} style="width: 140px" />
        <TimePicker aria-label="Time, {room}" />
        <Button type="primary">Search</Button>
      </SpaceCompact>
    </div>
  {/each}

  {#each [['narrow', 238], ['wide', 600]] as const as [room, width] (room)}
    <div data-testid="row-{room}" style="width: {width}px">
      <SpaceCompact>
        <Select aria-label="Kind, {room}" value="All" options={['All', 'New']} style="width: 90px" />
        <Input aria-label="Query, {room}" style="width: 150px" />
        <Button>Go</Button>
      </SpaceCompact>
    </div>
    <div data-testid="otp-{room}" style="width: {width}px">
      <InputOTP aria-label="Code, {room}" length={6} separator="-" />
    </div>
    <div data-testid="inline-{room}" style="width: {width}px">
      <Form layout="inline">
        {@render text('Field A')}
        {@render text('Field B')}
      </Form>
    </div>
  {/each}

  <!-- A flex row does not let an item become narrower than its content unless the item allows it. -->
  <div data-testid="otp-flex" style="display: flex; width: 238px">
    <InputOTP aria-label="Code in a row" length={6} separator="-" />
  </div>

  <div data-testid="tooltip" style="width: 600px">
    <Form labelCol={{ span: 8 }} wrapperCol={{ span: 16 }}>
      {@render text('With a tooltip', 'Help')}
      {@render text('Without')}
    </Form>
  </div>

  <div data-testid="popup" style="width: 240px">
    <Select aria-label="Person" options={people} popupMatchSelectWidth={320} />
  </div>
</main>

<style>
  .lab {
    padding: 8px 41px;
  }

  .lab > div {
    margin-bottom: 16px;
  }
</style>
