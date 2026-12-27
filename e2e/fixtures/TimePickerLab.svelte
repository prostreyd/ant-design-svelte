<script lang="ts">
  import { Button, DatePicker, DateRangePicker, Input, Select, SpaceCompact, TimePicker, TimeRangePicker, type DateRange } from '$lib';
  import ru from '$lib/DatePicker/locales/ru';
  import zhCn from '$lib/DatePicker/locales/zh-cn';

  // A fixed time, so that the columns do not depend on the moment of the run.
  const at = (hour: number, minute = 0, second = 0) => new Date(2026, 11, 15, hour, minute, second);
  let value = $state<Date | null>(null);
  let scrolled = $state<Date | null>(null);
  let waiting = $state<Date | null>(null);
  let shift = $state<DateRange | null>(null);
  // Without OK, on a day that is not today.
  let live = $state<Date | null>(new Date(2020, 0, 10, 9));
  let liveShift = $state<DateRange | null>([new Date(2020, 0, 10, 9), new Date(2020, 0, 10, 17)]);
  const evening = at(22, 35, 48);
  const written = (date: Date | null) => (date ? date.toTimeString().slice(0, 8) : 'none');
  const day: [Date, Date] = [at(9), at(17, 30)];
  let sent = $state(0);
</script>

<main class="lab">
  <span data-testid="before">before</span>
  <div class="slot" style="width: 240px">
    <TimePicker aria-label="Start" data-testid="basic" bind:value />
  </div>
  <button type="button" data-testid="after">after</button>
  <output data-testid="value">{written(value)}</output>

  <section data-testid="sizes">
    {#each ['large', 'medium', 'small'] as const as size (size)}
      <div class="slot" style="width: 200px"><TimePicker aria-label="Size {size}" data-testid="size-{size}" {size} value={at(14, 30)} /></div>
      <div class="slot" style="width: 200px"><DatePicker aria-label="Date {size}" data-testid="date-{size}" {size} value={at(14, 30)} /></div>
    {/each}
    {#each ['outlined', 'filled', 'borderless', 'underlined'] as const as variant (variant)}
      <div class="slot" style="width: 200px"><TimePicker aria-label={variant} data-testid="variant-{variant}" {variant} value={at(14, 30)} /></div>
      <div class="slot" style="width: 200px"><DatePicker aria-label="Date {variant}" data-testid="date-{variant}" {variant} value={at(14, 30)} /></div>
    {/each}
    {#each ['error', 'warning'] as const as status (status)}
      <div class="slot" style="width: 200px"><TimePicker aria-label={status} data-testid="status-{status}" {status} value={at(14, 30)} /></div>
      <div class="slot" style="width: 200px"><DatePicker aria-label="Date {status}" data-testid="date-{status}" {status} value={at(14, 30)} /></div>
    {/each}
    <div class="slot" style="width: 200px"><TimePicker aria-label="Disabled" data-testid="disabled" disabled value={at(14, 30)} /></div>
    <div class="slot" style="width: 200px"><DatePicker aria-label="Date disabled" data-testid="date-disabled" disabled value={at(14, 30)} /></div>
  </section>

  <section>
    <div class="slot" style="width: 200px"><TimePicker aria-label="Chosen" data-testid="chosen" value={at(14, 30, 45)} /></div>
    <div class="slot" style="width: 200px"><TimePicker aria-label="Twelve" data-testid="twelve" use12Hours value={at(14, 30, 45)} /></div>
    <div class="slot" style="width: 200px"><TimePicker aria-label="Hours" data-testid="hours" format="HH" /></div>
    <div class="slot" style="width: 200px"><TimePicker aria-label="Часы" data-testid="hours-ru" format="HH" locale={ru} /></div>
    <div class="slot" style="width: 200px"><TimePicker aria-label="小时" data-testid="hours-zh" format="HH" locale={zhCn} /></div>
    <div class="slot" style="width: 200px">
      <TimePicker aria-label="Footer" data-testid="footer" format="HH:mm" extraFooter="A long note under the columns that must wrap and not widen the panel" />
    </div>
    <div class="slot" style="width: 200px">
      <TimePicker aria-label="Limits" data-testid="limits" disabledTime={() => ({ disabledHours: () => [0, 1, 2, 3] })} />
    </div>
  </section>

  <section>
    <div class="slot" style="width: 200px">
      <TimePicker aria-label="Scroll" data-testid="scroll" changeOnScroll needConfirm={false} bind:value={scrolled} />
    </div>
    <output data-testid="scroll-value">{written(scrolled)}</output>
    <div class="slot" style="width: 200px">
      <TimePicker aria-label="Scroll and wait" data-testid="scroll-wait" changeOnScroll bind:value={waiting} />
    </div>
    <output data-testid="wait-value">{written(waiting)}</output>
  </section>

  <section>
    <SpaceCompact data-testid="compact">
      <TimePicker aria-label="Compact time" data-testid="compact-time" style="width: 160px" />
      <Button>Go</Button>
    </SpaceCompact>
  </section>

  <section data-testid="ranges">
    <div class="slot" style="width: 320px"><TimeRangePicker aria-label="Shift" data-testid="shift" bind:value={shift} /></div>
    <output data-testid="shift-value">{shift ? shift.map(written).join(' / ') : 'none'}</output>
    {#each ['large', 'medium', 'small'] as const as size (size)}
      <div class="slot" style="width: 320px"><TimeRangePicker aria-label="Range {size}" data-testid="range-{size}" {size} value={day} /></div>
    {/each}
    <div class="slot" style="width: 320px">
      <TimeRangePicker aria-label="Presets" data-testid="presets" presets={[{ label: 'Office hours', value: day }]} />
    </div>
    <button type="button" data-testid="after-ranges">after ranges</button>
  </section>

  <section>
    <div class="slot" style="width: 200px"><TimePicker aria-label="Live" data-testid="live" needConfirm={false} bind:value={live} /></div>
    <output data-testid="live-value">{written(live)}</output>
    <div class="slot" style="width: 320px"><TimeRangePicker aria-label="Live shift" data-testid="live-shift" needConfirm={false} bind:value={liveShift} /></div>
    <output data-testid="live-shift-value">{liveShift ? liveShift.map(written).join(' / ') : 'none'}</output>
  </section>

  <!-- Fields as wide as their content. -->
  <section data-testid="own-width">
    {#each [['en', undefined], ['ru', ru], ['zh', zhCn]] as const as [name, locale] (name)}
      <div class="row"><TimePicker aria-label="Evening {name}" data-testid="evening-{name}" use12Hours {locale} value={evening} /></div>
      <div class="row"><TimePicker aria-label="Night {name}" use12Hours {locale} value={at(0, 35, 48)} /></div>
      <div class="row"><TimeRangePicker aria-label="Evening shift {name}" use12Hours {locale} value={[at(10, 35, 48), evening]} /></div>
    {/each}
    <div class="row"><TimePicker aria-label="Plain" data-testid="plain" value={evening} /></div>
  </section>

  <!-- A row with room to spare that is not a `block` (specs/space.md, C15). -->
  <section data-testid="beside-select" style="display: block; width: 600px">
    {#snippet train()}<Select aria-label="Train" value="Departure" options={['Departure', 'Arrival']} />{/snippet}
    <SpaceCompact>{@render train()}<TimePicker aria-label="Time after" value={evening} /></SpaceCompact>
    <SpaceCompact><TimePicker aria-label="Time before" value={evening} />{@render train()}</SpaceCompact>
    <SpaceCompact>{@render train()}<TimeRangePicker aria-label="Range after" value={[at(10, 35, 48), evening]} /></SpaceCompact>
    <SpaceCompact>{@render train()}<DatePicker aria-label="Date after" value={evening} /></SpaceCompact>
    <SpaceCompact>{@render train()}<DateRangePicker aria-label="Dates after" value={[at(9), evening]} /></SpaceCompact>
    <SpaceCompact data-testid="select-input">{@render train()}<Input aria-label="Text" value="A text" /></SpaceCompact>
    <SpaceCompact data-testid="select-empty"><Select aria-label="Empty" options={['Departure']} /><TimePicker aria-label="Time by an empty one" value={evening} /></SpaceCompact>
  </section>

  <!-- Enter in a field of a form. -->
  <form
    data-testid="form"
    onsubmit={(event) => {
      event.preventDefault();
      sent += 1;
    }}
  >
    <TimePicker aria-label="Form time" />
    <TimeRangePicker aria-label="Form times" />
    <DatePicker aria-label="Form date" />
    <DateRangePicker aria-label="Form dates" />
    <button type="submit">Send</button>
    <output data-testid="sent">{sent}</output>
  </form>

  <section data-testid="clears">
    {#each ['large', 'medium', 'small'] as const as size (size)}
      <TimePicker aria-label="Clear {size}" {size} value={evening} />
      <TimeRangePicker aria-label="Clear range {size}" {size} value={day} />
      <Input aria-label="Clear input {size}" {size} allowClear value="A text" />
    {/each}
  </section>

  <section class="edge">
    <div class="slot" style="width: 100px"><TimePicker aria-label="Edge" data-testid="edge" /></div>
  </section>

  <section class="bottom">
    <div class="slot" style="width: 200px"><TimePicker aria-label="Bottom" data-testid="bottom" /></div>
  </section>
</main>

<style>
  .lab {
    padding: 16px;
    display: grid;
    gap: 16px;
    justify-items: start;
    font-family: var(--ads-font-family);
  }

  section {
    display: grid;
    gap: 8px;
  }

  .row {
    display: flex;
  }

  .edge {
    justify-self: end;
  }

  .bottom {
    margin-block-start: 60vh;
  }
</style>
