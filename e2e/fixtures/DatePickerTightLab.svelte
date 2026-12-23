<script lang="ts">
  /* Date and time fields and panels with less room than their parts ask for, and fields with a status (`/#date-picker-tight`). */
  import { DatePicker, DateRangePicker, Input, SpaceCompact, TimePicker, TimeRangePicker } from '$lib';
  import en from '$lib/DatePicker/locales/en';

  const LONG = 'A very long text that does not fit in the field of any phone and goes on and on';
  const WORD = 'W'.repeat(80);
  const at = (day: number, hour = 0) => new Date(2026, 5, day, hour);
  const day = at(3);
  const ends: [Date, Date] = [at(3), at(9)];
  const many = Array.from({ length: 40 }, (_, index) => ({ label: index ? `In ${index} days` : LONG, value: at(index + 1) }));
  const names = (name: string, count: number) => Array.from({ length: count }, () => name);
  const long = 'Monthmonthmonthmonthmonthmonthmonthmonth';
  const calendar = {
    ...en.calendar,
    name: 'long-names',
    months: names(long, 12),
    monthsShort: names(long, 12),
    weekdays: names('Weekdayweekday', 7),
    weekdaysShort: names('Weekdayweekday', 7),
    weekdaysMin: names('Weekday', 7)
  };
</script>

{#snippet arrow()}LONG text of a button{/snippet}

<div class="narrow" data-testid="long">
  <DatePicker aria-label="prefix" value={day} prefix={LONG} />
  <DatePicker aria-label="suffix" value={day} suffix={LONG} />
  <DatePicker aria-label="clear icon" value={day} allowClear={{ clearIcon: LONG }} />
  <DatePicker aria-label="tags" multiple value={[day]} prefix={LONG} suffix={LONG} />
  <DateRangePicker aria-label="range" value={ends} prefix={LONG} suffix={LONG} />
  <DateRangePicker aria-label="separator" value={ends} separator={LONG} />
  <TimePicker aria-label="time" value={day} prefix={LONG} />
  <TimeRangePicker aria-label="time range" value={ends} separator={LONG} />
</div>

<div class="narrow" data-testid="short">
  <DatePicker aria-label="short" value={day} prefix="from" suffix="UTC" />
</div>

<div class="narrow" data-testid="ends">
  <DateRangePicker aria-label="date" value={ends} disabled={[true, false]} />
  <TimeRangePicker aria-label="time" value={ends} disabled={[false, true]} />
</div>

<div class="narrow" data-testid="rows">
  <DatePicker data-testid="one-tag" aria-label="one long tag" multiple value={[day]} format="[A very long text beside the date] dddd D MMMM YYYY" />
  <DatePicker data-testid="own-tag" aria-label="own tag" multiple value={[day]}>
    {#snippet tagRender({ label })}<b>{label} {WORD}</b>{/snippet}
  </DatePicker>
</div>

<div class="narrow" data-testid="status">
  {#each ['error', 'warning'] as const as status (status)}
    {#each ['outlined', 'filled', 'borderless', 'underlined'] as const as variant (variant)}
      <DatePicker data-testid="{status}-{variant}" aria-label="{status} {variant}" {status} {variant} />
    {/each}
    <DateRangePicker aria-label="{status} range" {status} inputLabels={[`${status} range start`, `${status} range end`]} />
    <TimePicker aria-label="{status} time" {status} />
  {/each}
</div>

<div class="narrow">
  <DatePicker data-testid="presets" aria-label="presets" presets={many} />
  <DateRangePicker aria-label="range presets" inputLabels={['range presets', 'range presets end']} presets={many.map((one) => ({ label: one.label, value: [at(1), one.value] }))} />
  <DatePicker data-testid="cells" aria-label="cells">
    {#snippet cellRender({ text })}{text} <b>sold out</b>{/snippet}
  </DatePicker>
  <DatePicker data-testid="footer" aria-label="footer" showTime extraFooter={WORD} />
  <DatePicker
    data-testid="buttons"
    aria-label="buttons"
    showTime
    locale={{ ...en, texts: { ...en.texts, now: LONG, ok: LONG } }}
  />
  <DatePicker data-testid="names" aria-label="names" value={day} locale={{ ...en, calendar }} />
  <DatePicker data-testid="arrows" aria-label="arrows" prevIcon={arrow} nextIcon={arrow} superPrevIcon={arrow} superNextIcon={arrow} />
  <DatePicker data-testid="time-title" aria-label="time title" value={day} showTime={{ format: `[${LONG}] HH:mm` }} />
</div>

<div style="width: min(420px, 100vw - 40px); margin: 8px; display: grid; gap: 12px" data-testid="compact">
  <SpaceCompact block><DatePicker aria-label="compact date" value={day} /><Input aria-label="note" value="a" /></SpaceCompact>
  <SpaceCompact block><Input aria-label="note 2" value="a" /><TimePicker aria-label="compact time" value={day} /></SpaceCompact>
  <SpaceCompact block>
    <DateRangePicker aria-label="compact range" value={ends} /><Input aria-label="note 3" value="a" />
  </SpaceCompact>
  <SpaceCompact block size="large"><DatePicker aria-label="compact large" value={day} /><Input aria-label="note 4" value="a" /></SpaceCompact>
</div>

<style>
  .narrow {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
    width: 260px;
    margin: 8px;
  }
</style>
