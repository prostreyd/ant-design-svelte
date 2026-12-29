<script lang="ts">
  import { Button, DatePicker, DateRangePicker, Input, Select, SpaceCompact, type DateRange } from '$lib';
  import ru from '$lib/DatePicker/locales/ru';

  // A fixed day, so that the panels do not depend on the date of the run.
  const day = new Date(2026, 11, 15);
  let value = $state<Date | null>(null);
  const presets = [
    { label: 'Christmas', value: new Date(2026, 11, 25) },
    { label: 'New Year', value: new Date(2027, 0, 1) }
  ];
  const written = (date: Date | null) => (date ? `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}` : 'none');
  let stay = $state<DateRange | null>(null);
  const evening = new Date(2026, 11, 24, 22, 48, 58);
  const fortnight: [Date, Date] = [new Date(2026, 11, 10), new Date(2026, 11, 20)];
</script>

<main class="lab">
  <span data-testid="before">before</span>
  <div class="slot" style="width: 240px">
    <DatePicker aria-label="Day" data-testid="basic" bind:value pickerValue={day} />
  </div>
  <button type="button" data-testid="after">after</button>
  <output data-testid="value">{written(value)}</output>

  <section data-testid="sizes">
    {#each ['large', 'medium', 'small'] as const as size (size)}
      <div class="slot" style="width: 200px"><DatePicker aria-label="Size {size}" data-testid="size-{size}" {size} value={day} /></div>
      <div class="slot" style="width: 200px"><Input aria-label="Input {size}" data-testid="input-{size}" {size} value="2026-12-15" /></div>
    {/each}
    {#each ['outlined', 'filled', 'borderless', 'underlined'] as const as variant (variant)}
      <div class="slot" style="width: 200px"><DatePicker aria-label={variant} data-testid="variant-{variant}" {variant} value={day} /></div>
      <div class="slot" style="width: 200px"><Input aria-label="Input {variant}" data-testid="input-{variant}" {variant} value="2026-12-15" /></div>
    {/each}
    {#each ['error', 'warning'] as const as status (status)}
      <div class="slot" style="width: 200px"><DatePicker aria-label={status} data-testid="status-{status}" {status} value={day} /></div>
      <div class="slot" style="width: 200px"><Input aria-label="Input {status}" data-testid="input-{status}" {status} value="2026-12-15" /></div>
    {/each}
    <div class="slot" style="width: 200px"><DatePicker aria-label="Disabled" data-testid="disabled" disabled value={day} /></div>
    <div class="slot" style="width: 200px"><Input aria-label="Input disabled" data-testid="input-disabled" disabled value="2026-12-15" /></div>
  </section>

  <section>
    <div class="slot" style="width: 200px"><DatePicker aria-label="Week" data-testid="week" picker="week" value={day} /></div>
    <div class="slot" style="width: 200px"><DatePicker aria-label="Month" data-testid="month" picker="month" pickerValue={day} /></div>
    <div class="slot" style="width: 200px"><DatePicker aria-label="Quarter" data-testid="quarter" picker="quarter" pickerValue={day} /></div>
    <div class="slot" style="width: 200px"><DatePicker aria-label="Year" data-testid="year" picker="year" pickerValue={day} /></div>
    <div class="slot" style="width: 200px">
      <DatePicker aria-label="Confirm" data-testid="confirm" needConfirm {presets} pickerValue={day} extraFooter="Holidays are marked" />
    </div>
    <div class="slot" style="width: 200px"><DatePicker aria-label="Russian" data-testid="russian" locale={ru} value={day} format="D MMMM YYYY" /></div>
    <div class="slot" style="width: 200px">
      <DatePicker aria-label="Limits" data-testid="limits" pickerValue={day} minDate={new Date(2026, 11, 10)} maxDate={new Date(2026, 11, 20)} />
    </div>
  </section>

  <section>
    <div class="slot" style="width: 240px">
      <DatePicker aria-label="Moment" data-testid="moment" showTime value={new Date(2026, 11, 15, 14, 30, 45)} />
    </div>
    <div class="slot" style="width: 240px">
      <DatePicker aria-label="Twelve" data-testid="twelve" showTime={{ use12Hours: true, minuteStep: 15, showSecond: false }} pickerValue={day} />
    </div>
  </section>

  <section data-testid="many">
    <div class="slot" style="width: 280px">
      <DatePicker aria-label="Several" data-testid="several" multiple value={[new Date(2026, 11, 2)]} pickerValue={day} />
    </div>
    <output data-testid="under-several">under</output>
    <div class="slot" style="width: 280px">
      <DatePicker aria-label="One row" data-testid="row" multiple maxTagCount="responsive" value={Array.from({ length: 6 }, (_, index) => new Date(2026, 11, index + 1))} />
    </div>
    {#each ['large', 'small'] as const as size (size)}
      <div class="slot" style="width: 280px"><DatePicker aria-label="Several {size}" data-testid="several-{size}" multiple {size} value={[new Date(2026, 11, 2)]} /></div>
    {/each}
  </section>

  <section>
    <SpaceCompact data-testid="compact">
      <Select aria-label="Kind" value="From" options={['From', 'Until']} style="width: 90px" />
      <DatePicker aria-label="Compact day" data-testid="compact-day" style="width: 160px" pickerValue={day} />
      <Button>Go</Button>
    </SpaceCompact>
  </section>

  <section data-testid="ranges">
    <div class="slot" style="width: 320px"><DateRangePicker aria-label="Stay" data-testid="stay" bind:value={stay} pickerValue={day} /></div>
    <output data-testid="stay-value">{stay ? stay.map(written).join(' / ') : 'none'}</output>
    <div class="slot" style="width: 320px"><DateRangePicker aria-label="Fortnight" data-testid="fortnight" value={fortnight} /></div>
    {#each ['large', 'small'] as const as size (size)}
      <div class="slot" style="width: 320px"><DateRangePicker aria-label="Range {size}" data-testid="range-{size}" {size} value={fortnight} /></div>
    {/each}
    <div class="slot" style="width: 420px"><DateRangePicker aria-label="Shift" data-testid="shift" showTime value={fortnight} /></div>
    <div class="slot" style="width: 320px">
      <DateRangePicker aria-label="Season" data-testid="season" picker="month" pickerValue={day} presets={[{ label: 'Winter', value: [new Date(2026, 11, 1), new Date(2027, 1, 1)] }]} />
    </div>
    <button type="button" data-testid="after-ranges">after ranges</button>
  </section>

  <!-- Fields as wide as their content. -->
  <section data-testid="own-width">
    <div class="row"><DatePicker aria-label="Plain" data-testid="plain" value={day} /></div>
    <div class="row"><DatePicker aria-label="Meeting" showTime value={evening} /></div>
    <div class="row"><DatePicker aria-label="Meeting, 12 hours" showTime={{ use12Hours: true }} value={evening} /></div>
    <div class="row"><DatePicker aria-label="Long" format="dddd, D MMMM YYYY" value={new Date(2026, 8, 23)} /></div>
    <div class="row"><DatePicker aria-label="Long, Russian" locale={ru} format="dddd, D MMMM YYYY" value={new Date(2026, 8, 23)} /></div>
    <div class="row"><DateRangePicker aria-label="Conference" showTime value={[new Date(2026, 11, 10, 9), evening]} /></div>
    <div class="row"><DateRangePicker aria-label="Plain range" data-testid="plain-range" value={fortnight} /></div>
  </section>

  <section class="bottom">
    <div class="slot" style="width: 200px"><DatePicker aria-label="Bottom" data-testid="bottom" pickerValue={day} /></div>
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
    justify-self: start;
  }

  .bottom {
    margin-block-start: 60vh;
  }
</style>
