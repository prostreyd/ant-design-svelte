<script lang="ts">
  // A phone narrower than 400 px (e2e/phone.spec.ts, specs/narrow-screens.md): smaller sizes, and another layout where
  // sizes alone are not enough. The page has 16 px at each side, so at 320 px its content is 288 px wide.
  import { onMount } from 'svelte';
  import {
    Button,
    DatePicker,
    DateRangePicker,
    Form,
    FormItem,
    Input,
    InputSearch,
    InputTextArea,
    Menu,
    notification,
    NotificationHost,
    Pagination,
    Select,
    SpaceAddon,
    SpaceCompact,
    TimePicker,
    TimeRangePicker,
    Tooltip,
    type MenuItems
  } from '$lib';

  const bar: MenuItems = [
    { key: 'products', label: 'Products', children: [{ key: 'p1', label: 'Components for forms' }, { key: 'p2', label: 'Icons' }] },
    { key: 'docs', label: 'Documentation' },
    { key: 'changes', label: 'Changelog' },
    { key: 'community', label: 'Community', children: [{ key: 'c1', label: 'Discussions of the project' }] },
    { key: 'about', label: 'About the project' }
  ];
  const side: MenuItems = [
    // `popupOffset` moves the popup further out: on a phone it still has to stay inside.
    { key: 'one', label: 'Navigation One', popupOffset: [24, 0], children: [{ key: 's1', label: 'The first option of one' }, { key: 's2', label: 'Option two' }] },
    { key: 'two', label: 'Navigation Two' }
  ];

  let count = 0;

  onMount(() => {
    (window as unknown as { __phone: unknown }).__phone = {
      notify() {
        count += 1;
        notification.info({ title: `Notification ${count}`, description: 'A line of text that is long enough to wrap.', duration: 0 });
      }
    };
  });
</script>

{#snippet text(name: string, label: string)}
  <FormItem {name} {label} initialValue="">
    {#snippet children(field)}
      <Input {...field.attrs} bind:value={field.value} />
    {/snippet}
  </FormItem>
{/snippet}

<main class="lab">
  <div data-testid="buttons">
    <Button size="large">Large</Button>
    <Button>Medium</Button>
    <Button size="small">Small</Button>
  </div>

  <div data-testid="fields">
    <Input aria-label="Large field" size="large" />
    <Input aria-label="Medium field" />
    <Input aria-label="Small field" size="small" />
  </div>

  {#each ['large', 'medium', 'small'] as const as size (size)}
    <div data-testid="heights-{size}">
      <Select {size} aria-label="One, {size}" value="a" options={['a', 'b']} />
      <Select {size} aria-label="Several, {size}" mode="multiple" value={['a', 'b']} options={['a', 'b']} />
      <DatePicker {size} aria-label="Several dates, {size}" multiple />
      <TimePicker {size} aria-label="A time, {size}" />
      <InputSearch {size} aria-label="Search, {size}" enterButton="Go" />
      <InputTextArea {size} aria-label="Notes, {size}" rows={1} />
    </div>
  {/each}

  <div data-testid="one-height">
    <DateRangePicker aria-label="A range with a text between" separator="to" />
    <TimeRangePicker aria-label="Times with a text between" separator="to" />
    <Input aria-label="Underlined" variant="underlined" />
    <Select aria-label="Underlined list" variant="underlined" value="a" options={['a', 'b']} />
    <DatePicker aria-label="Underlined date" variant="underlined" />
    <Input aria-label="With texts" prefix="from" suffix="km" />
    <Select aria-label="List with texts" prefix="from" suffix="km" value="a" options={['a', 'b']} />
    <DatePicker aria-label="Date with texts" prefix="from" suffix="day" />
  </div>

  <div data-testid="date-block">
    <SpaceCompact block>
      <Select aria-label="Kind of date" value="Check-in" options={['Check-in', 'Check-out']} style="width: 150px" />
      <DatePicker aria-label="Date" />
      <Button type="primary">Search</Button>
    </SpaceCompact>
  </div>

  <div data-testid="time-block">
    <SpaceCompact block>
      <Select aria-label="Kind of time" value="Departure" options={['Departure', 'Arrival']} style="width: 140px" />
      <TimePicker aria-label="Time" />
      <Button type="primary">Search</Button>
    </SpaceCompact>
  </div>

  <div data-testid="range-block">
    <SpaceCompact block>
      <Select aria-label="Kind of stay" value="Hotel" options={['Hotel', 'Flat']} style="width: 100px" />
      <DateRangePicker aria-label="Stay" />
      <Button type="primary">Go</Button>
    </SpaceCompact>
  </div>

  <!-- A button inside a wrapper without a box of its own. -->
  <div data-testid="tip-block">
    <SpaceCompact block>
      <Input aria-label="Event" />
      <DatePicker aria-label="Day of the event" />
      <Tooltip title="Looks for the event">
        <Button>Find</Button>
      </Tooltip>
    </SpaceCompact>
  </div>

  <div data-testid="two-block">
    <SpaceCompact block>
      <DatePicker aria-label="Birthday" />
      <Button>Save</Button>
    </SpaceCompact>
  </div>

  <div data-testid="address">
    <SpaceCompact block>
      <SpaceAddon>https://</SpaceAddon>
      <Input aria-label="Site" placeholder="my-site" />
      <SpaceAddon>.example.com</SpaceAddon>
    </SpaceCompact>
  </div>

  <div data-testid="inline">
    <Form layout="inline">
      {@render text('a', 'Field A')}
      {@render text('b', 'Field B')}
      <FormItem>
        <Button type="primary">Submit</Button>
      </FormItem>
    </Form>
  </div>

  <div data-testid="pages">
    <Pagination total={500} showSizeChanger={false} aria-label="Pages" />
  </div>

  <div data-testid="middle">
    <Pagination total={500} current={26} showSizeChanger={false} aria-label="Pages in the middle" />
  </div>

  <div data-testid="large">
    <Pagination total={500} current={3} size="large" showSizeChanger={false} aria-label="Large pages" />
  </div>

  <div data-testid="total">
    <Pagination total={85} showSizeChanger={false} aria-label="Pages with a total">
      {#snippet showTotal(total, range)}{range[0]}-{range[1]} of {total} items{/snippet}
    </Pagination>
  </div>

  <!-- The longest placeholders of the languages of the site. -->
  <div data-testid="ranges">
    <DateRangePicker aria-label="Dates in Russian" placeholder={['Дата начала', 'Дата окончания']} />
    <TimeRangePicker aria-label="Times in Russian" placeholder={['Время начала', 'Время окончания']} />
  </div>

  <div data-testid="list">
    <Select aria-label="Person" options={[{ value: 'ada', label: 'Ada Lovelace, the first of the list' }]} popupMatchSelectWidth={360} style="width: 200px" />
  </div>

  <div data-testid="bar">
    <Menu aria-label="Top" mode="horizontal" items={bar} triggerSubMenuAction="click" />
  </div>

  <div data-testid="side" style="width: 256px; max-width: 100%">
    <Menu aria-label="Side" items={side} triggerSubMenuAction="click" />
  </div>
</main>

<NotificationHost />

<style>
  .lab {
    padding: 16px 16px 320px;
  }

  .lab > div {
    margin-bottom: 16px;
  }
</style>
